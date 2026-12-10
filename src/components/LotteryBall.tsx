import { padNumber } from '../utils/lottery'

interface Props {
  value: number
  tone: 'red' | 'blue'
  rolling?: boolean
  size?: 'sm' | 'md' | 'lg' | 'hero'
  /** 滚动动画的错峰延迟，让号码依次弹跳 */
  delay?: number
}

export function LotteryBall({ value, tone, rolling = false, size = 'md', delay = 0 }: Props) {
  return (
    <span
      className={`ball ball--${tone} ball--${size} ${rolling ? 'animate-ball-rise' : ''}`}
      style={rolling ? { animationDelay: `${delay}ms` } : undefined}
    >
      {padNumber(value)}
    </span>
  )
}
