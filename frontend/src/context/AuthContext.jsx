import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import * as authService from '../services/authService'
import { clearSession, getStoredUser, getToken, isTokenExpired, saveSession } from '../utils/storage'

const AuthContext = createContext(null)

function loadInitialSession() {
  const token = getToken()
  if (!token || isTokenExpired(token)) {
    clearSession()
    return { token: null, user: null }
  }
  return { token, user: getStoredUser() }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(loadInitialSession)

  const logout = useCallback(() => {
    clearSession()
    setSession({ token: null, user: null })
  }, [])

  // api.js fires this event when the backend rejects our token.
  useEffect(() => {
    window.addEventListener('auth:expired', logout)
    return () => window.removeEventListener('auth:expired', logout)
  }, [logout])

  // Log out automatically when the 1-hour token runs out.
  useEffect(() => {
    if (!session.token) return undefined
    const timer = setInterval(() => {
      if (isTokenExpired(session.token)) logout()
    }, 30000)
    return () => clearInterval(timer)
  }, [session.token, logout])

  const login = useCallback(async ({ email, password, remember }) => {
    const data = await authService.loginUser({ email, password })
    saveSession(data.token, data.user, remember)
    setSession({ token: data.token, user: data.user })
    return data
  }, [])

  const register = useCallback((values) => authService.registerUser(values), [])

  const value = useMemo(
    () => ({
      user: session.user,
      token: session.token,
      isAuthenticated: Boolean(session.token),
      login,
      register,
      logout,
    }),
    [session, login, register, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside <AuthProvider>')
  return context
}
