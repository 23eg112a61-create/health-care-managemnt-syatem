import { ClipboardList, FileText, Users, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import Card from '../../components/Card'
import { useAuth } from '../../context/useAuth'

export default function DoctorDashboard() {
  const { user } = useAuth()

  const tiles = [
    { to: '/doctor/profile', title: 'View Profile', icon: UserRound, desc: 'Your account details.' },
    { to: '/doctor/appointments', title: 'Appointments', icon: ClipboardList, desc: 'Today and all appointments.' },
    { to: '/doctor/prescriptions/add', title: 'Add Prescription', icon: FileText, desc: 'Create a prescription record.' },
    { to: '/doctor/patients', title: 'Patients List', icon: Users, desc: 'See registered patients.' },
  ]

  return (
    <div className="grid gap-4">
      <Card title="Doctor Dashboard" icon={UserRound}>
        <div className="text-sm text-slate-300">
          Welcome{user?.name ? `, Dr. ${user.name}` : ''}. Review visits and manage prescriptions.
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

