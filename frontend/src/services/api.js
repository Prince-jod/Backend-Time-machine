import axios from 'axios'
import { API_URL } from '../utils/config'
import { clearSession, getToken } from '../utils/storage'

// One Axios instance used by every service file.
const api = axios.create({
  baseURL: API_URL,
  timeout: 30000,
})

// Attach the JWT to every request automatically.
api.interceptors.request.use((config) => {
  const token = getToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// If the backend says the token is invalid or expired, clear the session and
// tell the app. Login/register 401s are normal errors and are left alone.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = error.config?.url || ''
    const isAuthCall = url.includes('/api/auth/')
    if (error.response?.status === 401 && !isAuthCall) {
      clearSession()
      window.dispatchEvent(new Event('auth:expired'))
    }
    return Promise.reject(error)
  },
)

export default api
