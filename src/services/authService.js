import api from './api'
import { API_BASE_URL, ENDPOINTS } from '@/config/api'
import axios from 'axios'

export const authService = {
  async getCsrfToken() {
    await axios.get(`${API_BASE_URL}/sanctum/csrf-cookie`, {
      withCredentials: true
    })
  },

  async register(userData) {
    await this.getCsrfToken()
    const response = await api.post(ENDPOINTS.REGISTER, userData)
    // Don't auto-login after registration, let user login manually
    return response.data
  },

  async login(credentials) {
    await this.getCsrfToken()
    const response = await api.post(ENDPOINTS.LOGIN, credentials)
    if (response.data.token) {
      localStorage.setItem('auth_token', response.data.token)
    }
    return response.data
  },

  async logout() {
    try {
      await api.post(ENDPOINTS.LOGOUT)
    } finally {
      localStorage.removeItem('auth_token')
    }
  },

  async getUser() {
    const response = await api.get(ENDPOINTS.USER)
    return response.data
  },

  isAuthenticated() {
    return !!localStorage.getItem('auth_token')
  }
}

