<template>
  <div class="filter-container">
    <header class="header" :class="{ scrolled: hasScrolled }">
      <button class="back-btn" @click="goBack">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M15 18l-6-6 6-6"/>
        </svg>
      </button>
      <h1 class="title">筛选</h1>
      <button class="reset-btn" @click="reset">重置</button>
    </header>

    <main class="main-content">
      <div class="filter-section">
        <h3 class="section-title">关键词</h3>
        <input
          v-model="localKeyword"
          type="text"
          class="keyword-input"
          placeholder="搜索旅行体验..."
        />
      </div>

      <div class="filter-section">
        <h3 class="section-title">体验类型</h3>
        <div class="options-grid">
          <button
            v-for="type in experienceTypes"
            :key="type.typeId"
            class="option-btn"
            :class="{ active: localExperienceTypeId === type.typeId }"
            @click="localExperienceTypeId = type.typeId"
          >
            {{ type.typeName }}
          </button>
          <button
            class="option-btn"
            :class="{ active: localExperienceTypeId === null }"
            @click="localExperienceTypeId = null"
          >
            全部
          </button>
        </div>
      </div>

      <div class="filter-section">
        <h3 class="section-title">视觉风格</h3>
        <div class="options-grid">
          <button
            v-for="style in visualStyles"
            :key="style.styleId"
            class="option-btn"
            :class="{ active: localVisualStyleId === style.styleId }"
            @click="localVisualStyleId = style.styleId"
          >
            {{ style.styleName }}
          </button>
          <button
            class="option-btn"
            :class="{ active: localVisualStyleId === null }"
            @click="localVisualStyleId = null"
          >
            全部
          </button>
        </div>
      </div>

      <div class="filter-section">
        <h3 class="section-title">小众程度</h3>
        <div class="options-grid">
          <button
            v-for="level in nicheLevels"
            :key="level.levelId"
            class="option-btn"
            :class="{ active: localNicheLevelId === level.levelId }"
            @click="localNicheLevelId = level.levelId"
          >
            {{ level.levelName }}
          </button>
          <button
            class="option-btn"
            :class="{ active: localNicheLevelId === null }"
            @click="localNicheLevelId = null"
          >
            全部
          </button>
        </div>
      </div>
    </main>

    <footer class="footer">
      <button class="apply-btn" @click="apply">
        应用筛选
      </button>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted, onActivated, onBeforeUnmount, onDeactivated } from 'vue'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { useFilterStore } from '../stores/filterStore'
import { useExperienceStore } from '../stores/experienceStore'

const router = useRouter()
const filterStore = useFilterStore()
const experienceStore = useExperienceStore()

const { filters, setFilter, resetFilters } = filterStore
const { experienceTypes, visualStyles, nicheLevels } = storeToRefs(experienceStore)
const { fetchCategories } = experienceStore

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

// 本地状态，不直接修改 store
const localKeyword = ref('')
const localExperienceTypeId = ref(null)
const localVisualStyleId = ref(null)
const localNicheLevelId = ref(null)

const loadData = async () => {
  await fetchCategories()
  // 从 store 加载已保存的筛选条件到本地
  localKeyword.value = filters.keyword || ''
  localExperienceTypeId.value = filters.experienceTypeId || null
  localVisualStyleId.value = filters.visualStyleId || null
  localNicheLevelId.value = filters.nicheLevelId || null
}

const apply = () => {
  // 一次性更新所有筛选条件到 store
  setFilter('keyword', localKeyword.value)
  setFilter('experienceTypeId', localExperienceTypeId.value)
  setFilter('visualStyleId', localVisualStyleId.value)
  setFilter('nicheLevelId', localNicheLevelId.value)
  router.push('/home')
}

const goBack = () => {
  router.back()
}

const reset = () => {
  localKeyword.value = ''
  localExperienceTypeId.value = null
  localVisualStyleId.value = null
  localNicheLevelId.value = null
}
</script>

<style scoped>
.filter-container {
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

.back-btn,
.reset-btn {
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

.reset-btn {
  width: auto;
  height: auto;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 14px;
}

.back-btn:hover,
.reset-btn:hover {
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

.main-content {
  flex: 1;
  padding: 20px;
  padding-bottom: 100px;
}

.filter-section {
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 16px;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin: 0 0 16px 0;
}

.keyword-input {
  width: 100%;
  padding: 12px 16px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  box-sizing: border-box;
  transition: border-color 0.3s;
}

.keyword-input:focus {
  outline: none;
  border-color: #667eea;
}

.options-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.option-btn {
  padding: 8px 20px;
  border: 2px solid #e0e0e0;
  border-radius: 20px;
  background: white;
  color: #666;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
}

.option-btn:hover {
  border-color: #667eea;
  color: #667eea;
}

.option-btn.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-color: transparent;
}

.footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: white;
  padding: 12px 20px;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.06);
}

.apply-btn {
  width: 100%;
  padding: 14px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.3s;
}

.apply-btn:hover {
  opacity: 0.9;
}
</style>
