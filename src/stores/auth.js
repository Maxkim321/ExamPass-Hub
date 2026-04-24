
import { ref, computed } from 'vue'
import { authAPI } from '../api'

const user = ref(JSON.parse(localStorage.getItem('currentUser') || 'null'))
const isLoggedIn = ref(localStorage.getItem('isLoggedIn') === 'true')
const loading = ref(false)

export function useAuthStore() {
  const login = async (data) => {
    loading.value = true
    try {
      const result = await authAPI.login(data)
      isLoggedIn.value = true
      user.value = result.user
      localStorage.setItem('isLoggedIn', 'true')
      localStorage.setItem('token', result.token)
      localStorage.setItem('currentUser', JSON.stringify(result.user))
      return result
    } finally {
      loading.value = false
    }
  }

  const register = async (data) => {
    loading.value = true
    try {
      const result = await authAPI.register(data)
      isLoggedIn.value = true
      user.value = result.user
      localStorage.setItem('isLoggedIn', 'true')
      localStorage.setItem('token', result.token)
      localStorage.setItem('currentUser', JSON.stringify(result.user))
      return result
    } finally {
      loading.value = false
    }
  }

  const logout = () => {
    isLoggedIn.value = false
    user.value = null
    localStorage.removeItem('isLoggedIn')
    localStorage.removeItem('token')
    localStorage.removeItem('currentUser')
  }

  const updateUser = (newUser) => {
    user.value = { ...user.value, ...newUser }
    localStorage.setItem('currentUser', JSON.stringify(user.value))
  }

  const fetchUser = async () => {
    try {
      const result = await authAPI.getMe()
      user.value = result.user
      localStorage.setItem('currentUser', JSON.stringify(result.user))
    } catch (error) {
      console.error('获取用户信息失败:', error)
    }
  }

  return {
    user: computed(() => user.value),
    isLoggedIn: computed(() => isLoggedIn.value),
    loading: computed(() => loading.value),
    login,
    register,
    logout,
    updateUser,
    fetchUser
  }
}

export default useAuthStore
