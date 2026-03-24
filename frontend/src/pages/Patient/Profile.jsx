import { useState } from 'react'
import toast from 'react-hot-toast'
import { UserRound } from 'lucide-react'
import Card from '../../components/Card'
import { useAuth } from '../../context/useAuth'

export default function Profile() {
  const { user, setUser } = useAuth()
  const [name, setName] = useState(user?.name || '')
  const [email, setEmail] = useState(user?.email || '')
  const [phone, setPhone] = useState(user?.phone || '')

  function onSave(e) {
    e.preventDefault()
    setUser({ ...(user || {}), name: name.trim(), email: email.trim(), phone: phone.trim() })
    toast.success('Profile updated (local only)')
  }

  return (
    <div className="grid gap-4">
      <Card title="Profile" icon={UserRound}>
        <form onSubmit={onSave} className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2">
            <span className="text-xs text-slate-400">Name</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-neon-500/20 bg-black/30 px-3 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-neon-400/45 focus:shadow-neon-soft"
            />
          </label>
          <label className="grid gap-2">
            <span className="text-xs text-slate-400">Email</span>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              className="w-full rounded-xl border border-neon-500/20 bg-black/30 px-3 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-neon-400/45 focus:shadow-neon-soft"
            />
          </label>
          <label className="grid gap-2">
            <span className="text-xs text-slate-400">Phone</span>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-xl border border-neon-500/20 bg-black/30 px-3 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-neon-400/45 focus:shadow-neon-soft"
            />
          </label>
          <div className="flex items-end">
            <button className="w-full rounded-2xl border border-neon-500/35 bg-ink-900/60 px-5 py-3 text-sm font-medium text-slate-100 shadow-neon-soft transition hover:border-neon-400/55 hover:shadow-neon">
              Save changes
            </button>
          </div>
        </form>
      </Card>
    </div>
  )
}

