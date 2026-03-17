import { defineStore } from 'pinia'
import { ref } from 'vue'
import { experienceApi } from '../api/experience'
import { categoryApi } from '../api/category'

export const useExperienceStore = defineStore('experience', () => {
  const recommendList = ref([])
  const experienceList = ref([])
  const experienceDetail = ref(null)
  const experienceTypes = ref([])
  const visualStyles = ref([])
  const nicheLevels = ref([])
  const loading = ref(false)
  const total = ref(0)

  const fetchRecommendList = async (params = {}) => {
    loading.value = true
    try {
      const res = await experienceApi.getRecommendList(params)
      if (res.code === 200) {
        recommendList.value = res.data.list
        total.value = res.data.total
      }
    } catch (error) {
      console.error('获取推荐列表失败', error)
    } finally {
      loading.value = false
    }
  }

  const fetchExperienceList = async (params = {}) => {
    loading.value = true
    try {
      const res = await experienceApi.getList(params)
      if (res.code === 200) {
        experienceList.value = res.data.list
        total.value = res.data.total
      }
    } catch (error) {
      console.error('获取体验列表失败', error)
    } finally {
      loading.value = false
    }
  }

  const fetchExperienceDetail = async (experienceId) => {
    loading.value = true
    try {
      const res = await experienceApi.getDetail(experienceId)
      if (res.code === 200) {
        experienceDetail.value = res.data
      }
    } catch (error) {
      console.error('获取体验详情失败', error)
    } finally {
      loading.value = false
    }
  }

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

  return {
    recommendList,
    experienceList,
    experienceDetail,
    experienceTypes,
    visualStyles,
    nicheLevels,
    loading,
    total,
    fetchRecommendList,
    fetchExperienceList,
    fetchExperienceDetail,
    fetchCategories
  }
})
