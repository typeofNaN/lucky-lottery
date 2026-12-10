import { AlertCircle, SearchCheck } from 'lucide-react'
import { useEffect, useState } from 'react'
import { LotteryNumbers } from '../components/LotteryNumbers'
import { LotterySwitcher } from '../components/LotterySwitcher'
import { PageHeader } from '../components/PageHeader'
import { LOTTERY_CONFIGS } from '../config/lottery'
import { fetchLotteryData } from '../services/lotteryApi'
import type {
  DrawResult,
  LotteryNumbers as LotteryNumbersType,
  LotteryType,
} from '../types/lottery'
import { formatNumbers } from '../utils/lottery'
import { checkPrize, type PrizeResult } from '../utils/prize'

interface Props {
  type: LotteryType
  setType: (type: LotteryType) => void
}

function parseNumbers(value: string, type: LotteryType): LotteryNumbersType {
  const config = LOTTERY_CONFIGS[type]
  const parts = value.trim().split(/\s*[+|]\s*/)
  if (parts.length !== 2)
    throw new Error(`请用“+”分隔${config.primaryLabel}和${config.secondaryLabel}`)

  const parseArea = (text: string) =>
    text
      .trim()
      .split(/[\s,，、]+/)
      .filter(Boolean)
      .map(Number)
  const primary = parseArea(parts[0])
  const secondary = parseArea(parts[1])

  const validate = (numbers: number[], area: 'primary' | 'secondary', label: string) => {
    const range = config[area]
    if (numbers.length !== range.count) throw new Error(`${label}需要输入 ${range.count} 个号码`)
    if (
      numbers.some(
        (number) => !Number.isInteger(number) || number < range.min || number > range.max,
      )
    ) {
      throw new Error(`${label}号码范围应为 ${range.min}—${range.max}`)
    }
    if (new Set(numbers).size !== numbers.length) throw new Error(`${label}号码不能重复`)
  }

  validate(primary, 'primary', config.primaryLabel)
  validate(secondary, 'secondary', config.secondaryLabel)
  return { primary: primary.sort((a, b) => a - b), secondary: secondary.sort((a, b) => a - b) }
}

export function Checker({ type, setType }: Props) {
  const config = LOTTERY_CONFIGS[type]
  const [draws, setDraws] = useState<DrawResult[]>([])
  const [issue, setIssue] = useState('')
  const [input, setInput] = useState('')
  const [count, setCount] = useState(1)
  const [error, setError] = useState('')
  const [result, setResult] = useState<{ prize: PrizeResult; numbers: LotteryNumbersType } | null>(
    null,
  )
  const selectedDraw = draws.find((draw) => draw.issue === issue)

  useEffect(() => {
    setDraws([])
    setIssue('')
    setInput('')
    setResult(null)
    setError('')
    fetchLotteryData(type)
      .then((data) => {
        setDraws(data.draws)
        setIssue(data.draws[0]?.issue ?? '')
      })
      .catch(() => setError('开奖数据加载失败，请稍后重试。'))
  }, [type])

  function verify() {
    if (!selectedDraw) return setError('请选择需要验证的开奖期数。')
    try {
      const numbers = parseNumbers(input, type)
      setResult({
        prize: checkPrize(type, numbers, selectedDraw.numbers, selectedDraw.issue),
        numbers,
      })
      setError('')
    } catch (reason) {
      setResult(null)
      setError(reason instanceof Error ? reason.message : '号码格式不正确')
    }
  }

  const example = type === 'ssq' ? '01 02 03 04 05 06 + 07' : '01 02 03 04 05 + 06 07'
  const hasPrize = Boolean(result?.prize.level)

  return (
    <div className="animate-fade-in">
      <PageHeader
        kicker="Prize Check · 中奖验证"
        title={<>核对号码，<span className="text-gold-gradient">揭晓结果</span></>}
        description="选择历史开奖期数，输入一注号码，即可验证命中情况与对应的中奖奖级。"
        action={
          <div>
            <p className="field-label mb-3">选择彩种</p>
            <LotterySwitcher value={type} onChange={setType} />
          </div>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        {/* 验证表单 */}
        <section className="surface p-6 sm:p-8">
          <span className="kicker">Your Ticket</span>
          <h2 className="display-title mt-3 text-2xl text-parchment">填写投注信息</h2>

          <div className="mt-7 grid gap-5">
            <div>
              <label htmlFor="checker-issue" className="field-label mb-2.5">
                开奖期数
              </label>
              <select
                id="checker-issue"
                value={issue}
                onChange={(event) => {
                  setIssue(event.target.value)
                  setResult(null)
                }}
                className="field-input h-12 px-4 text-sm"
              >
                {draws.map((draw) => (
                  <option key={draw.issue} value={draw.issue}>
                    第 {draw.issue} 期 · {draw.date}
                  </option>
                ))}
              </select>
            </div>

            {selectedDraw ? (
              <div className="rounded-xl border border-[var(--line)] bg-black/25 p-4">
                <p className="field-label mb-3">本期开奖号码</p>
                <LotteryNumbers numbers={selectedDraw.numbers} size="sm" />
              </div>
            ) : null}

            <div>
              <label htmlFor="checker-numbers" className="field-label mb-2.5">
                投注号码
              </label>
              <input
                id="checker-numbers"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder={example}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') verify()
                }}
                className="field-input numeric h-12 px-4 text-sm"
              />
              <p className="mt-2 text-[11px] text-faint">格式示例：{example}</p>
            </div>

            <div>
              <label htmlFor="checker-count" className="field-label mb-2.5">
                相同号码注数
              </label>
              <input
                id="checker-count"
                type="number"
                min="1"
                max="99"
                value={count}
                onChange={(event) =>
                  setCount(Math.min(99, Math.max(1, Number(event.target.value) || 1)))
                }
                className="field-input numeric h-12 w-28 px-4 text-sm"
              />
              <p className="mt-2 text-[11px] text-faint">用于计算该号码共中得几注同等奖级</p>
            </div>

            {error ? (
              <p
                role="alert"
                className="flex items-center gap-2 rounded-xl border border-crimson-500/30 bg-crimson-500/[0.08] px-4 py-3 text-[13px] text-crimson-300"
              >
                <AlertCircle size={15} />
                {error}
              </p>
            ) : null}

            <button className="btn-gold mt-1 w-full py-3.5" onClick={verify}>
              <SearchCheck size={18} />
              开始验证
            </button>
          </div>
        </section>

        {/* 验证结果 */}
        <section
          className="surface-strong relative flex min-h-[500px] flex-col overflow-hidden p-6 sm:p-8"
          aria-live="polite"
        >
          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-gold-400/10 blur-3xl" />

          {!result ? (
            <div className="relative flex flex-1 flex-col items-center justify-center gap-5 text-center">
              <span className="grid h-24 w-24 place-items-center rounded-full border border-[var(--line-strong)] bg-gold-400/[0.06] text-gold-300">
                <SearchCheck size={34} strokeWidth={1.2} />
              </span>
              <div>
                <span className="kicker">Awaiting Check</span>
                <h2 className="display-title mt-3 text-2xl text-parchment">等待验证</h2>
                <p className="mt-3 text-sm text-muted">输入号码后，结果将在这里揭晓。</p>
              </div>
            </div>
          ) : (
            <div className="animate-fade-up relative flex flex-1 flex-col">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-4">
                <span className="kicker">Verification Result</span>
                <span className="badge">第 {issue} 期</span>
              </div>

              <div className="mt-6">
                <p className="field-label mb-2.5">投注号码</p>
                <p className="numeric text-lg tracking-wider text-parchment">
                  {formatNumbers(result.numbers)}
                </p>
              </div>

              <div className="my-7 flex flex-1 flex-col items-center justify-center rounded-2xl border border-[var(--line)] bg-black/25 px-4 py-9 text-center">
                <span className="font-serif text-[11px] tracking-[0.24em] text-gold-500">
                  {hasPrize ? 'CONGRATULATIONS' : 'RESULT'}
                </span>
                <strong
                  className={`display-title mt-3 text-[clamp(38px,4.6vw,58px)] ${hasPrize ? 'text-gold-gradient' : 'text-parchment'}`}
                >
                  {result.prize.level ?? '未中奖'}
                </strong>
                <p className="mt-3 text-sm text-muted">
                  {result.prize.level
                    ? `共 ${count} 注 ${result.prize.level}`
                    : '感谢参与，理性购彩'}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-[var(--line)] pt-5">
                <div className="text-center">
                  <p className="text-xs text-faint">{config.primaryLabel}命中</p>
                  <p className="numeric mt-1 text-3xl text-parchment">
                    {result.prize.primaryMatches}
                    <span className="ml-1 text-xs text-faint">个</span>
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-faint">{config.secondaryLabel}命中</p>
                  <p className="numeric mt-1 text-3xl text-parchment">
                    {result.prize.secondaryMatches}
                    <span className="ml-1 text-xs text-faint">个</span>
                  </p>
                </div>
              </div>

              <p className="mt-6 text-center text-[11px] leading-5 text-faint">
                验证结果仅供参考，最终结果与奖金请以官方开奖公告及中奖彩票为准。
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
