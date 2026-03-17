import apiClient from './axios'

export const authApi = {
  login(account, password) {
    return apiClient.post('/auth/login', { account, password })
  },

  register(account, password, nickname) {
    return apiClient.post('/auth/register', { account, password, nickname })
  },

  getUserInfo() {
    return apiClient.get('/user/info')
  },

  updateUserInfo(data) {
    return apiClient.put('/user/info', data)
  }
}

export const adminAuthApi = {
  login(username, password) {
    return apiClient.post('/admin/auth/login', { username, password })
  }
}
