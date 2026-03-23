import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Activity, ClipboardList, FileText, Stethoscope, UserRound } from 'lucide-react'
import Card from '../../components/Card'
import Loader from '../../components/Loader'
import * as userService from '../../services/userService'
import * as appointmentService from '../../services/appointmentService'

function asArray(maybe) {
  if (Array.isArray(maybe)) return maybe
  if (Array.isArray(maybe?.data)) return maybe.data
  if (Array.isArray(maybe?.users)) return maybe.users
  if (Array.isArray(maybe?.appointments)) return maybe.appointments
  return []
}

export default function AdminDashboard() {
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({ patients: 0, doctors: 0, appointments: 0 })

  useEffect(() => {
    let alive = true
    ;(async () => {
      try {
        setLoading(true)
        const [patientsRes, doctorsRes, apptRes] = await Promise.all([
          userService.getPatients(),
          userService.getDoctors(),
          appointmentService.getAllAppointments(),
        ])
        const patients = asArray(patientsRes).length
        const doctors = asArray(doctorsRes).length
        const appointments = asArray(apptRes).length
        if (alive) setStats({ patients, doctors, appointments })
      } catch (err) {
        toast.error(err?.normalizedMessage || 'Failed to load stats')
      } finally {
        if (alive) setLoading(false)
      }
    })()
    return () => {
      alive = false
    }
  }, [])

  return (
    <div className="grid gap-4">
      <Card title="Admin Dashboard" icon={Activity}>
        <div className="text-sm text-slate-300">System overview and management tools.</div>
      </Card>

      {loading ? (
        <Card>
          <Loader label="Loading stats…" />
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-3">
          <Card title="Total Patients" icon={UserRound}>
            <div className="text-3xl font-semibold text-slate-100">{stats.patients}</div>
          </Card>
          <Card title="Total Doctors" icon={Stethoscope}>
            <div className="text-3xl font-semibold text-slate-100">{stats.doctors}</div>
          </Card>
          <Card title="Total Appointments" icon={ClipboardList}>
            <div className="text-3xl font-semibold text-slate-100">{stats.appointments}</div>
          </Card>
        </div>
      )}

      <Card title="Quick actions" icon={FileText}>
        <div className="text-sm text-slate-300">
          Use the sidebar to manage users, appointments, and prescriptions.
        </div>
      </Card>
    </div>
  )
}

