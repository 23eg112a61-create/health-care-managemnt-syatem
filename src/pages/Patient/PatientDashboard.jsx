import { CalendarPlus, ClipboardList, FileText, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import Card from '../../components/Card'
import { useAuth } from '../../context/useAuth'

export default function PatientDashboard() {
  const { user } = useAuth()

  const tiles = [
    { to: '/patient/profile', title: 'View Profile', icon: UserRound, desc: 'Your personal details.' },
    { to: '/patient/book', title: 'Book Appointment', icon: CalendarPlus, desc: 'Choose a doctor and date.' },
    { to: '/patient/appointments', title: 'My Appointments', icon: ClipboardList, desc: 'Track and cancel visits.' },
    { to: '/patient/prescriptions', title: 'Prescriptions', icon: FileText, desc: 'Your treatment records.' },
  ]

  return (
    <div className="grid gap-4">
      <Card title="Patient Dashboard" icon={UserRound}>
        <div className="text-sm text-slate-300">
          Welcome{user?.name ? `, ${user.name}` : ''}. Manage your care in a secure neon workspace.
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        {tiles.map((t) => (
          <Link key={t.to} to={t.to} className="block">
            <Card title={t.title} icon={t.icon} className="h-full">
              <p className="text-sm text-slate-300">{t.desc}</p>
              <div className="mt-4 text-xs text-neon-300">Open →</div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}

