import { api } from './api'

export async function getDashboardAnalytics() {
  const { data } = await api.get('/api/analytics/dashboard')
  return data
}
