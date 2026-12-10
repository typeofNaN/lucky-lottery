import { ShieldCheck } from 'lucide-react'

export function Notice({ className = '' }: { className?: string }) {
  return (
    <div className={`notice-bar ${className}`}>
      <ShieldCheck size={13} strokeWidth={1.8} className="text-gold-300" />
      理性购彩 · 仅供娱乐参考
    </div>
  )
}
