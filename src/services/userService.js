import { api } from './api'

export async function getUsers() {
  const { data } = await api.get('/api/users')
  return data
}

export async function getDoctors() {
  const { data } = await api.get('/api/users/doctor')
  return data
}

export async function getPatients() {
  const { data } = await api.get('/api/users/patient')
  return data
}

// Backend endpoint not specified in prompt; this is a conventional default.
export async function deleteUser(id) {
  const { data } = await api.delete(`/api/users/${id}`)
  return data
}

