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

export default function AllPrescriptions() {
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
        title="All Prescriptions"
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
            No prescriptions found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="text-xs text-slate-400">
                <tr className="border-b border-white/5">
                  <th className="py-3 pr-4">Patient</th>
                  <th className="py-3 pr-4">Doctor</th>
                  <th className="py-3 pr-4">Created</th>
                  <th className="py-3 pr-4">Medicines</th>
                </tr>
              </thead>
              <tbody>
                {items.map((p) => {
                  const meds = p?.medicines || p?.medications || p?.items || p?.drugs
                  return (
                    <tr key={p?._id || p?.id} className="border-b border-white/5 text-slate-200">
                      <td className="py-3 pr-4">{p?.patient?.name || p?.patientName || p?.patientId || '—'}</td>
                      <td className="py-3 pr-4">{p?.doctor?.name || p?.doctorName || p?.doctorId || '—'}</td>
                      <td className="py-3 pr-4 text-slate-300">{formatDate(p?.createdAt || p?.date)}</td>
                      <td className="py-3 pr-4 text-slate-300">
                        {Array.isArray(meds) ? meds.join(', ') : meds ? String(meds) : '—'}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  )
}

