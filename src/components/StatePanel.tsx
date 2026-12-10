import { AlertTriangle, Inbox, Loader2, RotateCw } from 'lucide-react'

/** 全站统一的加载 / 空 / 错误状态面板 */
export function StatePanel({
  status,
  text,
  onRetry,
}: {
  status: 'loading' | 'empty' | 'error'
  text: string
  onRetry?: () => void
}) {
  const icon =
    status === 'loading' ? (
      <Loader2 size={26} strokeWidth={1.5} className="animate-spin text-gold-300" />
    ) : status === 'error' ? (
      <AlertTriangle size={26} strokeWidth={1.5} className="text-crimson-400" />
    ) : (
      <Inbox size={26} strokeWidth={1.5} className="text-gold-500" />
    )

  return (
    <div className="surface flex flex-col items-center justify-center gap-4 px-6 py-16 text-center">
      <span className="grid h-16 w-16 place-items-center rounded-2xl border border-[var(--line)] bg-black/25">
        {icon}
      </span>
      <p className="text-sm text-muted">{text}</p>
      {status === 'error' && onRetry ? (
        <button onClick={onRetry} className="btn-ghost mt-1 px-4 py-2 text-sm">
          <RotateCw size={15} />
          重新加载
        </button>
      ) : null}
    </div>
  )
}
