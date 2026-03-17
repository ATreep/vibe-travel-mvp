import apiClient from './axios'

export const categoryApi = {
  getExperienceTypes() {
    return apiClient.get('/categories/experience-types')
  },

  getVisualStyles() {
    return apiClient.get('/categories/visual-styles')
  },

  getNicheLevels() {
    return apiClient.get('/categories/niche-levels')
  }
}
