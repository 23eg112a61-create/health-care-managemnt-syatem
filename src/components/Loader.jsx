import clsx from 'clsx'

export default function Loader({ label = 'Loading…', className }) {
  return (
    <div className={clsx('flex items-center gap-3 text-slate-300', className)}>
      <span className="relative inline-flex h-5 w-5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon-500/35" />
        <span className="relative inline-flex h-5 w-5 rounded-full bg-neon-500/60 shadow-neon-soft" />
      </span>
      <span className="text-sm">{label}</span>
    </div>
  )
}

