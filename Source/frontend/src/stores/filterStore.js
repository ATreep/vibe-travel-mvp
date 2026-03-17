import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useFilterStore = defineStore('filter', () => {
  const filters = ref({
    experienceTypeId: null,
    visualStyleId: null,
    nicheLevelId: null,
    keyword: ''
  })

  const setFilter = (key, value) => {
    filters.value[key] = value
  }

  const resetFilters = () => {
    filters.value = {
      experienceTypeId: null,
      visualStyleId: null,
      nicheLevelId: null,
      keyword: ''
    }
  }

  return {
    filters,
    setFilter,
    resetFilters
  }
})
