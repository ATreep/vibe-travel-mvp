<template>
  <div class="experience-card" @click="goToDetail">
    <div class="card-image">
      <img :src="experience.coverImage || 'https://via.placeholder.com/400x300?text=No+Image'" :alt="experience.title" />
      <button class="favorite-btn" @click="toggleFavorite" :class="{ active: experience.isFavorited }">
        <svg v-if="experience.isFavorited" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
        <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </button>
    </div>
    <div class="card-content" :style="{ backgroundImage: `url(${experience.coverImage || 'https://via.placeholder.com/400x300?text=No+Image'})` }">
      <div class="content-overlay">
        <h3 class="card-title">{{ experience.title }}</h3>
        <p class="card-subtitle">{{ experience.subtitle }}</p>
        <p class="card-location">{{ experience.location }}</p>
        <div class="card-tags">
          <span class="tag" v-if="experience.experienceType">{{ experience.experienceType.typeName }}</span>
          <span class="tag" v-if="experience.visualStyle">{{ experience.visualStyle.styleName }}</span>
          <span class="tag" v-if="experience.nicheLevel">{{ experience.nicheLevel.levelName }}</span>
        </div>
        <div class="card-stats">
          <span class="stat">👁️ {{ experience.viewCount }}</span>
          <span class="stat">❤️ {{ experience.favoriteCount }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { toRefs } from 'vue'
import { useRouter } from 'vue-router'
import { favoriteApi } from '../api/favorite'

const props = defineProps({
  experience: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['update'])

const router = useRouter()
const { experience } = toRefs(props)

const goToDetail = () => {
  router.push(`/experience/${experience.value.experienceId}`)
}

const toggleFavorite = async (event) => {
  event.stopPropagation()
  try {
    if (experience.value.isFavorited) {
      await favoriteApi.remove(experience.value.experienceId)
      experience.value.isFavorited = false
      experience.value.favoriteCount--
    } else {
      await favoriteApi.add(experience.value.experienceId)
      experience.value.isFavorited = true
      experience.value.favoriteCount++
    }
    emit('update', { ...experience.value })
  } catch (error) {
    console.error('收藏操作失败', error)
  }
}
</script>

<style scoped>
.experience-card {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
}

.experience-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}

.card-image {
  position: relative;
  width: 100%;
  height: 200px;
  overflow: hidden;
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.favorite-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.9);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s;
}

.favorite-btn:hover {
  transform: scale(1.1);
}

.favorite-btn svg {
  width: 20px;
  height: 20px;
}

.favorite-btn.active {
  color: #e74c3c;
}

.favorite-btn:not(.active) {
  color: #666;
}

.card-content {
  position: relative;
  padding: 16px;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  transform: scaleY(-1);
  overflow: hidden;
}

.card-content::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.55);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  z-index: 1;
}

.content-overlay {
  position: relative;
  z-index: 2;
  transform: scaleY(-1);
}

.card-title {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0 0 8px 0;
  text-shadow: 0 1px 2px rgba(255, 255, 255, 0.5);
}

.card-subtitle {
  font-size: 14px;
  color: #555;
  margin: 0 0 8px 0;
  text-shadow: 0 1px 2px rgba(255, 255, 255, 0.5);
}

.card-location {
  font-size: 13px;
  color: #777;
  margin: 0 0 12px 0;
  text-shadow: 0 1px 2px rgba(255, 255, 255, 0.5);
}

.card-tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 12px;
}

.tag {
  padding: 4px 12px;
  background: rgba(255, 255, 255, 0.7);
  border-radius: 16px;
  font-size: 12px;
  color: #666;
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.card-stats {
  display: flex;
  gap: 16px;
  font-size: 13px;
  color: #888;
  text-shadow: 0 1px 2px rgba(255, 255, 255, 0.5);
}
</style>
