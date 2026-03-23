import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { BellRing, CalendarCheck2, ReceiptText, Users } from 'lucide-react'
import Card from '../../components/Card'
import Loader from '../../components/Loader'
import * as analyticsService from '../../services/analyticsService'
import * as notificationService from '../../services/notificationService'

export default function ReceptionistDashboard() {
  const [analytics, setAnalytics] = useState(null)
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let alive = true
    ;(async () => {
      try {
        setLoading(true)
        const [a, n] = await Promise.all([
          analyticsService.getDashboardAnalytics(),
          notificationService.getMyNotifications(),
        ])
        if (!alive) return
        setAnalytics(a?.data || null)
        setNotifications(Array.isArray(n?.data) ? n.data.slice(0, 5) : [])
      } catch (err) {
        toast.error(err?.normalizedMessage || 'Failed to load receptionist dashboard')
      } finally {
        if (alive) setLoading(false)
      }
    })()
    return () => {
      alive = false
    }
  }, [])

  return (
    <div className="grid gap-4">
      <Card title="Receptionist Dashboard" icon={CalendarCheck2}>
        <div className="text-sm text-slate-300">Manage walk-ins, appointments, and billing at front desk.</div>
      </Card>

      {loading ? (
        <Card>
          <Loader label="Loading dashboard..." />
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-3">
          <Card title="Patients" icon={Users}>
            <div className="text-3xl font-semibold text-slate-100">{analytics?.patients ?? 0}</div>
          </Card>
          <Card title="Appointments" icon={CalendarCheck2}>
            <div className="text-3xl font-semibold text-slate-100">{analytics?.appointments ?? 0}</div>
          </Card>
          <Card title="Revenue" icon={ReceiptText}>
            <div className="text-3xl font-semibold text-slate-100">Rs. {analytics?.totalRevenue ?? 0}</div>
          </Card>
        </div>
      )}

      <Card title="Latest Notifications" icon={BellRing}>
        {notifications.length === 0 ? (
          <div className="text-sm text-slate-400">No notifications yet.</div>
        ) : (
          <div className="grid gap-2">
            {notifications.map((n) => (
              <div key={n._id} className="rounded-xl border border-white/10 p-3 text-sm">
                <div className="font-medium text-slate-100">{n.title}</div>
                <div className="text-slate-300">{n.message}</div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}
