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

function SideLink({ to, icon: IconComp, children, end, tone }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        clsx(
          linkBase,
          isActive
            ? tone.active
            : tone.idle,
        )
      }
    >
      <IconComp size={16} className={tone.icon} />
      <span className="truncate">{children}</span>
    </NavLink>
  )
}

export default function Sidebar() {
  const { role } = useAuth()
  const tone =
    role === ROLES.doctor
      ? {
          active: 'border-blue-300 bg-blue-100 text-blue-900 shadow-sm',
          idle: 'text-slate-700 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-900',
          icon: 'text-blue-700',
          badge: 'border-blue-200 bg-blue-50 text-blue-700',
          aside: 'border-blue-100 from-white/92 to-blue-50/70',
        }
      : role === ROLES.patient
        ? {
            active: 'border-emerald-300 bg-emerald-100 text-emerald-900 shadow-sm',
            idle: 'text-slate-700 hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-900',
            icon: 'text-emerald-700',
            badge: 'border-emerald-200 bg-emerald-50 text-emerald-700',
            aside: 'border-emerald-100 from-white/92 to-emerald-50/70',
          }
        : role === ROLES.receptionist
          ? {
              active: 'border-amber-300 bg-amber-100 text-amber-900 shadow-sm',
              idle: 'text-slate-700 hover:border-amber-200 hover:bg-amber-50 hover:text-amber-900',
              icon: 'text-amber-700',
              badge: 'border-amber-200 bg-amber-50 text-amber-700',
              aside: 'border-amber-100 from-white/92 to-amber-50/70',
            }
          : {
              active: 'border-violet-300 bg-violet-100 text-violet-900 shadow-sm',
              idle: 'text-slate-700 hover:border-violet-200 hover:bg-violet-50 hover:text-violet-900',
              icon: 'text-violet-700',
              badge: 'border-violet-200 bg-violet-50 text-violet-700',
              aside: 'border-violet-100 from-white/92 to-violet-50/70',
            }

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
    <aside
      className={`w-full border-b bg-gradient-to-b backdrop-blur md:h-[calc(100vh-4rem)] md:w-72 md:border-b-0 md:border-r ${tone.aside}`}
    >
      <div className="p-4">
        <div className="mb-3 flex items-center gap-2">
          <span className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl border shadow-sm ${tone.badge}`}>
            <Activity size={18} />
          </span>
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold text-slate-800">NeonCare HMS</div>
            <div className="truncate text-xs text-slate-500">Role workspace</div>
          </div>
        </div>

        <nav className="grid grid-cols-2 gap-2 md:grid-cols-1">
          {finalLinks.map((l) => (
            <SideLink key={l.to} to={l.to} icon={l.icon} end={l.end} tone={tone}>
              {l.label}
            </SideLink>
          ))}
        </nav>
      </div>
    </aside>
  )
}

