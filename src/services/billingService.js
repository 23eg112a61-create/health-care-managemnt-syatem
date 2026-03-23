import { api } from './api'

export async function getInvoices(params = {}) {
  const { data } = await api.get('/api/billing', { params })
  return data
}

export async function createInvoice(payload) {
  const { data } = await api.post('/api/billing', payload)
  return data
}

export async function updateInvoice(id, payload) {
  const { data } = await api.patch(`/api/billing/${id}`, payload)
  return data
}

export async function deleteInvoice(id) {
  const { data } = await api.delete(`/api/billing/${id}`)
  return data
}
