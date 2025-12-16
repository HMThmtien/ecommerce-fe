import axios from 'axios'
import { storage } from '../utils/storage'

// Dùng env của Vite để dễ đổi base URL khi deploy
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080',
})

// Gắn token vào header Authorization nếu có
apiClient.interceptors.request.use((config) => {
  const token = storage.getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default apiClient
