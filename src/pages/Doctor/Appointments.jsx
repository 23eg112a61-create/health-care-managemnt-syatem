import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { ClipboardList } from 'lucide-react'
import Card from '../../components/Card'
import Loader from '../../components/Loader'
import * as appointmentService from '../../services/appointmentService'
import { formatDate, formatYmd } from '../../utils/formatDate'

function asArray(maybe) {
  if (Array.isArray(maybe)) return maybe
  if (Array.isArray(maybe?.data)) return maybe.data
  if (Array.isArray(maybe?.appointments)) return maybe.appointments
  return []
}

export default function Appointments() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('today') // today | all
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

  const todayKey = formatYmd(new Date())
  const rows = useMemo(() => {
    if (filter === 'all') return items
    return items.filter((a) => formatYmd(a?.date || a?.appointmentDate || a?.createdAt) === todayKey)
  }, [items, filter, todayKey])

  async function onUpdateStatus(id, nextStatus) {
    try {
      setBusyId(id)
      await appointmentService.updateAppointment(id, { status: nextStatus })
      toast.success('Status updated')
      await refresh()
    } catch (err) {
      toast.error(err?.normalizedMessage || 'Update failed')
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="grid gap-4">
      <Card
        title="Appointments"
        icon={ClipboardList}
        actions={
          <div className="flex items-center gap-2">
            <button
              onClick={() => setFilter('today')}
              className={`rounded-xl border px-3 py-2 text-xs transition ${
                filter === 'today'
                  ? 'border-neon-500/35 bg-ink-900/60 text-slate-100 shadow-neon-soft'
                  : 'border-neon-500/15 bg-black/30 text-slate-300 hover:border-neon-400/35'
              }`}
            >
              Today
            </button>
            <button
              onClick={() => setFilter('all')}
              className={`rounded-xl border px-3 py-2 text-xs transition ${
                filter === 'all'
                  ? 'border-neon-500/35 bg-ink-900/60 text-slate-100 shadow-neon-soft'
                  : 'border-neon-500/15 bg-black/30 text-slate-300 hover:border-neon-400/35'
              }`}
            >
              All
            </button>
            <button onClick={refresh} className="text-xs text-neon-300 hover:underline">
              Refresh
            </button>
          </div>
        }
      >
        {loading ? (
          <Loader label="Loading appointments…" />
        ) : rows.length === 0 ? (
          <div className="rounded-xl border border-white/5 bg-black/25 p-5 text-sm text-slate-300">
            No appointments to show.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="text-xs text-slate-400">
                <tr className="border-b border-white/5">
                  <th className="py-3 pr-4">Patient</th>
                  <th className="py-3 pr-4">Date</th>
                  <th className="py-3 pr-4">Status</th>
                  <th className="py-3 pr-4">Update</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((a) => {
                  const id = a?._id || a?.id
                  const patient = a?.patient?.name || a?.patientName || a?.patient?.email || a?.patientId || '—'
                  const date = a?.date || a?.appointmentDate || a?.createdAt
                  const status = a?.status || a?.appointmentStatus || 'Scheduled'
                  return (
                    <tr key={id} className="border-b border-white/5 text-slate-200">
                      <td className="py-3 pr-4">{patient}</td>
                      <td className="py-3 pr-4 text-slate-300">{formatDate(date)}</td>
                      <td className="py-3 pr-4">
                        <span className="rounded-full border border-neon-500/20 bg-black/30 px-2 py-1 text-xs text-slate-200">
                          {status}
                        </span>
                      </td>
                      <td className="py-3 pr-4">
                        <select
                          disabled={busyId === id}
                          defaultValue=""
                          onChange={(e) => {
                            const v = e.target.value
                            if (!v) return
                            onUpdateStatus(id, v)
                          }}
                          className="rounded-xl border border-neon-500/20 bg-black/30 px-3 py-2 text-xs text-slate-100 focus:border-neon-400/45 focus:shadow-neon-soft disabled:opacity-60"
                        >
                          <option value="">Choose…</option>
                          <option value="Scheduled">Scheduled</option>
                          <option value="Completed">Completed</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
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

