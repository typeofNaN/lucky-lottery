import { Check } from 'lucide-react'

export function Toast({ message }: { message: string }) {
  if (!message) return null
  return (
    <div
      role="status"
      className="animate-fade-up fixed bottom-8 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2.5 whitespace-nowrap rounded-full border border-[var(--line-strong)] bg-ink-850/95 px-5 py-3 text-sm font-semibold text-parchment shadow-2xl backdrop-blur-xl"
    >
      <span className="grid h-5 w-5 place-items-center rounded-full bg-gold-400/20 text-gold-300">
        <Check size={12} strokeWidth={2.5} />
      </span>
      {message}
    </div>
  )
}
