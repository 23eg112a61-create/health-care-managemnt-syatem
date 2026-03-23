import { NavLink } from 'react-router-dom'
import clsx from 'clsx'
import {
  Activity,
  BriefcaseMedical,
  CalendarPlus,
  ClipboardList,
  FileText,
  Home,
  Stethoscope,
  Users,
  UserRound,
} from 'lucide-react'
import { ROLES } from '../utils/constants'
import { useAuth } from '../context/useAuth'

const linkBase =
  'flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition border border-transparent'

function SideLink({ to, icon: IconComp, children, end }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        clsx(
          linkBase,
          isActive
            ? 'border-neon-500/35 bg-ink-900/60 text-slate-100 shadow-neon-soft'
            : 'text-slate-300 hover:border-neon-500/25 hover:bg-white/5 hover:text-slate-100',
        )
      }
    >
      <IconComp size={16} className="text-neon-300" />
      <span className="truncate">{children}</span>
    </NavLink>
  )
}

export default function Sidebar() {
  const { role } = useAuth()

  const links =
    role === ROLES.patient
      ? [
          { to: '/patient', label: 'Dashboard', icon: Home, end: true },
          { to: '/patient/profile', label: 'Profile', icon: UserRound },
          { to: '/patient/book', label: 'Book Appointment', icon: CalendarPlus },
          { to: '/patient/appointments', label: 'My Appointments', icon: ClipboardList },
          { to: '/patient/prescriptions', label: 'Prescriptions', icon: FileText },
        ]
      : role === ROLES.doctor
        ? [
            { to: '/doctor', label: 'Dashboard', icon: Home, end: true },
            { to: '/doctor/profile', label: 'Profile', icon: UserRound },
            { to: '/doctor/appointments', label: 'Appointments', icon: ClipboardList },
            { to: '/doctor/patients', label: 'Patients List', icon: Users },
            { to: '/doctor/prescriptions/add', label: 'Add Prescription', icon: FileText },
          ]
        : [
            { to: '/admin', label: 'Dashboard', icon: Activity, end: true },
            { to: '/admin/users', label: 'All Users', icon: Users },
            { to: '/admin/doctors', label: 'Doctors', icon: Stethoscope },
            { to: '/admin/patients', label: 'Patients', icon: UserRound },
            { to: '/admin/appointments', label: 'Appointments', icon: ClipboardList },
            { to: '/admin/prescriptions', label: 'Prescriptions', icon: FileText },
            { to: '/admin/billing', label: 'Billing', icon: FileText },
          ]
  const receptionistLinks = [
    { to: '/receptionist', label: 'Dashboard', icon: BriefcaseMedical, end: true },
    { to: '/receptionist/appointments', label: 'Appointments', icon: ClipboardList },
    { to: '/receptionist/patients', label: 'Patients', icon: UserRound },
    { to: '/receptionist/billing', label: 'Billing', icon: FileText },
  ]

  const finalLinks = role === ROLES.receptionist ? receptionistLinks : links

  return (
    <aside className="w-full border-b border-white/5 bg-black/35 backdrop-blur md:h-[calc(100vh-4rem)] md:w-72 md:border-b-0 md:border-r">
      <div className="p-4">
        <div className="mb-3 flex items-center gap-2">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-neon-500/30 bg-ink-900/60 text-neon-300 shadow-neon-soft">
            <Activity size={18} />
          </span>
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold text-slate-100">NeonCare HMS</div>
            <div className="truncate text-xs text-slate-400">Role workspace</div>
          </div>
        </div>

        <nav className="grid grid-cols-2 gap-2 md:grid-cols-1">
          {finalLinks.map((l) => (
            <SideLink key={l.to} to={l.to} icon={l.icon} end={l.end}>
              {l.label}
            </SideLink>
          ))}
        </nav>
      </div>
    </aside>
  )
}

