import { useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { KeyRound, Mail, Phone, UserRound } from 'lucide-react'
import ApiHealthBanner from '../../components/ApiHealthBanner'
import Card from '../../components/Card'
import Loader from '../../components/Loader'
import { normalizeRole, ROLE_LABELS, ROLES } from '../../utils/constants'
import { useAuth } from '../../context/useAuth'
import { useApiHealth } from '../../hooks/useApiHealth'

function useQuery() {
  const { search } = useLocation()
  return useMemo(() => new URLSearchParams(search), [search])
}

export default function Register() {
  const q = useQuery()
  const nav = useNavigate()
  const { register } = useAuth()

  const selectedRole = normalizeRole(q.get('role')) || ROLES.patient
  const roleLabel = ROLE_LABELS[selectedRole] || 'User'

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const apiHealth = useApiHealth()

  async function onSubmit(e) {
    e.preventDefault()
    if (!name.trim()) return toast.error('Name is required')
    if (!email.trim()) return toast.error('Email is required')
    if (!phone.trim()) return toast.error('Phone is required')
    if (!password || password.length < 6) return toast.error('Password must be at least 6 characters')

    try {
      setBusy(true)
      await register({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        password,
        role: selectedRole,
      })
      nav(`/auth/login?role=${encodeURIComponent(selectedRole)}`, { replace: true })
    } catch (err) {
      toast.error(err?.normalizedMessage || err?.message || 'Registration failed')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="min-h-screen bg-healthcare-auth">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-grid-glow" />
      <div className="mx-auto flex min-h-screen max-w-xl items-center px-4 py-10">
        <Card
          title={`${roleLabel} Register`}
          icon={UserRound}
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
              <span className="text-xs text-slate-600">Name</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                className="w-full rounded-xl border border-sky-200 bg-white px-3 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-sky-400"
              />
            </label>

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
              <span className="text-xs text-slate-600">Phone</span>
              <div className="flex items-center gap-2 rounded-xl border border-sky-200 bg-white px-3 py-2.5 focus-within:border-sky-400">
                <Phone size={16} className="text-sky-600" />
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 555 000 1234"
                  className="w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400"
                />
              </div>
            </label>

            <label className="grid gap-2">
              <span className="text-xs text-slate-600">Password</span>
              <div className="flex items-center gap-2 rounded-xl border border-sky-200 bg-white px-3 py-2.5 focus-within:border-sky-400">
                <KeyRound size={16} className="text-sky-600" />
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  type="password"
                  className="w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400"
                />
              </div>
            </label>

            <label className="grid gap-2">
              <span className="text-xs text-slate-600">Role</span>
              <input
                value={selectedRole}
                disabled
                className="w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-100 px-3 py-2.5 text-sm text-slate-600"
              />
            </label>

            <button
              disabled={busy}
              className="mt-2 inline-flex items-center justify-center rounded-2xl border border-sky-300 bg-sky-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-70"
              type="submit"
            >
              {busy ? <Loader label="Creating account…" /> : 'Register'}
            </button>

            <div className="flex items-center justify-between text-sm text-slate-600">
              <Link className="hover:text-slate-900" to="/auth/role">
                ← Back
              </Link>
              <Link
                className="text-sky-700 hover:underline"
                to={`/auth/login?role=${encodeURIComponent(selectedRole)}`}
              >
                I already have an account
              </Link>
            </div>
          </form>
        </Card>
      </div>
    </div>
  )
}

