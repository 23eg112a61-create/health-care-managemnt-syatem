import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Users } from 'lucide-react'
import Card from '../../components/Card'
import Loader from '../../components/Loader'
import * as userService from '../../services/userService'

function asArray(maybe) {
  if (Array.isArray(maybe)) return maybe
  if (Array.isArray(maybe?.data)) return maybe.data
  if (Array.isArray(maybe?.users)) return maybe.users
  return []
}

export default function PatientsList() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  async function refresh() {
    try {
      setLoading(true)
      const res = await userService.getPatients()
      setItems(asArray(res))
    } catch (err) {
      toast.error(err?.normalizedMessage || 'Failed to load patients')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refresh()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="grid gap-4">
      <Card
        title="Patients List"
        icon={Users}
        actions={
          <button onClick={refresh} className="text-sm text-neon-300 hover:underline">
            Refresh
          </button>
        }
      >
        {loading ? (
          <Loader label="Loading patients…" />
        ) : items.length === 0 ? (
          <div className="rounded-xl border border-white/5 bg-black/25 p-5 text-sm text-slate-300">
            No patients yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="text-xs text-slate-400">
                <tr className="border-b border-white/5">
                  <th className="py-3 pr-4">Name</th>
                  <th className="py-3 pr-4">Email</th>
                  <th className="py-3 pr-4">Phone</th>
                </tr>
              </thead>
              <tbody>
                {items.map((p) => (
                  <tr key={p?._id || p?.id} className="border-b border-white/5 text-slate-200">
                    <td className="py-3 pr-4">{p?.name || '—'}</td>
                    <td className="py-3 pr-4 text-slate-300">{p?.email || '—'}</td>
                    <td className="py-3 pr-4 text-slate-300">{p?.phone || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  )
}

