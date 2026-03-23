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
    <div className="min-h-screen bg-black">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-grid-glow" />
      <div className="mx-auto flex min-h-screen max-w-xl items-center px-4 py-10">
        <Card
          title={`${roleLabel} Register`}
          icon={UserRound}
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
              <span className="text-xs text-slate-400">Name</span>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                className="w-full rounded-xl border border-neon-500/20 bg-black/30 px-3 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-neon-400/45 focus:shadow-neon-soft"
              />
            </label>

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
              <span className="text-xs text-slate-400">Phone</span>
              <div className="flex items-center gap-2 rounded-xl border border-neon-500/20 bg-black/30 px-3 py-2.5 focus-within:border-neon-400/45 focus-within:shadow-neon-soft">
                <Phone size={16} className="text-neon-300" />
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 555 000 1234"
                  className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500"
                />
              </div>
            </label>

            <label className="grid gap-2">
              <span className="text-xs text-slate-400">Password</span>
              <div className="flex items-center gap-2 rounded-xl border border-neon-500/20 bg-black/30 px-3 py-2.5 focus-within:border-neon-400/45 focus-within:shadow-neon-soft">
                <KeyRound size={16} className="text-neon-300" />
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  type="password"
                  className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500"
                />
              </div>
            </label>

            <label className="grid gap-2">
              <span className="text-xs text-slate-400">Role</span>
              <input
                value={selectedRole}
                disabled
                className="w-full cursor-not-allowed rounded-xl border border-neon-500/15 bg-black/20 px-3 py-2.5 text-sm text-slate-300"
              />
            </label>

            <button
              disabled={busy}
              className="mt-2 inline-flex items-center justify-center rounded-2xl border border-neon-500/35 bg-ink-900/60 px-5 py-3 text-sm font-medium text-slate-100 shadow-neon-soft transition hover:border-neon-400/55 hover:shadow-neon disabled:cursor-not-allowed disabled:opacity-70"
              type="submit"
            >
              {busy ? <Loader label="Creating account…" /> : 'Register'}
            </button>

            <div className="flex items-center justify-between text-sm text-slate-400">
              <Link className="hover:text-slate-200" to="/auth/role">
                ← Back
              </Link>
              <Link
                className="text-neon-300 hover:underline"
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

