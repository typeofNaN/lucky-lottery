import type { LotteryNumbers as LotteryNumbersType } from '../types/lottery'
import { LotteryBall } from './LotteryBall'

interface Props {
  numbers: LotteryNumbersType
  rolling?: boolean
  size?: 'sm' | 'md' | 'lg' | 'hero'
}

export function LotteryNumbers({ numbers, rolling = false, size = 'md' }: Props) {
  const primary = numbers.primary.map((value, index) => (
    <LotteryBall
      key={`p-${value}`}
      value={value}
      tone="red"
      rolling={rolling}
      size={size}
      delay={index * 45}
    />
  ))
  const secondary = numbers.secondary.map((value, index) => (
    <LotteryBall
      key={`s-${value}`}
      value={value}
      tone="blue"
      rolling={rolling}
      size={size}
      delay={(numbers.primary.length + index) * 45}
    />
  ))

  return (
    <div className={`numbers-row ${size === 'hero' ? 'numbers-row--hero' : ''}`}>
      {primary}
      <span className="ball-plus" aria-hidden="true">
        +
      </span>
      {secondary}
    </div>
  )
}
