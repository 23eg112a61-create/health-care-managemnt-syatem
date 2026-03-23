import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Sidebar from './Sidebar'

export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <div className="mx-auto flex max-w-7xl flex-col md:flex-row">
        <Sidebar />
        <main className="flex-1 p-4 md:p-6">
          <div className="pointer-events-none fixed inset-0 -z-10 bg-grid-glow" />
          <Outlet />
        </main>
      </div>
    </div>
  )
}

