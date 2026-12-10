import { BarChart3, TrendingUp } from 'lucide-react'
import { useEffect, useState } from 'react'
import { LotteryBall } from '../components/LotteryBall'
import { LotterySwitcher } from '../components/LotterySwitcher'
import { PageHeader } from '../components/PageHeader'
import { LOTTERY_CONFIGS } from '../config/lottery'
import { fetchLotteryData } from '../services/lotteryApi'
import type { DrawResult, LotteryType } from '../types/lottery'
import { getFrequency } from '../utils/lottery'

const scopes = [30, 50, 100, 0]

export function Statistics({
  type,
  setType,
}: {
  type: LotteryType
  setType: (type: LotteryType) => void
}) {
  const [draws, setDraws] = useState<DrawResult[]>([])
  const [scope, setScope] = useState(100)
  const config = LOTTERY_CONFIGS[type]

  useEffect(() => {
    fetchLotteryData(type)
      .then((data) => setDraws(data.draws))
      .catch(() => setDraws([]))
  }, [type])

  const selected = scope === 0 ? draws : draws.slice(0, scope)
  const primary = getFrequency(
    selected.map((draw) => draw.numbers),
    config.primary.min,
    config.primary.max,
    'primary',
  )
  const secondary = getFrequency(
    selected.map((draw) => draw.numbers),
    config.secondary.min,
    config.secondary.max,
    'secondary',
  )
  const max = Math.max(...primary.map((item) => item.count), ...secondary.map((item) => item.count), 1)

  return (
    <div className="animate-fade-in">
      <PageHeader
        kicker="Frequency Analysis · 号码统计"
        title={<>数字背后，<span className="text-gold-gradient">看见分布</span></>}
        description="统计仅描述已发生的历史开奖数据，不构成任何对未来结果的预测或暗示。"
        action={<LotterySwitcher value={type} onChange={setType} />}
      />

      {/* 范围切换 */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-semibold tracking-wider text-faint">统计范围</span>
          <div className="segmented flex-wrap" role="group" aria-label="选择统计范围">
            {scopes.map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setScope(value)}
                aria-pressed={scope === value}
                className={`px-4 py-2 ${scope === value ? 'active' : ''}`}
              >
                {value === 0 ? '全部历史' : `最近 ${value} 期`}
              </button>
            ))}
          </div>
        </div>
        <span className="badge">基于 {selected.length} 期开奖数据</span>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title={config.primaryLabel} items={primary} max={max} tone="red" />
        <Panel title={config.secondaryLabel} items={secondary} max={max} tone="blue" />
      </div>

      <p className="mt-6 text-center text-xs leading-6 text-faint">
        出现次数以所选范围内的历史开奖为统计口径 · 号码本身无「冷热」预测能力，请理性参考
      </p>
    </div>
  )
}

function Panel({
  title,
  items,
  max,
  tone,
}: {
  title: string
  items: { number: number; count: number }[]
  max: number
  tone: 'red' | 'blue'
}) {
  const top = [...items].sort((a, b) => b.count - a.count).slice(0, 3)
  const topNumbers = new Set(top.map((item) => item.number))

  return (
    <section className="surface p-6 sm:p-7">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-5">
        <div className="flex items-center gap-3">
          <span
            className={`grid h-10 w-10 place-items-center rounded-xl border border-[var(--line)] ${tone === 'red' ? 'bg-crimson-500/10 text-crimson-300' : 'bg-royal-500/10 text-royal-300'}`}
          >
            <BarChart3 size={18} strokeWidth={1.7} />
          </span>
          <div>
            <span className="kicker">{tone === 'red' ? 'Primary' : 'Secondary'}</span>
            <h2 className="display-title mt-1 text-xl text-parchment">{title}出现次数</h2>
          </div>
        </div>
        <span className="badge">{items.length} 个号码</span>
      </header>

      {/* 高频 TOP 3 */}
      <div className="mt-5 flex flex-wrap items-center gap-2.5">
        <span className="mr-1 flex items-center gap-1.5 text-xs text-faint">
          <TrendingUp size={13} />
          出现最多
        </span>
        {top.map((item, index) => (
          <span
            key={item.number}
            className="flex items-center gap-2 rounded-lg border border-[var(--line-strong)] bg-gold-400/[0.07] px-2.5 py-1.5"
          >
            <span className="numeric text-[10px] text-gold-500">0{index + 1}</span>
            <LotteryBall value={item.number} tone={tone} size="sm" />
            <strong className="numeric text-xs text-gold-200">{item.count} 次</strong>
          </span>
        ))}
      </div>

      {/* 热力网格 */}
      <div className="mt-6 grid grid-cols-4 gap-2.5 sm:grid-cols-6 lg:grid-cols-7 xl:grid-cols-6 2xl:grid-cols-7">
        {items.map((item) => {
          const isTop = topNumbers.has(item.number)
          return (
            <div
              key={item.number}
              className={`group flex flex-col items-center gap-2 rounded-xl border px-1 py-3 transition-all duration-200 hover:-translate-y-0.5 ${
                isTop
                  ? 'border-[var(--line-strong)] bg-gold-400/[0.06]'
                  : 'border-[var(--line)] bg-black/20 hover:border-[var(--line-strong)]'
              }`}
            >
              <LotteryBall value={item.number} tone={tone} size="sm" />
              <div className="stat-track h-1 w-3/4">
                <div
                  className={`stat-fill ${tone === 'red' ? 'stat-fill--red' : 'stat-fill--blue'}`}
                  style={{ width: `${(item.count / max) * 100}%` }}
                />
              </div>
              <span className="numeric text-[11px] text-muted">{item.count}</span>
            </div>
          )
        })}
      </div>
    </section>
  )
}
