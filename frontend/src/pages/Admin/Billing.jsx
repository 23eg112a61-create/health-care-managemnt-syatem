import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { ReceiptText } from 'lucide-react'
import Card from '../../components/Card'
import Loader from '../../components/Loader'
import * as billingService from '../../services/billingService'

export default function Billing() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [status, setStatus] = useState('')

  async function load() {
    try {
      setLoading(true)
      const res = await billingService.getInvoices({ paymentStatus: status || undefined })
      setItems(Array.isArray(res?.data) ? res.data : [])
    } catch (err) {
      toast.error(err?.normalizedMessage || 'Failed to load invoices')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [status])

  return (
    <div className="grid gap-4">
      <Card title="Billing / Invoices" icon={ReceiptText}>
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="rounded-xl border border-neon-500/20 bg-black/30 px-3 py-2 text-sm text-slate-100"
          >
            <option value="">All statuses</option>
            <option value="PAID">Paid</option>
            <option value="UNPAID">Unpaid</option>
            <option value="PARTIAL">Partial</option>
          </select>
          <button
            onClick={load}
            className="rounded-xl border border-neon-500/30 bg-ink-900/60 px-3 py-2 text-sm text-slate-100"
          >
            Refresh
          </button>
        </div>
      </Card>

      <Card>
        {loading ? (
          <Loader label="Loading invoices..." />
        ) : items.length === 0 ? (
          <div className="text-sm text-slate-400">No invoices found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-slate-400">
                  <th className="py-2">Invoice</th>
                  <th className="py-2">Patient</th>
                  <th className="py-2">Total</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item._id} className="border-t border-white/5 text-slate-200">
                    <td className="py-2">{item.invoiceNo}</td>
                    <td className="py-2">{item?.patient?.name || 'N/A'}</td>
                    <td className="py-2">Rs. {item.total}</td>
                    <td className="py-2">{item.paymentStatus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  )
}
