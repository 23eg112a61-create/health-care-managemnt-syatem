import clsx from 'clsx'

export default function Card({ title, icon: Icon, actions, children, className }) {
  return (
    <div
      className={clsx(
        'app-card relative overflow-hidden rounded-2xl border border-sky-200/90 bg-white/94 p-5 shadow-[0_2px_8px_rgba(2,6,23,.08),0_16px_34px_rgba(14,116,144,.15)] backdrop-blur',
        'transition hover:-translate-y-0.5 hover:border-cyan-300 hover:shadow-[0_2px_10px_rgba(2,6,23,.1),0_20px_40px_rgba(6,182,212,.22)]',
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-500" />
      {(title || actions) && (
        <div className="mb-4 flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            {Icon ? (
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-cyan-200 bg-cyan-50 text-cyan-700 shadow-sm">
                <Icon size={18} />
              </span>
            ) : null}
            {title ? (
              <div className="min-w-0">
                <div className="truncate text-base font-semibold text-slate-800">{title}</div>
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

