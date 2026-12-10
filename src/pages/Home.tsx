import {
  ArrowRight,
  CalendarDays,
  Copy,
  Heart,
  LockKeyhole,
  RefreshCw,
  Shuffle,
  Sparkles,
  Trophy,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { LOTTERY_CONFIGS } from '../config/lottery'
import { LotteryNumbers } from '../components/LotteryNumbers'
import { LotterySwitcher } from '../components/LotterySwitcher'
import { Notice } from '../components/Notice'
import { fetchLotteryData } from '../services/lotteryApi'
import type {
  DrawResult,
  LotteryNumbers as LotteryNumbersType,
  LotteryType,
  SavedLottery,
} from '../types/lottery'
import { formatNumbers, generateLotteryNumbers } from '../utils/lottery'
import { loadSavedLotteries, saveLotteries } from '../utils/storage'
import heroStillLifeImg from '../assets/hero-still-life.png'

interface Props {
  type: LotteryType
  setType: (type: LotteryType) => void
  notify: (message: string) => void
}

const highlights = [
  { icon: Shuffle, label: 'Crypto 真随机', hint: '浏览器原生随机源' },
  { icon: LockKeyhole, label: '本地收藏', hint: '数据不上传云端' },
  { icon: Sparkles, label: '双彩种支持', hint: '双色球与大乐透' },
]

export function Home({ type, setType, notify }: Props) {
  const config = LOTTERY_CONFIGS[type]
  const [count, setCount] = useState(1)
  const [rolling, setRolling] = useState(false)
  const [results, setResults] = useState<LotteryNumbersType[]>([generateLotteryNumbers(config)])
  const [latest, setLatest] = useState<DrawResult | null>(null)

  useEffect(() => {
    setResults([generateLotteryNumbers(config)])
    fetchLotteryData(type)
      .then((data) => setLatest(data.draws[0] ?? null))
      .catch(() => setLatest(null))
  }, [config, type])

  const heroNumbers = useMemo(() => results[0], [results])

  function generate() {
    setRolling(true)
    window.setTimeout(
      () => {
        setResults(Array.from({ length: count }, () => generateLotteryNumbers(config)))
        setRolling(false)
      },
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 450,
    )
  }

  async function copy(numbers: LotteryNumbersType) {
    await navigator.clipboard.writeText(formatNumbers(numbers))
    notify('号码已复制')
  }

  function save(numbers: LotteryNumbersType) {
    const item: SavedLottery = { id: crypto.randomUUID(), type, numbers, createdAt: Date.now() }
    saveLotteries([item, ...loadSavedLotteries()])
    notify('已收藏这组号码')
  }

  return (
    <div className="animate-fade-in">
      {/* ==================== HERO ==================== */}
      <section className="relative grid items-center gap-10 pb-12 pt-4 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6 lg:pb-16 lg:pt-8">
        <div className="animate-fade-up relative z-10">
          <span className="kicker">Lucky Draw · 幸运选号</span>
          <h1 className="display-title mt-6 text-[clamp(50px,6.2vw,92px)] text-parchment">
            让随机，
            <br />
            <span className="text-gold-gradient">成为一种期待</span>
          </h1>
          <p className="mt-6 max-w-lg text-[15px] leading-8 text-muted sm:text-base">
            一组号码，一次轻盈的想象。用真正随机的数字，为平凡的日子留一点悬念与光亮。
          </p>
          <div className="mt-6">
            <Notice />
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <button
              className="btn-gold px-7 py-4 text-base"
              onClick={generate}
              disabled={rolling}
            >
              {rolling ? '正在生成…' : '生成新号码'}
              <ArrowRight size={18} />
            </button>
            <a href="#/history" className="btn-ghost px-7 py-4 text-base">
              查看历史开奖
            </a>
          </div>

          {/* 特性小条 */}
          <div className="mt-12 grid gap-4 border-t border-[var(--line)] pt-7 sm:grid-cols-3">
            {highlights.map((item) => (
              <div key={item.label} className="flex items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-[var(--line)] bg-white/[0.03] text-gold-300">
                  <item.icon size={16} strokeWidth={1.7} />
                </span>
                <div>
                  <p className="text-[13px] font-semibold text-parchment">{item.label}</p>
                  <p className="mt-0.5 text-[11px] text-faint">{item.hint}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 静物主视觉 */}
        <div className="relative hidden h-[520px] items-center justify-center lg:flex">
          <div className="absolute h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(207,168,98,.16),transparent_68%)] blur-2xl" />
          <div className="absolute h-[440px] w-[440px] rounded-full border border-[var(--line)]" />
          <div className="absolute h-[360px] w-[360px] rounded-full border border-dashed border-[var(--line)] opacity-60" />
          <img
            src={heroStillLifeImg}
            alt=""
            aria-hidden="true"
            className="animate-float-slow relative z-10 h-[500px] w-auto object-contain drop-shadow-[0_30px_50px_rgba(0,0,0,.7)]"
          />
          {/* 浮动装饰标签 */}
          <div className="surface absolute right-0 top-16 z-20 px-4 py-3 text-right">
            <p className="font-serif text-[10px] tracking-[0.24em] text-gold-300">
              GOOD NUMBERS
            </p>
            <p className="mt-1 font-serif text-[10px] tracking-[0.18em] text-faint">
              A BRIGHTER TOMORROW
            </p>
          </div>
          <div className="absolute bottom-10 left-0 z-20 flex max-w-[190px] items-start gap-2.5 rounded-xl border border-[var(--line-strong)] bg-ink-900/85 px-4 py-3 backdrop-blur-md">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-300" />
            <p className="font-serif text-[10px] leading-[1.7] tracking-[0.18em] text-muted">
              SMALL RANDOM
              <br />
              BIG POSSIBILITIES
            </p>
          </div>
        </div>
      </section>

      {/* ==================== 主号码展示台 ==================== */}
      <section className="surface-strong relative overflow-hidden">
        <div className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-gold-400/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-crimson-600/10 blur-3xl" />
        <div className="relative p-7 sm:p-9 lg:p-11">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <div className="max-w-2xl">
              <span className="kicker">Your Lucky Numbers</span>
              <h2 className="display-title mt-4 text-[26px] text-parchment sm:text-4xl">
                此刻，属于你的<span className="text-gold-gradient">一组号码</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
                号码由浏览器 Crypto API 生成，每一次点击都是独立、等概率的随机结果。
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 lg:pb-1">
              <span className="badge">{config.name}</span>
              <span className="badge">
                {config.primary.count} + {config.secondary.count}
              </span>
              <button
                className="btn-ghost ml-1 px-4 py-2 text-[13px]"
                onClick={generate}
                disabled={rolling}
              >
                <RefreshCw size={14} className={rolling ? 'animate-spin' : ''} />
                换一组
              </button>
            </div>
          </div>

          {/* 号码展示台：全宽居中，两侧渐隐细线增强仪式感 */}
          <div className="mt-8 flex items-center justify-center gap-4 rounded-2xl border border-[var(--line)] bg-black/25 px-4 py-8 shadow-inner sm:px-8 sm:py-10">
            <span className="hidden h-px flex-1 bg-gradient-to-r from-transparent to-gold-600/40 xl:block" />
            <LotteryNumbers numbers={heroNumbers} rolling={rolling} size="hero" />
            <span className="hidden h-px flex-1 bg-gradient-to-l from-transparent to-gold-600/40 xl:block" />
          </div>
        </div>
      </section>

      {/* ==================== 生成器 + 结果 ==================== */}
      <section className="mt-7 grid gap-6 lg:grid-cols-[360px_minmax(0,1fr)]">
        {/* 控制面板 */}
        <div className="surface p-6 sm:p-7">
          <span className="kicker">Generator</span>
          <h2 className="display-title mt-3 text-2xl text-parchment">选号设置</h2>

          <div className="mt-7 grid gap-6">
            <div>
              <p className="field-label mb-3">选择彩种</p>
              <LotterySwitcher value={type} onChange={setType} className="w-full" />
            </div>
            <div>
              <p className="field-label mb-3">生成注数</p>
              <div className="grid grid-cols-3 gap-2" aria-label="选择注数">
                {[1, 5, 10].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setCount(value)}
                    aria-pressed={count === value}
                    className={`rounded-xl border py-3 text-sm font-semibold transition-all duration-200 ${
                      count === value
                        ? 'border-[var(--line-strong)] bg-gold-400/[0.12] text-gold-200 shadow-[inset_0_1px_0_rgba(255,255,255,.06)]'
                        : 'border-[var(--line)] bg-black/20 text-muted hover:border-[var(--line-strong)] hover:text-parchment'
                    }`}
                  >
                    <span className="numeric text-base">{value}</span> 注
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            className="btn-gold mt-8 w-full py-4 text-base"
            onClick={generate}
            disabled={rolling}
          >
            {rolling ? '正在生成…' : '生成新号码'}
            <ArrowRight size={18} />
          </button>
          <p className="mt-4 text-center text-[11px] leading-5 text-faint">
            随机结果仅供娱乐，历史数据无法预测未来开奖
          </p>
        </div>

        {/* 结果列表 */}
        <div className="surface flex min-w-0 flex-col p-6 sm:p-7">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="kicker">Results</span>
              <h2 className="display-title mt-3 text-2xl text-parchment">{config.name}选号结果</h2>
            </div>
            <p className="text-sm text-muted">
              共 <strong className="numeric mx-1 text-lg text-gold-300">{results.length}</strong> 注
            </p>
          </div>

          <div className="mt-6 grid max-h-[340px] gap-2.5 overflow-y-auto pr-1">
            {results.map((numbers, index) => (
              <div
                key={`${formatNumbers(numbers)}-${index}`}
                className="surface-hover flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--line)] bg-black/20 px-4 py-4 sm:px-5"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <span className="numeric w-6 shrink-0 text-xs text-faint">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <LotteryNumbers numbers={numbers} rolling={rolling} size="sm" />
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    className="btn-icon h-9 w-9"
                    onClick={() => copy(numbers)}
                    aria-label="复制号码"
                    title="复制"
                  >
                    <Copy size={15} />
                  </button>
                  <button
                    className="btn-icon h-9 w-9 hover:text-crimson-300"
                    onClick={() => save(numbers)}
                    aria-label="收藏号码"
                    title="收藏"
                  >
                    <Heart size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 最新开奖 ==================== */}
      {latest ? (
        <section className="surface mt-7 flex flex-col gap-6 px-6 py-6 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-[var(--line-strong)] bg-gold-400/10 text-gold-300">
              <Trophy size={21} strokeWidth={1.6} />
            </span>
            <div>
              <span className="kicker">Latest Draw</span>
              <h2 className="display-title mt-1 text-xl text-parchment">最新开奖</h2>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <div className="flex items-center gap-2 text-sm text-muted">
              <CalendarDays size={15} className="text-gold-500" />
              第 <strong className="numeric font-semibold text-parchment">{latest.issue}</strong> 期
              <span className="text-faint">·</span>
              <span className="numeric">{latest.date.replaceAll('-', '.')}</span>
            </div>
            <LotteryNumbers numbers={latest.numbers} size="sm" />
          </div>

          <a href="#/history" className="btn-ghost shrink-0 px-5 py-2.5 text-[13px]">
            查看全部 <ArrowRight size={15} />
          </a>
        </section>
      ) : null}
    </div>
  )
}
