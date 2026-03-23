import { api } from './api'

export async function bookAppointment(payload) {
  const { data } = await api.post('/api/appointment/book', payload)
  return data
}

export async function getAllAppointments() {
  const { data } = await api.get('/api/appointment/all')
  return data
}

export async function updateAppointment(id, payload) {
  const { data } = await api.put(`/api/appointment/update/${id}`, payload)
  return data
}

export async function cancelAppointment(id) {
  const { data } = await api.delete(`/api/appointment/cancel/${id}`)
  return data
}

