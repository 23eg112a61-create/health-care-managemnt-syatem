import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { FileText } from 'lucide-react'
import Card from '../../components/Card'
import Loader from '../../components/Loader'
import * as prescriptionService from '../../services/prescriptionService'

export default function UpdatePrescription() {
  const { id } = useParams()
  const nav = useNavigate()

  const [medicines, setMedicines] = useState('')
  const [notes, setNotes] = useState('')
  const [busy, setBusy] = useState(false)

  async function onSubmit(e) {
    e.preventDefault()
    if (!id) return toast.error('Missing prescription id')
    if (!medicines.trim() && !notes.trim()) return toast.error('Provide medicines or notes to update')

    try {
      setBusy(true)
      await prescriptionService.updatePrescription(id, {
        medicines: medicines
          ? medicines
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean)
          : undefined,
        notes: notes.trim() || undefined,
      })
      toast.success('Prescription updated')
      nav('/doctor', { replace: true })
    } catch (err) {
      toast.error(err?.normalizedMessage || 'Update failed')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="grid gap-4">
      <Card title="Update Prescription" icon={FileText}>
        <div className="mb-4 text-sm text-slate-300">
          Editing prescription <span className="text-neon-300">{id}</span>
        </div>
        <form onSubmit={onSubmit} className="grid gap-4">
          <label className="grid gap-2">
            <span className="text-xs text-slate-400">Medicines (comma-separated)</span>
            <input
              value={medicines}
              onChange={(e) => setMedicines(e.target.value)}
              className="w-full rounded-xl border border-neon-500/20 bg-black/30 px-3 py-2.5 text-sm text-slate-100 focus:border-neon-400/45 focus:shadow-neon-soft"
            />
          </label>
          <label className="grid gap-2">
            <span className="text-xs text-slate-400">Notes</span>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
              className="w-full resize-y rounded-xl border border-neon-500/20 bg-black/30 px-3 py-2.5 text-sm text-slate-100 focus:border-neon-400/45 focus:shadow-neon-soft"
            />
          </label>
          <button
            disabled={busy}
            className="inline-flex items-center justify-center rounded-2xl border border-neon-500/35 bg-ink-900/60 px-5 py-3 text-sm font-medium text-slate-100 shadow-neon-soft transition hover:border-neon-400/55 hover:shadow-neon disabled:cursor-not-allowed disabled:opacity-70"
          >
            {busy ? <Loader label="Updating…" /> : 'Update'}
          </button>
        </form>
      </Card>
    </div>
  )
}

