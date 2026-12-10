import { Award, CircleHelp, ExternalLink } from 'lucide-react'
import { LotterySwitcher } from '../components/LotterySwitcher'
import { PageHeader } from '../components/PageHeader'
import { LOTTERY_CONFIGS } from '../config/lottery'
import type { LotteryType } from '../types/lottery'

interface PrizeRule {
  level: string
  matches: string[]
  prize: string
  note?: string
}

const RULES: Record<LotteryType, PrizeRule[]> = {
  ssq: [
    {
      level: '一等奖',
      matches: ['6 红 + 1 蓝'],
      prize: '浮动奖金',
      note: '单注奖金最高 1,000 万元',
    },
    { level: '二等奖', matches: ['6 红 + 0 蓝'], prize: '浮动奖金', note: '单注奖金最高 500 万元' },
    { level: '三等奖', matches: ['5 红 + 1 蓝'], prize: '3,000 元' },
    { level: '四等奖', matches: ['5 红 + 0 蓝', '4 红 + 1 蓝'], prize: '200 元' },
    { level: '五等奖', matches: ['4 红 + 0 蓝', '3 红 + 1 蓝'], prize: '10 元' },
    { level: '六等奖', matches: ['0—2 红 + 1 蓝'], prize: '5 元' },
  ],
  dlt: [
    {
      level: '一等奖',
      matches: ['5 前区 + 2 后区'],
      prize: '浮动奖金',
      note: '基本投注单注最高 1,000 万元',
    },
    {
      level: '二等奖',
      matches: ['5 前区 + 1 后区'],
      prize: '浮动奖金',
      note: '基本投注单注最高 500 万元',
    },
    { level: '三等奖', matches: ['5 前区 + 0 后区', '4 前区 + 2 后区'], prize: '5,000 / 6,666 元' },
    { level: '四等奖', matches: ['4 前区 + 1 后区'], prize: '300 / 380 元' },
    { level: '五等奖', matches: ['4 前区 + 0 后区', '3 前区 + 2 后区'], prize: '150 / 200 元' },
    { level: '六等奖', matches: ['3 前区 + 1 后区', '2 前区 + 2 后区'], prize: '15 / 18 元' },
    {
      level: '七等奖',
      matches: ['3 前区 + 0 后区', '2 前区 + 1 后区', '1 前区 + 2 后区', '0 前区 + 2 后区'],
      prize: '5 / 7 元',
    },
  ],
}

const OFFICIAL_RULES: Record<LotteryType, string> = {
  ssq: 'https://www.cwl.gov.cn/',
  dlt: 'https://m.lottery.gov.cn/ksjz/m/yxgz_dlt/',
}

interface Props {
  type: LotteryType
  setType: (type: LotteryType) => void
}

export function Rules({ type, setType }: Props) {
  const config = LOTTERY_CONFIGS[type]
  const isDlt = type === 'dlt'

  const notes = isDlt
    ? [
        '每注号码只兑付所中的最高奖级，不兼中兼得；另行设立的特别奖除外。',
        '一、二等奖为浮动奖，实际奖金随当期销量、奖池和中奖注数变化。',
        '固定奖斜线后的金额适用于开奖前奖池达到 8 亿元（含）时。',
        '追加投注每注 1 元，仅参与一、二等奖分配，追加奖金为基本投注对应奖金的 80%。',
      ]
    : [
        '每注号码只兑付所中的最高奖级，不兼中兼得；另行设立的特别奖除外。',
        '一、二等奖为浮动奖，实际奖金随当期销量、奖池和中奖注数变化。',
        '六等奖只需蓝球命中；红球命中 0、1 或 2 个均属于同一中奖条件。',
        '中奖者应自开奖之日起 60 个自然日内，持中奖彩票到指定地点兑奖。',
      ]

  return (
    <div className="animate-fade-in">
      <PageHeader
        kicker="Prize Guide · 中奖规则"
        title={<>看懂每一种<span className="text-gold-gradient">中奖组合</span></>}
        description="按单式投注号码与当期开奖号码的相符情况，确定最高中奖奖级。以下为常见奖级说明，最终以官方公告为准。"
        action={
          <div>
            <p className="field-label mb-3">选择彩种</p>
            <LotterySwitcher value={type} onChange={setType} />
          </div>
        }
      />

      {/* 基本投注说明 */}
      <section className="surface-strong relative overflow-hidden p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-gold-400/10 blur-3xl" />
        <div className="relative grid gap-6 md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-center md:gap-8">
          <div className="flex items-center gap-4">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-[var(--line-strong)] bg-gold-400/10 text-gold-300">
              <Award size={24} strokeWidth={1.5} />
            </span>
            <div>
              <span className="kicker">{config.shortName} · Basic Bet</span>
              <h2 className="display-title mt-1 text-2xl text-parchment">{config.name}</h2>
            </div>
          </div>
          <p className="text-sm leading-7 text-muted md:border-l md:border-[var(--line)] md:pl-8">
            从 {config.primary.min}—{config.primary.max} 中选择{' '}
            <strong className="numeric text-gold-300">{config.primary.count}</strong> 个
            {config.primaryLabel}，从 {config.secondary.min}—{config.secondary.max} 中选择{' '}
            <strong className="numeric text-gold-300">{config.secondary.count}</strong> 个
            {config.secondaryLabel}，组成一注单式号码。
          </p>
          <div className="flex items-baseline gap-2 md:border-l md:border-[var(--line)] md:pl-8">
            <strong className="numeric text-3xl text-gold-300">¥ 2</strong>
            <span className="text-xs text-faint">每注</span>
          </div>
        </div>
      </section>

      {/* 奖级表 */}
      <section className="mt-9">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="display-title text-2xl text-parchment">奖级与奖金</h2>
          <span className="badge">{config.name} · 共 {RULES[type].length} 个奖级</span>
        </div>
        <div className="surface overflow-hidden">
          <div className="hidden grid-cols-[180px_minmax(0,1fr)_220px] gap-6 border-b border-[var(--line-strong)] px-7 py-4 text-[11px] font-bold uppercase tracking-[0.18em] text-faint md:grid">
            <span>奖级 Level</span>
            <span>命中条件 Match</span>
            <span className="text-right">单注奖金 Prize</span>
          </div>
          {RULES[type].map((rule, index) => (
            <article
              key={rule.level}
              className="grid gap-4 border-b border-[var(--line)] px-6 py-5 transition-colors last:border-0 hover:bg-white/[0.025] md:grid-cols-[180px_minmax(0,1fr)_220px] md:items-center md:gap-6 md:px-7"
            >
              <div className="flex items-baseline gap-3">
                <span className="numeric text-xs text-gold-500">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <strong className="display-title text-lg text-parchment">{rule.level}</strong>
              </div>
              <div className="flex flex-wrap gap-2">
                {rule.matches.map((match) => (
                  <span
                    key={match}
                    className="rounded-lg border border-[var(--line)] bg-black/20 px-3 py-1.5 text-[13px] font-semibold text-muted"
                  >
                    {match}
                  </span>
                ))}
              </div>
              <div className="md:text-right">
                <strong className="numeric text-lg text-gold-300">{rule.prize}</strong>
                {rule.note ? <p className="mt-1 text-[11px] text-faint">{rule.note}</p> : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 规则说明 */}
      <section className="surface mt-9 p-6 sm:p-8">
        <div className="flex items-center gap-4">
          <span className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--line)] bg-white/[0.03] text-gold-300">
            <CircleHelp size={20} strokeWidth={1.6} />
          </span>
          <div>
            <span className="kicker">Please Note</span>
            <h2 className="display-title mt-1 text-2xl text-parchment">规则说明</h2>
          </div>
        </div>
        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          {notes.map((text, index) => (
            <div
              key={text}
              className="flex gap-4 rounded-xl border border-[var(--line)] bg-black/20 p-4"
            >
              <span className="numeric shrink-0 text-sm font-bold text-gold-500">
                {String(index + 1).padStart(2, '0')}
              </span>
              <p className="text-[13px] leading-6 text-muted">{text}</p>
            </div>
          ))}
        </div>
        <a
          href={OFFICIAL_RULES[type]}
          target="_blank"
          rel="noreferrer"
          className="btn-ghost mt-7 px-5 py-2.5 text-[13px]"
        >
          查看官方游戏规则 <ExternalLink size={14} />
        </a>
      </section>
    </div>
  )
}
