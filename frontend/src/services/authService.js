import api from './api'

export async function registerUser({ name, email, password }) {
  const { data } = await api.post('/api/auth/register', { name, email, password })
  return data
}

export async function loginUser({ email, password }) {
  const { data } = await api.post('/api/auth/login', { email, password })
  return data // { success, message, token, user }
}

export async function forgotPassword(email) {
  const { data } = await api.post('/api/auth/forgot-password', { email })
  return data // { success, message, resetToken } (your backend returns the token for development)
}

export async function resetPassword({ token, newPassword }) {
  const { data } = await api.post('/api/auth/reset-password', { token, newPassword })
  return data
}
