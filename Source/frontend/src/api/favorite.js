import apiClient from './axios'

export const favoriteApi = {
  getList(params = {}) {
    return apiClient.get('/favorites', { params })
  },

  add(experienceId) {
    return apiClient.post('/favorites', { experienceId })
  },

  remove(experienceId) {
    return apiClient.delete(`/favorites/${experienceId}`)
  }
}
