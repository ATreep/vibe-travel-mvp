import apiClient from './axios'

export const experienceApi = {
  getRecommendList(params = {}) {
    return apiClient.get('/experiences/recommend', { params })
  },

  getList(params = {}) {
    return apiClient.get('/experiences', { params })
  },

  getDetail(experienceId) {
    return apiClient.get(`/experiences/${experienceId}`)
  },

  getComments(experienceId, params = {}) {
    return apiClient.get(`/experiences/${experienceId}/comments`, { params })
  },

  addComment(experienceId, content) {
    return apiClient.post(`/experiences/${experienceId}/comments`, { content })
  }
}

export const adminExperienceApi = {
  getList(params = {}) {
    return apiClient.get('/admin/experiences', { params })
  },

  create(data) {
    return apiClient.post('/admin/experiences', data)
  },

  update(experienceId, data) {
    return apiClient.put(`/admin/experiences/${experienceId}`, data)
  },

  delete(experienceId) {
    return apiClient.delete(`/admin/experiences/${experienceId}`)
  },

  getUsers(params = {}) {
    return apiClient.get('/admin/users', { params })
  },

  getStatistics() {
    return apiClient.get('/admin/statistics')
  }
}
