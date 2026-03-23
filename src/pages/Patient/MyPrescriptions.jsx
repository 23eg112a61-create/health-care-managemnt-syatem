import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { FileText } from 'lucide-react'
import Card from '../../components/Card'
import Loader from '../../components/Loader'
import * as prescriptionService from '../../services/prescriptionService'
import { formatDate } from '../../utils/formatDate'

function asArray(maybe) {
  if (Array.isArray(maybe)) return maybe
  if (Array.isArray(maybe?.data)) return maybe.data
  if (Array.isArray(maybe?.prescriptions)) return maybe.prescriptions
  return []
}

export default function MyPrescriptions() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  async function refresh() {
    try {
      setLoading(true)
      const res = await prescriptionService.getAllPrescriptions()
      setItems(asArray(res))
    } catch (err) {
      toast.error(err?.normalizedMessage || 'Failed to load prescriptions')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refresh()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="grid gap-4">
      <Card
        title="My Prescriptions"
        icon={FileText}
        actions={
          <button onClick={refresh} className="text-sm text-neon-300 hover:underline">
            Refresh
          </button>
        }
      >
        {loading ? (
          <Loader label="Loading prescriptions…" />
        ) : items.length === 0 ? (
          <div className="rounded-xl border border-white/5 bg-black/25 p-5 text-sm text-slate-300">
            No prescriptions yet.
          </div>
        ) : (
          <div className="grid gap-3">
            {items.map((p) => {
              const id = p?._id || p?.id
              const doctor = p?.doctor?.name || p?.doctorName || p?.doctorId || '—'
              const created = p?.createdAt || p?.date
              const notes = p?.notes || p?.description || p?.diagnosis || ''
              const meds =
                p?.medicines ||
                p?.medications ||
                p?.items ||
                (Array.isArray(p?.drugs) ? p.drugs.join(', ') : '')
              return (
                <div
                  key={id}
                  className="rounded-2xl border border-neon-500/15 bg-black/25 p-4 transition hover:border-neon-400/35 hover:shadow-neon-soft"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-sm font-semibold text-slate-100">Prescription</div>
                    <div className="text-xs text-slate-400">{formatDate(created)}</div>
                  </div>
                  <div className="mt-2 text-xs text-slate-400">
                    Doctor: <span className="text-slate-200">{doctor}</span>
                  </div>
                  {meds ? (
                    <div className="mt-2 text-sm text-slate-200">
                      <span className="text-slate-400">Meds: </span>
                      {Array.isArray(meds) ? meds.join(', ') : String(meds)}
                    </div>
                  ) : null}
                  {notes ? <div className="mt-2 text-sm text-slate-300">{String(notes)}</div> : null}
                </div>
              )
            })}
          </div>
        )}
      </Card>
    </div>
  )
}

