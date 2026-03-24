import { useEffect, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { CalendarPlus } from 'lucide-react'
import Card from '../../components/Card'
import Loader from '../../components/Loader'
import * as userService from '../../services/userService'
import * as appointmentService from '../../services/appointmentService'

function asArray(maybe) {
  if (Array.isArray(maybe)) return maybe
  if (Array.isArray(maybe?.data)) return maybe.data
  if (Array.isArray(maybe?.users)) return maybe.users
  return []
}

export default function BookAppointment() {
  const [doctors, setDoctors] = useState([])
  const [doctorId, setDoctorId] = useState('')
  const [date, setDate] = useState('')
  const [loadingDoctors, setLoadingDoctors] = useState(true)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    let alive = true
    ;(async () => {
      try {
        setLoadingDoctors(true)
        const res = await userService.getDoctors()
        const list = asArray(res)
        if (alive) setDoctors(list)
      } catch (err) {
        toast.error(err?.normalizedMessage || 'Failed to load doctors')
      } finally {
        if (alive) setLoadingDoctors(false)
      }
    })()
    return () => {
      alive = false
    }
  }, [])

  const doctorOptions = useMemo(
    () =>
      doctors.map((d) => ({
        id: d?._id || d?.id || d?.userId || d?.doctorId,
        label: d?.name || d?.fullName || d?.email || 'Doctor',
      })),
    [doctors],
  )

  async function onSubmit(e) {
    e.preventDefault()
    if (!doctorId) return toast.error('Please select a doctor')
    if (!date) return toast.error('Please select a date')

    try {
      setBusy(true)
      await appointmentService.bookAppointment({ doctorId, date })
      toast.success('Appointment booked')
      setDoctorId('')
      setDate('')
    } catch (err) {
      toast.error(err?.normalizedMessage || 'Booking failed')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="grid gap-4">
      <Card title="Book Appointment" icon={CalendarPlus}>
        {loadingDoctors ? (
          <Loader label="Loading doctors…" />
        ) : (
          <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-2">
              <span className="text-xs text-slate-400">Select Doctor</span>
              <select
                value={doctorId}
                onChange={(e) => setDoctorId(e.target.value)}
                className="w-full rounded-xl border border-neon-500/20 bg-black/30 px-3 py-2.5 text-sm text-slate-100 focus:border-neon-400/45 focus:shadow-neon-soft"
              >
                <option value="">Choose…</option>
                {doctorOptions.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.label}
                  </option>
                ))}
              </select>
              {doctorOptions.length === 0 ? (
                <div className="text-xs text-slate-400">No doctors available yet.</div>
              ) : null}
            </label>

            <label className="grid gap-2">
              <span className="text-xs text-slate-400">Select Date</span>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-xl border border-neon-500/20 bg-black/30 px-3 py-2.5 text-sm text-slate-100 focus:border-neon-400/45 focus:shadow-neon-soft"
              />
            </label>

            <div className="md:col-span-2">
              <button
                disabled={busy}
                className="inline-flex w-full items-center justify-center rounded-2xl border border-neon-500/35 bg-ink-900/60 px-5 py-3 text-sm font-medium text-slate-100 shadow-neon-soft transition hover:border-neon-400/55 hover:shadow-neon disabled:cursor-not-allowed disabled:opacity-70"
              >
                {busy ? <Loader label="Booking…" /> : 'Book Appointment'}
              </button>
            </div>
          </form>
        )}
      </Card>
    </div>
  )
}

