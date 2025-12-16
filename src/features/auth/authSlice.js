import { createSlice } from '@reduxjs/toolkit'
import { storage } from '../../utils/storage'

const tokenFromStorage = storage.getToken()
const userFromStorage = storage.getUser()

const initialState = {
  user: userFromStorage || null,
  token: tokenFromStorage || null,
  status: 'idle',
  error: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.user = action.payload.user
      state.token = action.payload.token
      storage.setToken(action.payload.token)
      storage.setUser(action.payload.user)
    },
    logout: (state) => {
      state.user = null
      state.token = null
      storage.clearToken()
      storage.clearUser()
    },
  },
})


export const { loginSuccess, logout } = authSlice.actions
export default authSlice.reducer
