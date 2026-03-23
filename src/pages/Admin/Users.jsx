import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { Trash2, Users as UsersIcon } from 'lucide-react'
import Card from '../../components/Card'
import Loader from '../../components/Loader'
import * as userService from '../../services/userService'
import { normalizeRole, ROLES } from '../../utils/constants'

function asArray(maybe) {
  if (Array.isArray(maybe)) return maybe
  if (Array.isArray(maybe?.data)) return maybe.data
  if (Array.isArray(maybe?.users)) return maybe.users
  return []
}

export default function Users() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all') // all | doctors | patients
  const [busyId, setBusyId] = useState(null)

  async function refresh() {
    try {
      setLoading(true)
      const res = await userService.getUsers()
      setItems(asArray(res))
    } catch (err) {
      toast.error(err?.normalizedMessage || 'Failed to load users')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refresh()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const rows = useMemo(() => {
    if (filter === 'all') return items
    const want = filter === 'doctors' ? ROLES.doctor : ROLES.patient
    return items.filter((u) => normalizeRole(u?.role) === want)
  }, [items, filter])

  async function onDelete(id) {
    if (!id) return
    try {
      setBusyId(id)
      await userService.deleteUser(id)
      toast.success('User deleted')
      await refresh()
    } catch (err) {
      toast.error(
        err?.normalizedMessage ||
          'Delete failed. If your backend uses a different endpoint, update `src/services/userService.js`.',
      )
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="grid gap-4">
      <Card
        title="All Users"
        icon={UsersIcon}
        actions={
          <div className="flex items-center gap-2">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-xl border border-neon-500/20 bg-black/30 px-3 py-2 text-xs text-slate-100 focus:border-neon-400/45 focus:shadow-neon-soft"
            >
              <option value="all">All</option>
              <option value="doctors">Doctors</option>
              <option value="patients">Patients</option>
            </select>
            <button onClick={refresh} className="text-xs text-neon-300 hover:underline">
              Refresh
            </button>
          </div>
        }
      >
        {loading ? (
          <Loader label="Loading users…" />
        ) : rows.length === 0 ? (
          <div className="rounded-xl border border-white/5 bg-black/25 p-5 text-sm text-slate-300">
            No users found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="text-xs text-slate-400">
                <tr className="border-b border-white/5">
                  <th className="py-3 pr-4">Name</th>
                  <th className="py-3 pr-4">Email</th>
                  <th className="py-3 pr-4">Role</th>
                  <th className="py-3 pr-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((u) => {
                  const id = u?._id || u?.id
                  const role = normalizeRole(u?.role) || u?.role || '—'
                  return (
                    <tr key={id} className="border-b border-white/5 text-slate-200">
                      <td className="py-3 pr-4">{u?.name || '—'}</td>
                      <td className="py-3 pr-4 text-slate-300">{u?.email || '—'}</td>
                      <td className="py-3 pr-4">
                        <span className="rounded-full border border-neon-500/20 bg-black/30 px-2 py-1 text-xs text-slate-200">
                          {role}
                        </span>
                      </td>
                      <td className="py-3 pr-4">
                        <button
                          disabled={busyId === id}
                          onClick={() => onDelete(id)}
                          className="inline-flex items-center gap-2 rounded-xl border border-neon-500/25 bg-black/30 px-3 py-2 text-xs text-slate-100 transition hover:border-neon-400/45 hover:shadow-neon-soft disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          <Trash2 size={14} className="text-neon-300" />
                          {busyId === id ? 'Deleting…' : 'Delete'}
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  )
}

