import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { ClipboardList } from 'lucide-react'
import Card from '../../components/Card'
import Loader from '../../components/Loader'
import * as appointmentService from '../../services/appointmentService'
import { formatDate } from '../../utils/formatDate'

function asArray(maybe) {
  if (Array.isArray(maybe)) return maybe
  if (Array.isArray(maybe?.data)) return maybe.data
  if (Array.isArray(maybe?.appointments)) return maybe.appointments
  return []
}

export default function AllAppointments() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  async function refresh() {
    try {
      setLoading(true)
      const res = await appointmentService.getAllAppointments()
      setItems(asArray(res))
    } catch (err) {
      toast.error(err?.normalizedMessage || 'Failed to load appointments')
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
        title="All Appointments"
        icon={ClipboardList}
        actions={
          <button onClick={refresh} className="text-sm text-neon-300 hover:underline">
            Refresh
          </button>
        }
      >
        {loading ? (
          <Loader label="Loading appointments…" />
        ) : items.length === 0 ? (
          <div className="rounded-xl border border-white/5 bg-black/25 p-5 text-sm text-slate-300">
            No appointments found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="text-xs text-slate-400">
                <tr className="border-b border-white/5">
                  <th className="py-3 pr-4">Patient</th>
                  <th className="py-3 pr-4">Doctor</th>
                  <th className="py-3 pr-4">Date</th>
                  <th className="py-3 pr-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {items.map((a) => (
                  <tr key={a?._id || a?.id} className="border-b border-white/5 text-slate-200">
                    <td className="py-3 pr-4">{a?.patient?.name || a?.patientName || a?.patientId || '—'}</td>
                    <td className="py-3 pr-4">{a?.doctor?.name || a?.doctorName || a?.doctorId || '—'}</td>
                    <td className="py-3 pr-4 text-slate-300">
                      {formatDate(a?.date || a?.appointmentDate || a?.createdAt)}
                    </td>
                    <td className="py-3 pr-4">
                      <span className="rounded-full border border-neon-500/20 bg-black/30 px-2 py-1 text-xs text-slate-200">
                        {a?.status || a?.appointmentStatus || '—'}
                      </span>
                    </td>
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

