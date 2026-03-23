import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { ClipboardList, XCircle } from 'lucide-react'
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

export default function MyAppointments() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState(null)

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

  const rows = useMemo(() => items, [items])

  async function onCancel(id) {
    try {
      setBusyId(id)
      await appointmentService.cancelAppointment(id)
      toast.success('Appointment cancelled')
      await refresh()
    } catch (err) {
      toast.error(err?.normalizedMessage || 'Cancel failed')
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="grid gap-4">
      <Card title="My Appointments" icon={ClipboardList} actions={<button onClick={refresh} className="text-sm text-neon-300 hover:underline">Refresh</button>}>
        {loading ? (
          <Loader label="Loading appointments…" />
        ) : rows.length === 0 ? (
          <div className="rounded-xl border border-white/5 bg-black/25 p-5 text-sm text-slate-300">
            No appointments yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="text-xs text-slate-400">
                <tr className="border-b border-white/5">
                  <th className="py-3 pr-4">Doctor</th>
                  <th className="py-3 pr-4">Date</th>
                  <th className="py-3 pr-4">Status</th>
                  <th className="py-3 pr-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((a) => {
                  const id = a?._id || a?.id
                  const status = a?.status || a?.appointmentStatus || 'Scheduled'
                  const doctor = a?.doctor?.name || a?.doctorName || a?.doctor?.email || a?.doctorId || '—'
                  const date = a?.date || a?.appointmentDate || a?.createdAt
                  const cancellable = String(status).toLowerCase() === 'scheduled'
                  return (
                    <tr key={id} className="border-b border-white/5 text-slate-200">
                      <td className="py-3 pr-4">{doctor}</td>
                      <td className="py-3 pr-4 text-slate-300">{formatDate(date)}</td>
                      <td className="py-3 pr-4">
                        <span className="rounded-full border border-neon-500/20 bg-black/30 px-2 py-1 text-xs text-slate-200">
                          {status}
                        </span>
                      </td>
                      <td className="py-3 pr-4">
                        <button
                          disabled={!cancellable || busyId === id}
                          onClick={() => onCancel(id)}
                          className="inline-flex items-center gap-2 rounded-xl border border-neon-500/25 bg-black/30 px-3 py-2 text-xs text-slate-100 transition hover:border-neon-400/45 hover:shadow-neon-soft disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <XCircle size={14} className="text-neon-300" />
                          {busyId === id ? 'Cancelling…' : 'Cancel'}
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

