import apiClient from './apiClient'

export const authService = {
  async login({ email, password }) {
    const res = await apiClient.post('/api/auth/login', {
      email,
      password,
    })

    // Backend có thể trả ApiResponse => { data: { accessToken, user, ... } }
    const payload = res.data?.data || res.data
    const token = payload?.accessToken || payload?.token
    const user = payload?.user || { email: payload?.email || email }

    if (!token) {
      throw new Error('Token không hợp lệ từ backend')
    }

    return { user, token }
  },
}
