import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { BriefcaseMedical, Shield, Stethoscope, UserRound } from 'lucide-react'
import Card from '../../components/Card'
import { ROLES } from '../../utils/constants'
import rolePatientImg from '../../assets/images/role-patient.webp'
import roleDoctorImg from '../../assets/images/role-doctor.webp'
import roleAdminImg from '../../assets/images/role-admin.webp'
import roleReceptionistImg from '../../assets/images/role-receptionist.webp'

export default function RoleSelect() {
  const nav = useNavigate()

  const roles = useMemo(
    () => [
      {
        role: ROLES.patient,
        title: 'Patient Login',
        icon: UserRound,
        desc: 'Book appointments, manage prescriptions.',
        image: rolePatientImg,
      },
      {
        role: ROLES.doctor,
        title: 'Doctor Login',
        icon: Stethoscope,
        desc: 'Manage appointments and prescriptions.',
        image: roleDoctorImg,
      },
      {
        role: ROLES.admin,
        title: 'Admin Login',
        icon: Shield,
        desc: 'Users, stats, and system overview.',
        image: roleAdminImg,
      },
        {
          role: ROLES.receptionist,
          title: 'Receptionist Login',
          icon: BriefcaseMedical,
          desc: 'Manage appointments, invoices, and patient flow.',
          image: roleReceptionistImg,
        },
    ],
    [],
  )

  return (
    <div className="min-h-screen bg-healthcare-portal">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-grid-glow" />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-8 animate-fade-up text-center" style={{ animationDelay: '40ms' }}>
          <h2 className="text-3xl font-semibold text-cyan-100">Choose your portal</h2>
          <p className="mt-2 text-sky-100/90">Select a role to continue to login or register.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {roles.map((r, idx) => (
            <button
              key={r.role}
              onClick={() => nav(`/auth/login?role=${encodeURIComponent(r.role)}`)}
              className="group animate-fade-up text-left opacity-0"
              style={{ animationDelay: `${120 + idx * 100}ms` }}
            >
              <Card
                title={r.title}
                icon={r.icon}
                className="h-full cursor-pointer overflow-hidden border-white/35 bg-slate-950/60 [&_.text-slate-800]:text-white [&_.border-cyan-200]:border-white/30 [&_.bg-cyan-50]:bg-white/15 [&_.text-cyan-700]:text-cyan-200"
                actions={
                  <span className="rounded-full border border-white/35 bg-slate-900/55 px-3 py-1 text-xs text-slate-100">
                    Continue →
                  </span>
                }
              >
                <div
                  className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center opacity-55 transition duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${r.image})` }}
                />
                <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-slate-950/70 via-slate-950/78 to-slate-950/92 transition duration-500 group-hover:from-slate-950/58 group-hover:via-slate-950/72 group-hover:to-slate-950/88" />
                <p className="text-sm text-slate-100">{r.desc}</p>
                <div className="mt-4 flex items-center gap-3">
                  <span className="inline-flex items-center rounded-xl border border-white/30 bg-slate-900/55 px-3 py-2 text-xs text-slate-100">
                    Role: <span className="ml-1 text-cyan-200">{r.role}</span>
                  </span>
                  <span className="text-xs text-slate-200">Neon secured</span>
                </div>
              </Card>
            </button>
          ))}
        </div>

        <div className="mt-8 text-center text-sm text-sky-100/80">
          New here?{' '}
          <button
            className="text-cyan-200 underline-offset-4 hover:underline"
            onClick={() => nav('/auth/register?role=PATIENT')}
          >
            Create a patient account
          </button>
        </div>
      </div>
    </div>
  )
}

