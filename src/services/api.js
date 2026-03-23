import axios from 'axios'
import { STORAGE_KEYS } from '../utils/constants'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000',
  headers: { 'Content-Type': 'application/json' },
})

export async function checkApiHealth() {
  const { data } = await api.get('/')
  return data
}

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(STORAGE_KEYS.token)
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (res) => res,
  (err) => {
    // Let callers handle messaging; we normalize a bit here.
    const message =
      err?.response?.data?.message ||
      err?.response?.data?.error ||
      err?.message ||
      'Request failed'
    err.normalizedMessage = message
    return Promise.reject(err)
  },
)

