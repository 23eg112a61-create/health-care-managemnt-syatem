import { useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Lock, Mail } from 'lucide-react'
import Card from '../../components/Card'
import ApiHealthBanner from '../../components/ApiHealthBanner'
import Loader from '../../components/Loader'
import { normalizeRole, ROLE_LABELS, ROLES } from '../../utils/constants'
import { useAuth } from '../../context/useAuth'
import { useApiHealth } from '../../hooks/useApiHealth'

function useQuery() {
  const { search } = useLocation()
  return useMemo(() => new URLSearchParams(search), [search])
}

function roleHome(role) {
  if (role === ROLES.patient) return '/patient'
  if (role === ROLES.doctor) return '/doctor'
  if (role === ROLES.admin) return '/admin'
  if (role === ROLES.receptionist) return '/receptionist'
  return '/auth/role'
}

export default function Login() {
  const q = useQuery()
  const nav = useNavigate()
  const { login } = useAuth()

  const selectedRole = normalizeRole(q.get('role')) || ROLES.patient
  const roleLabel = ROLE_LABELS[selectedRole] || 'User'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const apiHealth = useApiHealth()

  async function onSubmit(e) {
    e.preventDefault()
    if (!email.trim()) return toast.error('Email is required')
    if (!password) return toast.error('Password is required')

    try {
      setBusy(true)
      const res = await login({ email: email.trim(), password, role: selectedRole })
      nav(roleHome(res.role || selectedRole), { replace: true })
    } catch (err) {
      toast.error(err?.normalizedMessage || err?.message || 'Login failed')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="min-h-screen bg-black">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-grid-glow" />
      <div className="mx-auto flex min-h-screen max-w-xl items-center px-4 py-10">
        <Card
          title={`${roleLabel} Login`}
          icon={Lock}
          className="w-full"
          actions={
            <span className="rounded-full border border-neon-500/25 bg-black/30 px-3 py-1 text-xs text-slate-300">
              Role: <span className="text-neon-300">{selectedRole}</span>
            </span>
          }
        >
          <form onSubmit={onSubmit} className="grid gap-4">
            <ApiHealthBanner status={apiHealth} />
            <label className="grid gap-2">
              <span className="text-xs text-slate-400">Email</span>
              <div className="flex items-center gap-2 rounded-xl border border-neon-500/20 bg-black/30 px-3 py-2.5 focus-within:border-neon-400/45 focus-within:shadow-neon-soft">
                <Mail size={16} className="text-neon-300" />
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@hospital.com"
                  type="email"
                  className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500"
                />
              </div>
            </label>

            <label className="grid gap-2">
              <span className="text-xs text-slate-400">Password</span>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                type="password"
                className="w-full rounded-xl border border-neon-500/20 bg-black/30 px-3 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-neon-400/45 focus:shadow-neon-soft"
              />
            </label>

            <button
              disabled={busy}
              className="mt-2 inline-flex items-center justify-center rounded-2xl border border-neon-500/35 bg-ink-900/60 px-5 py-3 text-sm font-medium text-slate-100 shadow-neon-soft transition hover:border-neon-400/55 hover:shadow-neon disabled:cursor-not-allowed disabled:opacity-70"
              type="submit"
            >
              {busy ? <Loader label="Signing in…" /> : 'Login'}
            </button>

            <div className="flex items-center justify-between text-sm text-slate-400">
              <Link className="hover:text-slate-200" to="/auth/role">
                ← Back
              </Link>
              <Link
                className="text-neon-300 hover:underline"
                to={`/auth/register?role=${encodeURIComponent(selectedRole)}`}
              >
                Create account
              </Link>
            </div>
          </form>
        </Card>
      </div>
    </div>
  )
}

