import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '../stores/userStore'

const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/LoginView.vue')
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('../views/RegisterView.vue')
  },
  {
    path: '/home',
    name: 'Home',
    component: () => import('../views/HomeView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/experience/:id',
    name: 'ExperienceDetail',
    component: () => import('../views/ExperienceDetailView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/filter',
    name: 'Filter',
    component: () => import('../views/FilterView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/profile',
    name: 'Profile',
    component: () => import('../views/ProfileView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/favorites',
    name: 'Favorites',
    component: () => import('../views/FavoritesView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin/login',
    name: 'AdminLogin',
    component: () => import('../views/admin/AdminLoginView.vue')
  },
  {
    path: '/admin',
    redirect: '/admin/experiences'
  },
  {
    path: '/admin/experiences',
    name: 'AdminExperiences',
    component: () => import('../views/admin/ExperienceListView.vue'),
    meta: { requiresAdmin: true }
  },
  {
    path: '/admin/experiences/new',
    name: 'AdminExperienceNew',
    component: () => import('../views/admin/ExperienceEditView.vue'),
    meta: { requiresAdmin: true }
  },
  {
    path: '/admin/experiences/:id/edit',
    name: 'AdminExperienceEdit',
    component: () => import('../views/admin/ExperienceEditView.vue'),
    meta: { requiresAdmin: true }
  },
  {
    path: '/admin/users',
    name: 'AdminUsers',
    component: () => import('../views/admin/UserListView.vue'),
    meta: { requiresAdmin: true }
  },
  {
    path: '/admin/statistics',
    name: 'AdminStatistics',
    component: () => import('../views/admin/StatisticsView.vue'),
    meta: { requiresAdmin: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const userStore = useUserStore()
  const adminToken = localStorage.getItem('adminToken')

  // 如果已登录，访问登录页则重定向到首页
  if (to.path === '/login' && userStore.isLoggedIn) {
    next('/home')
  } else if (to.meta.requiresAuth && !userStore.isLoggedIn) {
    next('/login')
  } else if (to.meta.requiresAdmin && !adminToken) {
    next('/admin/login')
  } else {
    next()
  }
})

export default router
