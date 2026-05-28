import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { authApi } from '../api/client'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('algovision_user')
      return stored ? JSON.parse(stored) : null
    } catch {
      return null
    }
  })
  const [loading, setLoading] = useState(!!localStorage.getItem('algovision_token'))

  const refreshUser = useCallback(async () => {
    const token = localStorage.getItem('algovision_token')
    if (!token) {
      setUser(null)
      setLoading(false)
      return
    }
    try {
      const { data } = await authApi.me()
      setUser(data)
      localStorage.setItem('algovision_user', JSON.stringify(data))
    } catch {
      localStorage.removeItem('algovision_token')
      localStorage.removeItem('algovision_user')
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refreshUser()
    const onLogout = () => {
      setUser(null)
    }
    window.addEventListener('auth:logout', onLogout)
    return () => window.removeEventListener('auth:logout', onLogout)
  }, [refreshUser])

  const login = async (email, password) => {
    const { data } = await authApi.login({ email, password })
    localStorage.setItem('algovision_token', data.access_token)
    await refreshUser()
    return data
  }

  const signup = async (email, username, password) => {
    await authApi.signup({ email, username, password })
    return login(email, password)
  }

  const logout = () => {
    localStorage.removeItem('algovision_token')
    localStorage.removeItem('algovision_user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
