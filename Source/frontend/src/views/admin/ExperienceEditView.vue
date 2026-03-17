<template>
  <div class="admin-container">
    <aside class="sidebar">
      <div class="sidebar-header">
        <h2>后台管理</h2>
      </div>
      <nav class="sidebar-nav">
        <router-link to="/admin/experiences" class="nav-item active">
          <span>旅行体验</span>
        </router-link>
        <router-link to="/admin/users" class="nav-item">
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
        <h1>{{ isEdit ? '编辑体验' : '新增体验' }}</h1>
      </header>

      <div class="form-container">
        <form @submit.prevent="handleSubmit">
          <div class="form-row">
            <div class="form-group">
              <label>标题 *</label>
              <input v-model="form.title" type="text" required />
            </div>
            <div class="form-group">
              <label>副标题</label>
              <input v-model="form.subtitle" type="text" />
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label>位置 *</label>
              <input v-model="form.location" type="text" required />
            </div>
          </div>

          <div class="form-group">
            <label>详细描述</label>
            <textarea v-model="form.description" rows="6"></textarea>
          </div>

          <div class="form-group">
            <label>体验展示图（多张图片，每行一个 URL）</label>
            <textarea v-model="imagesText" rows="4" placeholder="请输入图片 URL，每行一个"></textarea>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label>体验类型 *</label>
              <select v-model="form.experienceTypeId" required>
                <option value="">请选择</option>
                <option v-for="t in experienceTypes" :key="t.typeId" :value="t.typeId">{{ t.typeName }}</option>
              </select>
            </div>
            <div class="form-group">
              <label>视觉风格 *</label>
              <select v-model="form.visualStyleId" required>
                <option value="">请选择</option>
                <option v-for="s in visualStyles" :key="s.styleId" :value="s.styleId">{{ s.styleName }}</option>
              </select>
            </div>
            <div class="form-group">
              <label>小众程度 *</label>
              <select v-model="form.nicheLevelId" required>
                <option value="">请选择</option>
                <option v-for="l in nicheLevels" :key="l.levelId" :value="l.levelId">{{ l.levelName }}</option>
              </select>
            </div>
          </div>

          <div class="form-actions">
            <button type="button" class="btn-secondary" @click="goBack">取消</button>
            <button type="submit" class="btn-primary" :disabled="loading">
              {{ loading ? '保存中...' : '保存' }}
            </button>
          </div>
        </form>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { adminExperienceApi } from '../../api/experience'
import { experienceApi } from '../../api/experience'
import { categoryApi } from '../../api/category'
import { useUserStore } from '../../stores/userStore'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

const experienceId = computed(() => route.params.id)
const isEdit = computed(() => !!experienceId.value)

const form = ref({
  title: '',
  subtitle: '',
  location: '',
  description: '',
  experienceTypeId: '',
  visualStyleId: '',
  nicheLevelId: '',
  images: [],
  videos: []
})

const imagesText = ref('')

const experienceTypes = ref([])
const visualStyles = ref([])
const nicheLevels = ref([])
const loading = ref(false)

const fetchCategories = async () => {
  try {
    const [typesRes, stylesRes, levelsRes] = await Promise.all([
      categoryApi.getExperienceTypes(),
      categoryApi.getVisualStyles(),
      categoryApi.getNicheLevels()
    ])
    if (typesRes.code === 200) experienceTypes.value = typesRes.data
    if (stylesRes.code === 200) visualStyles.value = stylesRes.data
    if (levelsRes.code === 200) nicheLevels.value = levelsRes.data
  } catch (error) {
    console.error('获取分类失败', error)
  }
}

const fetchDetail = async () => {
  try {
    const res = await experienceApi.getDetail(parseInt(experienceId.value))
    if (res.code === 200) {
      const item = res.data
      form.value = {
        title: item.title,
        subtitle: item.subtitle,
        location: item.location,
        description: item.description || '',
        experienceTypeId: item.experienceType?.typeId || '',
        visualStyleId: item.visualStyle?.styleId || '',
        nicheLevelId: item.nicheLevel?.levelId || '',
        images: item.images || [],
        videos: item.videos || []
      }
      imagesText.value = (item.images || []).map(img => img.imageUrl).join('\n')
    }
  } catch (error) {
    console.error('获取详情失败', error)
  }
}

onMounted(() => {
  fetchCategories()
  if (isEdit.value) {
    fetchDetail()
  }
})

const handleSubmit = async () => {
  loading.value = true
  try {
    const submitData = { ...form.value }
    
    if (imagesText.value) {
      const urls = imagesText.value.split('\n').filter(url => url.trim())
      submitData.images = urls.map((url, index) => ({
        imageUrl: url.trim(),
        imageOrder: index
      }))
    } else {
      submitData.images = []
    }
    
    if (isEdit.value) {
      await adminExperienceApi.update(parseInt(experienceId.value), submitData)
    } else {
      await adminExperienceApi.create(submitData)
    }
    router.push('/admin/experiences')
  } catch (error) {
    console.error('保存失败', error)
    alert('保存失败，请稍后重试')
  } finally {
    loading.value = false
  }
}

const goBack = () => {
  router.push('/admin/experiences')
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
  margin-bottom: 24px;
}

.page-header h1 {
  margin: 0;
  font-size: 24px;
  color: #333;
}

.form-container {
  background: white;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.form-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.form-group {
  margin-bottom: 24px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  color: #333;
  font-weight: 500;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 12px 16px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
  box-sizing: border-box;
  transition: border-color 0.3s;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #1a1a2e;
}

.form-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid #f0f0f0;
}

.btn-secondary,
.btn-primary {
  padding: 12px 32px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: opacity 0.3s;
}

.btn-secondary {
  background: #f0f0f0;
  color: #333;
}

.btn-primary {
  background: #1a1a2e;
  color: white;
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
