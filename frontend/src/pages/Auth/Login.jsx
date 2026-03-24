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
    <div className="min-h-screen bg-healthcare-auth">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-grid-glow" />
      <div className="mx-auto flex min-h-screen max-w-xl items-center px-4 py-10">
        <Card
          title={`${roleLabel} Login`}
          icon={Lock}
          className="w-full border-slate-200 bg-white/96"
          actions={
            <span className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs text-slate-600">
              Role: <span className="text-sky-700">{selectedRole}</span>
            </span>
          }
        >
          <form onSubmit={onSubmit} className="grid gap-4">
            <ApiHealthBanner status={apiHealth} />
            <label className="grid gap-2">
              <span className="text-xs text-slate-600">Email</span>
              <div className="flex items-center gap-2 rounded-xl border border-sky-200 bg-white px-3 py-2.5 focus-within:border-sky-400">
                <Mail size={16} className="text-sky-600" />
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@hospital.com"
                  type="email"
                  className="w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400"
                />
              </div>
            </label>

            <label className="grid gap-2">
              <span className="text-xs text-slate-600">Password</span>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                type="password"
                className="w-full rounded-xl border border-sky-200 bg-white px-3 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-sky-400"
              />
            </label>

            <button
              disabled={busy}
              className="mt-2 inline-flex items-center justify-center rounded-2xl border border-sky-300 bg-sky-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-70"
              type="submit"
            >
              {busy ? <Loader label="Signing in…" /> : 'Login'}
            </button>

            <div className="flex items-center justify-between text-sm text-slate-600">
              <Link className="hover:text-slate-900" to="/auth/role">
                ← Back
              </Link>
              <Link
                className="text-sky-700 hover:underline"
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

