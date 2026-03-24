import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Sidebar from './Sidebar'
import portalBg from '../assets/images/portal-bg.webp'
import { useAuth } from '../context/useAuth'
import { ROLES } from '../utils/constants'

export default function DashboardLayout() {
  const { role } = useAuth()
  const roleClass =
    role === ROLES.doctor
      ? 'dashboard-role-doctor'
      : role === ROLES.patient
        ? 'dashboard-role-patient'
        : role === ROLES.receptionist
          ? 'dashboard-role-receptionist'
          : 'dashboard-role-admin'

  return (
    <div className={`dashboard-theme ${roleClass} min-h-screen bg-healthcare-dashboard`}>
      <Navbar />
      <div className="mx-auto flex max-w-7xl flex-col md:flex-row">
        <Sidebar />
        <main className="flex-1 p-4 md:p-6">
          <div className="pointer-events-none fixed inset-0 -z-10 bg-grid-glow opacity-35" />
          <div className="role-glow-one pointer-events-none fixed left-60 top-20 -z-10 h-44 w-44 rounded-full blur-3xl" />
          <div className="role-glow-two pointer-events-none fixed right-8 top-32 -z-10 h-52 w-52 rounded-full blur-3xl" />
          <div
            className="pointer-events-none fixed bottom-0 right-0 -z-10 hidden h-[360px] w-[320px] bg-contain bg-bottom bg-no-repeat opacity-35 md:block"
            style={{
              backgroundImage: `url(${portalBg})`,
            }}
          />
          <Outlet />
        </main>
      </div>
    </div>
  )
}

