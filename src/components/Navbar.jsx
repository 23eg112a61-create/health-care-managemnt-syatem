import { LogOut } from 'lucide-react'
import { APP_TITLE } from '../utils/constants'
import { useAuth } from '../context/useAuth'

export default function Navbar() {
  const { isAuthed, logout } = useAuth()

  return (
    <header className="sticky top-0 z-20 border-b border-white/5 bg-black/40 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <div className="min-w-0">
          <div className="truncate text-sm text-slate-300">{APP_TITLE}</div>
        </div>

        {isAuthed ? (
          <button
            onClick={logout}
            className="inline-flex items-center gap-2 rounded-xl border border-neon-500/30 bg-ink-900/50 px-3 py-2 text-sm text-slate-100 shadow-[0_0_0_1px_rgba(168,85,247,.12)] transition hover:border-neon-400/50 hover:shadow-neon"
          >
            <LogOut size={16} />
            Logout
          </button>
        ) : null}
      </div>
    </header>
  )
}

