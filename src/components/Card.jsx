import clsx from 'clsx'

export default function Card({ title, icon: Icon, actions, children, className }) {
  return (
    <div
      className={clsx(
        'relative rounded-2xl border border-neon-500/30 bg-ink-900/50 p-5 shadow-[0_0_0_1px_rgba(168,85,247,.12),0_20px_60px_rgba(0,0,0,.55)] backdrop-blur',
        'transition hover:border-neon-400/45 hover:shadow-neon',
        className,
      )}
    >
      {(title || actions) && (
        <div className="mb-4 flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            {Icon ? (
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-neon-500/30 bg-black/30 text-neon-300 shadow-neon-soft">
                <Icon size={18} />
              </span>
            ) : null}
            {title ? (
              <div className="min-w-0">
                <div className="truncate text-base font-semibold text-slate-100">{title}</div>
              </div>
            ) : null}
          </div>
          {actions ? <div className="shrink-0">{actions}</div> : null}
        </div>
      )}
      {children}
    </div>
  )
}

