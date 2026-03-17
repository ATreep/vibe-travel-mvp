<template>
  <div class="login-container">
    <div class="login-card">
      <h1 class="brand-title">100种不可思议旅行</h1>
      <h2 class="login-title">登录</h2>
      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label>手机号/邮箱</label>
          <input
            v-model="account"
            type="text"
            placeholder="请输入手机号或邮箱"
            required
          />
        </div>
        <div class="form-group">
          <label>密码</label>
          <input
            v-model="password"
            type="password"
            placeholder="请输入密码"
            required
          />
        </div>
        <button type="submit" class="btn-primary" :disabled="loading">
          {{ loading ? '登录中...' : '登录' }}
        </button>
        <div v-if="errorMessage" class="error-message">{{ errorMessage }}</div>
      </form>
      <div class="link-group">
        <router-link to="/register">还没有账号？去注册</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/userStore'

const router = useRouter()
const userStore = useUserStore()

const account = ref('')
const password = ref('')
const loading = ref(false)
const errorMessage = ref('')

const handleLogin = async () => {
  loading.value = true
  errorMessage.value = ''
  try {
    const success = await userStore.login(account.value, password.value)
    if (success) {
      const userInfo = userStore.user
      if (userInfo?.isAdmin) {
        localStorage.setItem('adminToken', userStore.token)
        router.push('/admin/experiences')
      } else {
        router.push('/home')
      }
    } else {
      errorMessage.value = '登录失败，请检查账号密码'
    }
  } catch (error) {
    errorMessage.value = error.response?.data?.message || '登录失败，请稍后重试'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
}

.login-card {
  background: white;
  border-radius: 16px;
  padding: 40px;
  width: 100%;
  max-width: 400px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.brand-title {
  text-align: center;
  color: #333;
  font-size: 24px;
  margin-bottom: 8px;
}

.login-title {
  text-align: center;
  color: #666;
  font-size: 18px;
  margin-bottom: 32px;
  font-weight: normal;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  color: #333;
  font-weight: 500;
}

.form-group input {
  width: 100%;
  padding: 12px 16px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 0.3s;
  box-sizing: border-box;
}

.form-group input:focus {
  outline: none;
  border-color: #667eea;
}

.btn-primary {
  width: 100%;
  padding: 14px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s, opacity 0.2s;
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-2px);
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.error-message {
  margin-top: 16px;
  color: #e74c3c;
  text-align: center;
  font-size: 14px;
}

.link-group {
  margin-top: 24px;
  text-align: center;
}

.link-group a {
  color: #667eea;
  text-decoration: none;
  font-size: 14px;
}

.link-group a:hover {
  text-decoration: underline;
}
</style>
