import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { BriefcaseMedical, Shield, Stethoscope, UserRound } from 'lucide-react'
import Card from '../../components/Card'
import { ROLES } from '../../utils/constants'

export default function RoleSelect() {
  const nav = useNavigate()

  const roles = useMemo(
    () => [
      {
        role: ROLES.patient,
        title: 'Patient Login',
        icon: UserRound,
        desc: 'Book appointments, manage prescriptions.',
      },
      {
        role: ROLES.doctor,
        title: 'Doctor Login',
        icon: Stethoscope,
        desc: 'Manage appointments and prescriptions.',
      },
      {
        role: ROLES.admin,
        title: 'Admin Login',
        icon: Shield,
        desc: 'Users, stats, and system overview.',
      },
        {
          role: ROLES.receptionist,
          title: 'Receptionist Login',
          icon: BriefcaseMedical,
          desc: 'Manage appointments, invoices, and patient flow.',
        },
    ],
    [],
  )

  return (
    <div className="min-h-screen bg-black">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-grid-glow" />
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-semibold text-slate-100">Choose your portal</h2>
          <p className="mt-2 text-slate-300">Select a role to continue to login or register.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {roles.map((r) => (
            <button
              key={r.role}
              onClick={() => nav(`/auth/login?role=${encodeURIComponent(r.role)}`)}
              className="text-left"
            >
              <Card
                title={r.title}
                icon={r.icon}
                className="h-full cursor-pointer"
                actions={
                  <span className="rounded-full border border-neon-500/25 bg-black/30 px-3 py-1 text-xs text-slate-300">
                    Continue →
                  </span>
                }
              >
                <p className="text-sm text-slate-300">{r.desc}</p>
                <div className="mt-4 flex items-center gap-3">
                  <span className="inline-flex items-center rounded-xl border border-neon-500/25 bg-black/30 px-3 py-2 text-xs text-slate-300">
                    Role: <span className="ml-1 text-neon-300">{r.role}</span>
                  </span>
                  <span className="text-xs text-slate-400">Neon secured</span>
                </div>
              </Card>
            </button>
          ))}
        </div>

        <div className="mt-8 text-center text-sm text-slate-400">
          New here?{' '}
          <button
            className="text-neon-300 underline-offset-4 hover:underline"
            onClick={() => nav('/auth/register?role=PATIENT')}
          >
            Create a patient account
          </button>
        </div>
      </div>
    </div>
  )
}

