export const APP_TITLE = 'NeonCare HMS – Smart Hospital Management System'

export const ROLES = /** @type {const} */ ({
  patient: 'PATIENT',
  doctor: 'DOCTOR',
  admin: 'ADMIN',
  receptionist: 'RECEPTIONIST',
})

export const ROLE_LABELS = {
  [ROLES.patient]: 'Patient',
  [ROLES.doctor]: 'Doctor',
  [ROLES.admin]: 'Admin',
  [ROLES.receptionist]: 'Receptionist',
}

export const STORAGE_KEYS = {
  token: 'neoncare.token',
  user: 'neoncare.user',
}

export function normalizeRole(input) {
  if (!input) return null
  const v = String(input).trim().toUpperCase()
  if (v === 'PATIENT') return ROLES.patient
  if (v === 'DOCTOR') return ROLES.doctor
  if (v === 'ADMIN') return ROLES.admin
  if (v === 'RECEPTIONIST') return ROLES.receptionist
  return null
}

