export default function ApiHealthBanner({ status }) {
  if (status === 'ok') return null

  const isChecking = status === 'checking'
  return (
    <div
      className={`rounded-xl border px-3 py-2 text-xs ${
        isChecking
          ? 'border-yellow-500/30 bg-yellow-500/10 text-yellow-200'
          : 'border-red-500/30 bg-red-500/10 text-red-200'
      }`}
    >
      {isChecking
        ? 'Checking backend connection...'
        : 'Backend API is unreachable. Start backend on http://localhost:5000 and try again.'}
    </div>
  )
}
