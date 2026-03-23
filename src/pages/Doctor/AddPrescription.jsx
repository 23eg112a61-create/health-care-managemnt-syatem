import { useState } from 'react'
import toast from 'react-hot-toast'
import { FileText } from 'lucide-react'
import Card from '../../components/Card'
import Loader from '../../components/Loader'
import * as prescriptionService from '../../services/prescriptionService'

export default function AddPrescription() {
  const [patientId, setPatientId] = useState('')
  const [appointmentId, setAppointmentId] = useState('')
  const [medicines, setMedicines] = useState('')
  const [notes, setNotes] = useState('')
  const [busy, setBusy] = useState(false)

  async function onSubmit(e) {
    e.preventDefault()
    if (!patientId.trim()) return toast.error('Patient ID is required')
    if (!medicines.trim()) return toast.error('Medicines are required')

    try {
      setBusy(true)
      await prescriptionService.addPrescription({
        patientId: patientId.trim(),
        appointmentId: appointmentId.trim() || undefined,
        medicines: medicines
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        notes: notes.trim() || undefined,
      })
      toast.success('Prescription added')
      setPatientId('')
      setAppointmentId('')
      setMedicines('')
      setNotes('')
    } catch (err) {
      toast.error(err?.normalizedMessage || 'Add failed')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="grid gap-4">
      <Card title="Add Prescription" icon={FileText}>
        <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-2">
          <label className="grid gap-2">
            <span className="text-xs text-slate-400">Patient ID</span>
            <input
              value={patientId}
              onChange={(e) => setPatientId(e.target.value)}
              placeholder="e.g. 65f..."
              className="w-full rounded-xl border border-neon-500/20 bg-black/30 px-3 py-2.5 text-sm text-slate-100 focus:border-neon-400/45 focus:shadow-neon-soft"
            />
          </label>
          <label className="grid gap-2">
            <span className="text-xs text-slate-400">Appointment ID (optional)</span>
            <input
              value={appointmentId}
              onChange={(e) => setAppointmentId(e.target.value)}
              placeholder="e.g. 65f..."
              className="w-full rounded-xl border border-neon-500/20 bg-black/30 px-3 py-2.5 text-sm text-slate-100 focus:border-neon-400/45 focus:shadow-neon-soft"
            />
          </label>
          <label className="grid gap-2 md:col-span-2">
            <span className="text-xs text-slate-400">Medicines (comma-separated)</span>
            <input
              value={medicines}
              onChange={(e) => setMedicines(e.target.value)}
              placeholder="Paracetamol 500mg, Vitamin D, ..."
              className="w-full rounded-xl border border-neon-500/20 bg-black/30 px-3 py-2.5 text-sm text-slate-100 focus:border-neon-400/45 focus:shadow-neon-soft"
            />
          </label>
          <label className="grid gap-2 md:col-span-2">
            <span className="text-xs text-slate-400">Notes</span>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
              placeholder="Diagnosis / instructions"
              className="w-full resize-y rounded-xl border border-neon-500/20 bg-black/30 px-3 py-2.5 text-sm text-slate-100 focus:border-neon-400/45 focus:shadow-neon-soft"
            />
          </label>
          <div className="md:col-span-2">
            <button
              disabled={busy}
              className="inline-flex w-full items-center justify-center rounded-2xl border border-neon-500/35 bg-ink-900/60 px-5 py-3 text-sm font-medium text-slate-100 shadow-neon-soft transition hover:border-neon-400/55 hover:shadow-neon disabled:cursor-not-allowed disabled:opacity-70"
            >
              {busy ? <Loader label="Saving…" /> : 'Add Prescription'}
            </button>
          </div>
        </form>
        <div className="mt-4 text-xs text-slate-400">
          Tip: if your backend expects different field names, adjust payload in{' '}
          <span className="text-slate-200">`src/pages/Doctor/AddPrescription.jsx`</span>.
        </div>
      </Card>
    </div>
  )
}

