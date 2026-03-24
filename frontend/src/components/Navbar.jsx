import { LogOut } from 'lucide-react'
import { APP_TITLE, ROLES } from '../utils/constants'
import { useAuth } from '../context/useAuth'

export default function Navbar() {
  const { isAuthed, logout, role } = useAuth()
  const tone =
    role === ROLES.doctor
      ? 'border-blue-200 bg-blue-50 text-blue-900 hover:border-blue-300 hover:bg-blue-100'
      : role === ROLES.patient
        ? 'border-emerald-200 bg-emerald-50 text-emerald-900 hover:border-emerald-300 hover:bg-emerald-100'
        : role === ROLES.receptionist
          ? 'border-amber-200 bg-amber-50 text-amber-900 hover:border-amber-300 hover:bg-amber-100'
          : 'border-violet-200 bg-violet-50 text-violet-900 hover:border-violet-300 hover:bg-violet-100'

  return (
    <header className="sticky top-0 z-20 border-b border-cyan-100 bg-gradient-to-r from-white/90 via-cyan-50/80 to-sky-50/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <div className="min-w-0">
          <div className="truncate text-sm font-medium text-sky-900">{APP_TITLE}</div>
        </div>

        {isAuthed ? (
          <button
            onClick={logout}
            className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm shadow-sm transition ${tone}`}
          >
            <LogOut size={16} />
            Logout
          </button>
        ) : null}
      </div>
    </header>
  )
}

