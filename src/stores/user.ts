import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  const user = ref<{
    id?: string
    name?: string
    avatar?: string
    phone?: string
    department?: string
    position?: string
  } | null>(null)

  const token = ref('')

  const login = (userInfo: typeof user.value) => {
    user.value = userInfo
    token.value = 'mock-token-' + Date.now()
    uni.setStorageSync('user', JSON.stringify(userInfo))
    uni.setStorageSync('token', token.value)
  }

  const logout = () => {
    user.value = null
    token.value = ''
    uni.removeStorageSync('user')
    uni.removeStorageSync('token')
  }

  const initUser = () => {
    const storedUser = uni.getStorageSync('user')
    const storedToken = uni.getStorageSync('token')
    if (storedUser && storedToken) {
      user.value = JSON.parse(storedUser)
      token.value = storedToken
    }
  }

  return {
    user,
    token,
    login,
    logout,
    initUser,
  }
})
