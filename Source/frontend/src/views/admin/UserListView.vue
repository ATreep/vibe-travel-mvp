<template>
  <div class="admin-container">
    <aside class="sidebar">
      <div class="sidebar-header">
        <h2>后台管理</h2>
      </div>
      <nav class="sidebar-nav">
        <router-link to="/admin/experiences" class="nav-item">
          <span>旅行体验</span>
        </router-link>
        <router-link to="/admin/users" class="nav-item active">
          <span>用户管理</span>
        </router-link>
        <router-link to="/admin/statistics" class="nav-item">
          <span>数据统计</span>
        </router-link>
      </nav>
      <div class="sidebar-footer">
        <button class="logout-btn" @click="handleLogout">退出登录</button>
      </div>
    </aside>

    <main class="main-content">
      <header class="page-header">
        <h1>用户列表</h1>
        <div class="header-actions">
          <input v-model="keyword" type="text" placeholder="搜索..." class="search-input" />
        </div>
      </header>

      <div class="table-container">
        <table class="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>账号</th>
              <th>昵称</th>
              <th>头像</th>
              <th>注册时间</th>
              <th>最后登录</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in list" :key="item.userId">
              <td>{{ item.userId }}</td>
              <td>{{ item.account }}</td>
              <td>{{ item.nickname }}</td>
              <td>{{ item.avatar || '-' }}</td>
              <td>{{ formatDate(item.createdAt) }}</td>
              <td>{{ formatDate(item.lastLoginAt) }}</td>
            </tr>
            <tr v-if="!loading && !list.length">
              <td colspan="6" class="empty-cell">暂无数据</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-if="loading" class="loading">加载中...</div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { adminExperienceApi } from '../../api/experience'
import { useUserStore } from '../../stores/userStore'

const router = useRouter()
const userStore = useUserStore()

const list = ref([])
const keyword = ref('')
const loading = ref(false)

const fetchList = async () => {
  loading.value = true
  try {
    const res = await adminExperienceApi.getUsers({ keyword: keyword.value })
    if (res.code === 200) {
      list.value = res.data.list
    }
  } catch (error) {
    console.error('获取列表失败', error)
  } finally {
    loading.value = false
  }
}

watch(keyword, (newVal, oldVal) => {
  if (newVal !== oldVal) {
    fetchList()
  }
})

onMounted(() => {
  fetchList()
})

const formatDate = (dateStr) => {
  if (!dateStr) return '-'
  return new Date(dateStr).toLocaleString('zh-CN')
}

const handleLogout = () => {
  localStorage.removeItem('adminToken')
  userStore.logout()
  router.push('/admin/login')
}
</script>

<style scoped>
.admin-container {
  display: flex;
  min-height: 100vh;
  background: #f5f5f5;
}

.sidebar {
  width: 220px;
  background: #1a1a2e;
  color: white;
  display: flex;
  flex-direction: column;
}

.sidebar-header {
  padding: 24px 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.sidebar-header h2 {
  margin: 0;
  font-size: 18px;
}

.sidebar-nav {
  flex: 1;
  padding: 16px 0;
}

.nav-item {
  display: block;
  padding: 12px 20px;
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  transition: background 0.3s, color 0.3s;
}

.nav-item:hover,
.nav-item.active {
  background: rgba(255, 255, 255, 0.1);
  color: white;
}

.sidebar-footer {
  padding: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.logout-btn {
  width: 100%;
  padding: 10px;
  background: transparent;
  color: rgba(255, 255, 255, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.3s;
}

.logout-btn:hover {
  background: rgba(255, 255, 255, 0.1);
}

.main-content {
  flex: 1;
  padding: 24px;
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.page-header h1 {
  margin: 0;
  font-size: 24px;
  color: #333;
}

.header-actions {
  display: flex;
  gap: 12px;
}

.search-input {
  padding: 10px 16px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
  width: 200px;
}

.search-input:focus {
  outline: none;
  border-color: #1a1a2e;
}

.table-container {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.data-table {
  width: 100%;
  border-collapse: collapse;
}

.data-table thead {
  background: #f9f9f9;
}

.data-table th,
.data-table td {
  padding: 14px 16px;
  text-align: left;
  border-bottom: 1px solid #f0f0f0;
}

.data-table th {
  font-weight: 600;
  color: #333;
  font-size: 14px;
}

.data-table td {
  color: #666;
  font-size: 14px;
}

.empty-cell {
  text-align: center !important;
  color: #999 !important;
  padding: 40px !important;
}

.loading {
  text-align: center;
  padding: 40px;
  color: #999;
}
</style>
