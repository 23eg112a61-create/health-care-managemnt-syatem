import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import * as authService from '../services/authService'
import { normalizeRole, STORAGE_KEYS } from '../utils/constants'
import { AuthContext } from './authStore'

function safeJsonParse(value) {
  try {
    return JSON.parse(value)
  } catch {
    return null
  }
}

function extractAuth(data, fallbackRole) {
  const token = data?.token || data?.accessToken || data?.jwt
  const user = data?.user || data?.profile || data?.data?.user || null
  const role = normalizeRole(user?.role || data?.role || fallbackRole)
  return { token: token || null, user: user ? { ...user, role } : role ? { role } : null, role }
}

export default function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(STORAGE_KEYS.token))
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem(STORAGE_KEYS.user)
    return raw ? safeJsonParse(raw) : null
  })

  const role = normalizeRole(user?.role)

  useEffect(() => {
    if (token) localStorage.setItem(STORAGE_KEYS.token, token)
    else localStorage.removeItem(STORAGE_KEYS.token)
  }, [token])

  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user))
    else localStorage.removeItem(STORAGE_KEYS.user)
  }, [user])

  const value = useMemo(() => {
    const isAuthed = Boolean(token)

    async function login({ email, password, role: selectedRole }) {
      const data = await authService.login({ email, password, role: selectedRole })
      const next = extractAuth(data, selectedRole)
      if (!next.token) throw new Error('Login succeeded but no token returned')
      setToken(next.token)
      setUser(next.user || (next.role ? { role: next.role } : null))
      toast.success('Welcome back')
      return next
    }

    async function register(payload) {
      const data = await authService.register(payload)
      toast.success('Registered successfully')
      return data
    }

    function logout() {
      setToken(null)
      setUser(null)
      toast.success('Logged out')
    }

    return { token, user, role, isAuthed, login, register, logout, setUser }
  }, [token, user, role])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
