import { api } from './api'

export async function addPrescription(payload) {
  const { data } = await api.post('/api/prescription/add', payload)
  return data
}

export async function getAllPrescriptions() {
  const { data } = await api.get('/api/prescription/all')
  return data
}

export async function updatePrescription(id, payload) {
  const { data } = await api.put(`/api/prescription/update/${id}`, payload)
  return data
}

