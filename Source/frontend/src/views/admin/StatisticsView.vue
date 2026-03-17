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
        <router-link to="/admin/users" class="nav-item">
          <span>用户管理</span>
        </router-link>
        <router-link to="/admin/statistics" class="nav-item active">
          <span>数据统计</span>
        </router-link>
      </nav>
      <div class="sidebar-footer">
        <button class="logout-btn" @click="handleLogout">退出登录</button>
      </div>
    </aside>

    <main class="main-content">
      <header class="page-header">
        <h1>数据统计</h1>
      </header>

      <div v-if="loading" class="loading">加载中...</div>

      <div v-else class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon users">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
          </div>
          <div class="stat-content">
            <div class="stat-value">{{ stats.totalUsers || 0 }}</div>
            <div class="stat-label">总用户数</div>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon experiences">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
              <line x1="3" y1="9" x2="21" y2="9"/>
              <line x1="9" y1="21" x2="9" y2="9"/>
            </svg>
          </div>
          <div class="stat-content">
            <div class="stat-value">{{ stats.totalExperiences || 0 }}</div>
            <div class="stat-label">旅行体验</div>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon views">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
          </div>
          <div class="stat-content">
            <div class="stat-value">{{ stats.totalViews || 0 }}</div>
            <div class="stat-label">总浏览量</div>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon favorites">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
          </div>
          <div class="stat-content">
            <div class="stat-value">{{ stats.totalFavorites || 0 }}</div>
            <div class="stat-label">总收藏数</div>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon comments">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
          </div>
          <div class="stat-content">
            <div class="stat-value">{{ stats.totalComments || 0 }}</div>
            <div class="stat-label">总评论数</div>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon active">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
            </svg>
          </div>
          <div class="stat-content">
            <div class="stat-value">{{ stats.dailyActiveUsers || 0 }}</div>
            <div class="stat-label">日活跃用户</div>
          </div>
        </div>
      </div>

      <div v-if="stats.topExperiences?.length" class="section">
        <h2 class="section-title">热门体验</h2>
        <div class="table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>排名</th>
                <th>标题</th>
                <th>浏览量</th>
                <th>收藏数</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, index) in stats.topExperiences" :key="item.experienceId">
                <td class="rank">{{ index + 1 }}</td>
                <td>{{ item.title }}</td>
                <td>{{ item.viewCount }}</td>
                <td>{{ item.favoriteCount }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { adminExperienceApi } from '../../api/experience'
import { useUserStore } from '../../stores/userStore'

const router = useRouter()
const userStore = useUserStore()

const stats = ref({})
const loading = ref(false)

const fetchStatistics = async () => {
  loading.value = true
  try {
    const res = await adminExperienceApi.getStatistics()
    if (res.code === 200) {
      stats.value = res.data
    }
  } catch (error) {
    console.error('获取统计失败', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchStatistics()
})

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
  margin-bottom: 24px;
}

.page-header h1 {
  margin: 0;
  font-size: 24px;
  color: #333;
}

.loading {
  text-align: center;
  padding: 60px;
  color: #999;
  font-size: 16px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
  margin-bottom: 32px;
}

.stat-card {
  background: white;
  border-radius: 12px;
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.stat-icon svg {
  width: 30px;
  height: 30px;
}

.stat-icon.users {
  background: #e8f4ff;
  color: #3498db;
}

.stat-icon.experiences {
  background: #fff4e8;
  color: #e67e22;
}

.stat-icon.views {
  background: #e8fff4;
  color: #27ae60;
}

.stat-icon.favorites {
  background: #ffe8e8;
  color: #e74c3c;
}

.stat-icon.comments {
  background: #f4e8ff;
  color: #9b59b6;
}

.stat-icon.active {
  background: #fffde8;
  color: #f1c40f;
}

.stat-content {
  flex: 1;
}

.stat-value {
  font-size: 28px;
  font-weight: 700;
  color: #333;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 14px;
  color: #999;
}

.section {
  margin-top: 32px;
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0 0 16px 0;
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

.rank {
  font-weight: 700;
  color: #667eea;
}
</style>
