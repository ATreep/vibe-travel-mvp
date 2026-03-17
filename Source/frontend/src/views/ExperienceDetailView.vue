<template>
  <div class="detail-container">
    <header class="detail-header" :class="{ scrolled: hasScrolled }">
      <button class="back-btn" @click="goBack">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M15 18l-6-6 6-6"/>
        </svg>
      </button>
      <h1 class="detail-title">详情</h1>
      <button class="share-btn" @click="share">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="18" cy="5" r="3"/>
          <circle cx="6" cy="12" r="3"/>
          <circle cx="18" cy="19" r="3"/>
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
        </svg>
      </button>
    </header>

    <div v-if="loading" class="loading">加载中...</div>
    <div v-else-if="!experience" class="empty">内容不存在</div>
    <div v-else class="detail-content">
      <MediaCarousel :images="experience.images" :videos="experience.videos" />

      <div class="content-wrapper">
        <h2 class="title">{{ experience.title }}</h2>
        <p class="subtitle">{{ experience.subtitle }}</p>
        <p class="location">{{ experience.location }}</p>

        <div class="tags">
          <span class="tag" v-if="experience.experienceType">{{ experience.experienceType.typeName }}</span>
          <span class="tag" v-if="experience.visualStyle">{{ experience.visualStyle.styleName }}</span>
          <span class="tag" v-if="experience.nicheLevel">{{ experience.nicheLevel.levelName }}</span>
        </div>

        <div class="description">
          {{ experience.description }}
        </div>

        <div class="stats">
          <span class="stat">👁️ {{ experience.viewCount }} 浏览</span>
          <span class="stat">❤️ {{ experience.favoriteCount }} 收藏</span>
        </div>
      </div>
    </div>

    <div v-if="experience" class="bottom-bar">
      <button class="action-btn favorite" :class="{ active: experience.isFavorited }" @click="toggleFavorite">
        <svg v-if="experience.isFavorited" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
        <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
        <span>{{ experience.isFavorited ? '已收藏' : '收藏' }}</span>
      </button>
      <button class="action-btn primary" @click="toggleCommentInput">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
        <span>评论</span>
      </button>
    </div>

    <div v-if="showCommentInput" class="comment-input-section">
      <textarea
        v-model="newComment"
        class="comment-textarea"
        placeholder="写下你的感受..."
        rows="3"
      ></textarea>
      <div class="comment-actions">
        <button class="cancel-btn" @click="showCommentInput = false">取消</button>
        <button class="submit-btn" @click="submitComment">发表</button>
      </div>
    </div>

    <div v-if="comments && comments.length > 0" class="comments-section">
      <h3 class="comments-title">评论 ({{ comments.length }})</h3>
      <div class="comments-list">
        <div v-for="comment in comments" :key="comment.commentId" class="comment-item">
          <div class="comment-avatar">
            <img :src="comment.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + comment.userId" :alt="comment.nickname" />
          </div>
          <div class="comment-content">
            <div class="comment-header">
              <span class="comment-author">{{ comment.nickname }}</span>
              <span class="comment-time">{{ new Date(comment.createdAt).toLocaleString('zh-CN') }}</span>
            </div>
            <p class="comment-text">{{ comment.content }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, computed, onMounted, onActivated, onBeforeUnmount, onDeactivated } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useExperienceStore } from '../stores/experienceStore'
import { favoriteApi } from '../api/favorite'
import { experienceApi } from '../api/experience'
import MediaCarousel from '../components/MediaCarousel.vue'

const router = useRouter()
const route = useRoute()
const experienceStore = useExperienceStore()

const experience = computed(() => experienceStore.experienceDetail)
const loading = computed(() => experienceStore.loading)

const hasScrolled = ref(false)

const handleScroll = () => {
  hasScrolled.value = window.scrollY > 10
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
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

const comments = ref([])
const newComment = ref('')
const showCommentInput = ref(false)

const loadExperienceData = async () => {
  const id = route.params.id
  console.log('🔵 loadExperienceData called with id:', id)
  if (id) {
    const parsedId = parseInt(id)
    if (!isNaN(parsedId)) {
      console.log('🔵 Fetching experience detail for ID:', parsedId)
      // 重置状态，避免显示旧数据
      comments.value = []
      await experienceStore.fetchExperienceDetail(parsedId)
      await fetchComments(parsedId)
      console.log('🔵 Experience data loaded:', experienceStore.experienceDetail?.title)
    }
  }
}

// 监听路由参数变化，包括首次加载
watch(() => route.fullPath, (newPath) => {
  console.log('🔵 Route changed, fullPath:', newPath)
  loadExperienceData()
}, { immediate: true })

const goBack = () => {
  router.back()
}

const share = () => {
  if (navigator.share) {
    navigator.share({
      title: experience?.title,
      url: window.location.href
    })
  } else {
    alert('分享链接：' + window.location.href)
  }
}

const toggleFavorite = async () => {
  try {
    if (experience.value?.isFavorited) {
      await favoriteApi.remove(experience.value.experienceId)
      experience.value.isFavorited = false
      experience.value.favoriteCount--
    } else {
      await favoriteApi.add(experience.value.experienceId)
      experience.value.isFavorited = true
      experience.value.favoriteCount++
    }
  } catch (error) {
    console.error('收藏操作失败', error)
  }
}

const fetchComments = async (experienceId) => {
  try {
    const res = await experienceApi.getComments(experienceId)
    if (res.code === 200) {
      comments.value = res.data.list || []
    }
  } catch (error) {
    console.error('获取评论失败', error)
  }
}

const submitComment = async () => {
  if (!newComment.value.trim()) {
    alert('请输入评论内容')
    return
  }
  try {
    const res = await experienceApi.addComment(experience.value?.experienceId, newComment.value)
    if (res.code === 200) {
      comments.value.unshift(res.data)
      newComment.value = ''
      showCommentInput.value = false
    }
  } catch (error) {
    console.error('发表评论失败', error)
    if (error.response?.status === 401) {
      alert('请先登录')
      router.push('/login')
    }
  }
}

const toggleCommentInput = () => {
  showCommentInput.value = !showCommentInput.value
}
</script>

<style scoped>
.detail-container {
  min-height: 100vh;
  background: #f5f5f5;
  display: flex;
  flex-direction: column;
}

.detail-header {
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

.detail-header.scrolled {
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.back-btn,
.share-btn {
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

.back-btn:hover,
.share-btn:hover {
  background: #e0e0e0;
}

.back-btn svg,
.share-btn svg {
  width: 22px;
  height: 22px;
}

.detail-title {
  flex: 1;
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.loading,
.empty {
  text-align: center;
  padding: 60px 20px;
  color: #999;
  font-size: 16px;
}

.detail-content {
  flex: 1;
  padding-bottom: 80px;
}

.content-wrapper {
  padding: 20px;
  background: white;
  margin-top: 12px;
}

.title {
  font-size: 24px;
  font-weight: 600;
  color: #333;
  margin: 0 0 8px 0;
}

.subtitle {
  font-size: 16px;
  color: #666;
  margin: 0 0 8px 0;
}

.location {
  font-size: 14px;
  color: #999;
  margin: 0 0 16px 0;
}

.tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.tag {
  padding: 6px 16px;
  background: #f0f0f0;
  border-radius: 20px;
  font-size: 13px;
  color: #666;
}

.description {
  font-size: 15px;
  line-height: 1.8;
  color: #333;
  margin-bottom: 24px;
  white-space: pre-wrap;
}

.stats {
  display: flex;
  gap: 24px;
  font-size: 14px;
  color: #999;
  padding-top: 16px;
  border-top: 1px solid #f0f0f0;
}

.bottom-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: white;
  display: flex;
  gap: 12px;
  padding: 12px 20px;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.06);
}

.action-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 20px;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.3s;
}

.action-btn svg {
  width: 20px;
  height: 20px;
}

.action-btn.favorite {
  background: #f5f5f5;
  color: #666;
}

.action-btn.favorite.active {
  color: #e74c3c;
}

.action-btn.favorite:hover {
  background: #e8e8e8;
}

.action-btn.primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.action-btn.primary:hover {
  opacity: 0.9;
}

.comment-input-section {
  background: white;
  padding: 20px;
  margin-top: 12px;
}

.comment-textarea {
  width: 100%;
  padding: 12px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
  resize: vertical;
  font-family: inherit;
  box-sizing: border-box;
  margin-bottom: 12px;
}

.comment-textarea:focus {
  outline: none;
  border-color: #667eea;
}

.comment-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}

.cancel-btn,
.submit-btn {
  padding: 8px 20px;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
  transition: background 0.3s;
}

.cancel-btn {
  background: #f5f5f5;
  color: #666;
}

.cancel-btn:hover {
  background: #e0e0e0;
}

.submit-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.submit-btn:hover {
  opacity: 0.9;
}

.comments-section {
  background: white;
  padding: 20px 20px 100px 20px;
  margin-top: 12px;
}

.comments-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin: 0 0 16px 0;
}

.comments-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.comment-item {
  display: flex;
  gap: 12px;
  padding-bottom: 16px;
  border-bottom: 1px solid #f0f0f0;
}

.comment-item:last-child {
  border-bottom: none;
}

.comment-avatar {
  flex-shrink: 0;
}

.comment-avatar img {
  width: 40px;
  height: 40px;
  border-radius: 50%;
}

.comment-content {
  flex: 1;
}

.comment-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.comment-author {
  font-size: 14px;
  font-weight: 600;
  color: #333;
}

.comment-time {
  font-size: 12px;
  color: #999;
}

.comment-text {
  font-size: 14px;
  color: #333;
  margin: 0;
  line-height: 1.6;
}
</style>
