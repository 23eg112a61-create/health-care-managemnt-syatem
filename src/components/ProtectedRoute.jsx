import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

export default function ProtectedRoute({ allowRoles }) {
  const { isAuthed, role } = useAuth()

  if (!isAuthed) return <Navigate to="/auth/role" replace />
  if (Array.isArray(allowRoles) && allowRoles.length > 0 && !allowRoles.includes(role))
    return <Navigate to="/auth/role" replace />
  return <Outlet />
}

