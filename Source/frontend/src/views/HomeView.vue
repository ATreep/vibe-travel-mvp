<template>
  <div class="home-container">
    <header class="header" :class="{ scrolled: hasScrolled }">
      <h1 class="brand-title">100 种不可思议旅行</h1>
      <div class="header-actions">
        <button class="icon-btn" @click="goToFilter">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M3 4h18v2H3V4zm4 6h10v2H7v-2zm4 6h6v2h-6v-2z"/>
          </svg>
        </button>
        <button class="icon-btn" @click="goToProfile">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
        </button>
      </div>
    </header>

    <main class="main-content">
      <div v-if="loading" class="loading">加载中...</div>
      <div v-else-if="!hasData" class="empty">暂无内容</div>
      <div v-else class="card-grid">
        <ExperienceCard 
          v-for="item in displayList" 
          :key="item.experienceId" 
          :experience="item"
          @update="handleCardUpdate"
        />
      </div>
    </main>

    <nav class="bottom-nav">
      <router-link to="/home" class="nav-item active">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
          <polyline points="9 22 9 12 15 12 15 22"/>
        </svg>
        <span>首页</span>
      </router-link>
      <router-link to="/profile" class="nav-item">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
          <circle cx="12" cy="7" r="4"/>
        </svg>
        <span>我的</span>
      </router-link>
    </nav>
  </div>
</template>

<script setup>
import { onMounted, onActivated, onBeforeUnmount, onDeactivated, computed, watch, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useExperienceStore } from '../stores/experienceStore'
import { useFilterStore } from '../stores/filterStore'
import ExperienceCard from '../components/ExperienceCard.vue'

const router = useRouter()
const experienceStore = useExperienceStore()
const filterStore = useFilterStore()

const loading = computed(() => experienceStore.loading)
const filters = computed(() => filterStore.filters)

const hasScrolled = ref(false)

const handleScroll = () => {
  hasScrolled.value = window.scrollY > 10
}

onMounted(async () => {
  window.addEventListener('scroll', handleScroll)
  await loadData()
})

onActivated(async () => {
  window.addEventListener('scroll', handleScroll)
  await loadData()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
})

onDeactivated(() => {
  window.removeEventListener('scroll', handleScroll)
})

const displayList = computed(() => {
  const f = filters.value
  const hasFilter = f.experienceTypeId || f.visualStyleId || f.nicheLevelId || f.keyword
  if (hasFilter) {
    return experienceStore.experienceList
  }
  return experienceStore.recommendList
})

const hasData = computed(() => displayList.value && displayList.value.length > 0)

const loadData = async () => {
  const f = filters.value
  const hasFilter = f.experienceTypeId || f.visualStyleId || f.nicheLevelId || f.keyword
  if (hasFilter) {
    const params = {}
    if (f.experienceTypeId) params.experienceTypeId = f.experienceTypeId
    if (f.visualStyleId) params.visualStyleId = f.visualStyleId
    if (f.nicheLevelId) params.nicheLevelId = f.nicheLevelId
    if (f.keyword) params.keyword = f.keyword
    await experienceStore.fetchExperienceList(params)
  } else {
    await experienceStore.fetchRecommendList()
  }
}

watch(() => filterStore.filters, () => {
  loadData()
}, { deep: true })

const handleCardUpdate = (updatedExperience) => {
  const f = filters.value
  const hasFilter = f.experienceTypeId || f.visualStyleId || f.nicheLevelId || f.keyword
  const list = hasFilter ? experienceStore.experienceList : experienceStore.recommendList
  const index = list.findIndex(item => item.experienceId === updatedExperience.experienceId)
  if (index !== -1) {
    list[index] = { ...updatedExperience }
  }
}

const goToFilter = () => {
  router.push('/filter')
}

const goToProfile = () => {
  router.push('/profile')
}
</script>

<style scoped>
.home-container {
  min-height: 100vh;
  background: #f5f5f5;
  display: flex;
  flex-direction: column;
}

.header {
  background: transparent;
  padding: 16px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: sticky;
  top: 0;
  z-index: 10;
  transition: all 0.3s ease;
}

.header.scrolled {
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.brand-title {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.header-actions {
  display: flex;
  gap: 12px;
}

.icon-btn {
  width: 40px;
  height: 40px;
  border: none;
  background: #f5f5f5;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #666;
  transition: background 0.3s;
}

.icon-btn:hover {
  background: #e0e0e0;
}

.icon-btn svg {
  width: 22px;
  height: 22px;
}

.main-content {
  flex: 1;
  padding: 20px;
  padding-bottom: 100px;
}

.loading,
.empty {
  text-align: center;
  padding: 60px 20px;
  color: #999;
  font-size: 16px;
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

.bottom-nav {
  position: fixed;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
  width: auto;
  max-width: 400px;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(60px);
  display: flex;
  justify-content: space-around;
  border-radius: 64px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1), 0 2px 8px rgba(0, 0, 0, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.3);
  z-index: 100;
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  text-decoration: none;
  color: #999;
  font-size: 11px;
  padding: 8px 32px;
  margin: 6px;
  border-radius: 32px;
  transition: all 0.3s;
}

.nav-item:hover {
  background: rgba(102, 126, 234, 0.1);
}

.nav-item.active {
  color: #667eea;
  background: rgba(102, 126, 234, 0.15);
}

.nav-item svg {
  width: 22px;
  height: 22px;
}

@media (min-width: 768px) {
  .card-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .card-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
