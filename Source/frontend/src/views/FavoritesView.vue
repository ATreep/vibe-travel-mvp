<template>
  <div class="favorites-container">
    <header class="header" :class="{ scrolled: hasScrolled }">
      <button class="back-btn" @click="goBack">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M15 18l-6-6 6-6"/>
        </svg>
      </button>
      <h1 class="title">我的收藏</h1>
      <div class="spacer"></div>
    </header>

    <main class="main-content">
      <div v-if="loading" class="loading">加载中...</div>
      <div v-else-if="!favorites.length" class="empty">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
        <p>暂无收藏</p>
      </div>
      <div v-else class="card-grid">
        <div
          v-for="item in favorites"
          :key="item.favoriteId"
          class="favorite-item"
          @click="goToDetail(item.experienceId)"
        >
          <img :src="item.coverImage || 'https://via.placeholder.com/200x150?text=No+Image'" :alt="item.title" />
          <div class="item-content">
            <h3 class="item-title">{{ item.title }}</h3>
            <p class="item-location">{{ item.location }}</p>
            <div class="item-tags">
              <span v-if="item.experienceType" class="tag">{{ item.experienceType.typeName }}</span>
              <span v-if="item.nicheLevel" class="tag">{{ item.nicheLevel.levelName }}</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, onActivated, onBeforeUnmount, onDeactivated } from 'vue'
import { useRouter } from 'vue-router'
import { favoriteApi } from '../api/favorite'

const router = useRouter()

const favorites = ref([])
const loading = ref(false)
const hasScrolled = ref(false)

const handleScroll = () => {
  hasScrolled.value = window.scrollY > 10
}

const fetchFavorites = async () => {
  loading.value = true
  try {
    const res = await favoriteApi.getList()
    if (res.code === 200) {
      favorites.value = res.data.list
    }
  } catch (error) {
    console.error('获取收藏列表失败', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  fetchFavorites()
})

onActivated(() => {
  window.addEventListener('scroll', handleScroll)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
})

onDeactivated(() => {
  window.removeEventListener('scroll', handleScroll)
})

const goBack = () => {
  router.back()
}

const goToDetail = (experienceId) => {
  router.push(`/experience/${experienceId}`)
}
</script>

<style scoped>
.favorites-container {
  min-height: 100vh;
  background: #f5f5f5;
  display: flex;
  flex-direction: column;
}

.header {
  background: transparent;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  gap: 16px;
  position: sticky;
  top: 0;
  z-index: 10;
  transition: all 0.3s ease;
}

.header.scrolled {
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.back-btn {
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
  flex-shrink: 0;
}

.back-btn:hover {
  background: #e0e0e0;
}

.back-btn svg {
  width: 22px;
  height: 22px;
}

.title {
  flex: 1;
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.spacer {
  width: 40px;
}

.main-content {
  flex: 1;
  padding: 20px;
}

.loading {
  text-align: center;
  padding: 60px 20px;
  color: #999;
  font-size: 16px;
}

.empty {
  text-align: center;
  padding: 80px 20px;
  color: #999;
}

.empty svg {
  width: 80px;
  height: 80px;
  margin-bottom: 16px;
  color: #ddd;
}

.empty p {
  font-size: 16px;
  margin: 0;
}

.card-grid {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.favorite-item {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transition: transform 0.3s, box-shadow 0.3s;
}

.favorite-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}

.favorite-item img {
  width: 140px;
  height: 100px;
  object-fit: cover;
  flex-shrink: 0;
}

.item-content {
  flex: 1;
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.item-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin: 0 0 6px 0;
}

.item-location {
  font-size: 13px;
  color: #999;
  margin: 0 0 8px 0;
}

.item-tags {
  display: flex;
  gap: 6px;
}

.tag {
  padding: 3px 10px;
  background: #f0f0f0;
  border-radius: 12px;
  font-size: 11px;
  color: #666;
}
</style>
