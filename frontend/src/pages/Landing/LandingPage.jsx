import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

export default function LandingPage() {
  const nav = useNavigate()
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onMove = (e) => {
      const rect = el.getBoundingClientRect()
      const mx = ((e.clientX - rect.left) / rect.width) * 100
      const my = ((e.clientY - rect.top) / rect.height) * 100
      el.style.setProperty('--mx', `${mx}%`)
      el.style.setProperty('--my', `${my}%`)
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  return (
    <div ref={ref} className="min-h-screen bg-healthcare-portal">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-grid-glow" />
      <div className="mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center px-4 text-center">
        <div className="inline-flex animate-floaty flex-col items-center">
          <div className="mb-4 rounded-full border border-cyan-300/30 bg-cyan-950/35 px-4 py-2 text-xs text-cyan-100 shadow-neon-soft">
            NeonCare HMS – Smart Hospital Management System
          </div>
          <h1 className="text-balance bg-gradient-to-r from-cyan-100 via-fuchsia-200 to-emerald-100 bg-[length:200%_200%] bg-clip-text text-5xl font-semibold tracking-tight text-transparent md:text-6xl md:leading-[1.05]">
            NeonCare HMS
          </h1>
          <p className="mt-4 text-lg text-sky-100">Smart Healthcare, Simplified</p>
        </div>

        <div className="mt-10">
          <button
            onClick={() => nav('/auth/role')}
            className="group inline-flex items-center justify-center rounded-2xl border border-neon-500/35 bg-ink-900/55 px-6 py-3 text-base font-medium text-slate-100 shadow-neon-soft transition hover:border-neon-400/55 hover:shadow-neon"
          >
            <span className="mr-2">Next</span>
            <span className="transition-transform group-hover:translate-x-0.5">→</span>
          </button>
        </div>
      </div>
    </div>
  )
}

