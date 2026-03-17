import { defineStore } from 'pinia'
import { ref } from 'vue'
import { authApi } from '../api/auth'

export const useUserStore = defineStore('user', () => {
  const user = ref(null)
  const token = ref(localStorage.getItem('token') || '')
  const isLoggedIn = ref(!!token.value)

  const setUser = (userData) => {
    user.value = userData
    localStorage.setItem('user', JSON.stringify(userData))
  }

  const setToken = (newToken) => {
    token.value = newToken
    isLoggedIn.value = !!newToken
    if (newToken) {
      localStorage.setItem('token', newToken)
    } else {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    }
  }

  const login = async (account, password) => {
    const res = await authApi.login(account, password)
    if (res.code === 200) {
      setToken(res.data.token)
      setUser(res.data)
      return true
    }
    return false
  }

  const register = async (account, password, nickname) => {
    const res = await authApi.register(account, password, nickname)
    if (res.code === 200) {
      setToken(res.data.token)
      setUser(res.data)
      return true
    }
    return false
  }

  const logout = () => {
    setToken('')
    user.value = null
  }

  const fetchUserInfo = async () => {
    try {
      const res = await authApi.getUserInfo()
      if (res.code === 200) {
        setUser(res.data)
      }
    } catch (error) {
      console.error('获取用户信息失败', error)
    }
  }

  return {
    user,
    token,
    isLoggedIn,
    setUser,
    setToken,
    login,
    register,
    logout,
    fetchUserInfo
  }
})
