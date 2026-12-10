import { LOTTERY_CONFIGS, LOTTERY_TYPES } from '../config/lottery'
import type { LotteryType } from '../types/lottery'

interface Props {
  value: LotteryType
  onChange: (value: LotteryType) => void
  className?: string
}

export function LotterySwitcher({ value, onChange, className = '' }: Props) {
  return (
    <div className={`segmented ${className}`} role="group" aria-label="选择彩种">
      {LOTTERY_TYPES.map((type) => (
        <button
          key={type}
          type="button"
          onClick={() => onChange(type)}
          aria-pressed={value === type}
          className={`px-5 py-2.5 ${value === type ? 'active' : ''}`}
        >
          {LOTTERY_CONFIGS[type].name}
        </button>
      ))}
    </div>
  )
}
