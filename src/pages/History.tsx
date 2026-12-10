import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { PageHeader } from '../components/PageHeader'
import { StatePanel } from '../components/StatePanel'
import { LotteryNumbers } from '../components/LotteryNumbers'
import { LotterySwitcher } from '../components/LotterySwitcher'
import { LOTTERY_CONFIGS } from '../config/lottery'
import { fetchLotteryData } from '../services/lotteryApi'
import type { DrawResult, LotteryType } from '../types/lottery'

export function History({
  type,
  setType,
}: {
  type: LotteryType
  setType: (type: LotteryType) => void
}) {
  const [draws, setDraws] = useState<DrawResult[]>([])
  const [status, setStatus] = useState<'loading' | 'ok' | 'empty' | 'error'>('loading')
  const [page, setPage] = useState(1)
  const pageSize = 12

  function load() {
    setStatus('loading')
    fetchLotteryData(type)
      .then((data) => {
        setDraws(data.draws)
        setStatus(data.draws.length ? 'ok' : 'empty')
        setPage(1)
      })
      .catch(() => setStatus('error'))
  }

  useEffect(load, [type])

  const pageDraws = draws.slice((page - 1) * pageSize, page * pageSize)
  const pageCount = Math.max(1, Math.ceil(draws.length / pageSize))

  return (
    <div className="animate-fade-in">
      <PageHeader
        kicker="Draw Archive · 历史开奖"
        title={<>每一期，<span className="text-gold-gradient">都有迹可循</span></>}
        description="按最新期号倒序展示，数据来自项目内静态 JSON 的定时同步结果，稳定可靠、不依赖第三方接口。"
        action={<LotterySwitcher value={type} onChange={setType} />}
      />

      {status !== 'ok' ? (
        <StatePanel
          status={status}
          text={
            status === 'loading'
              ? '正在加载历史开奖数据…'
              : status === 'empty'
                ? '暂无历史开奖数据。'
                : '开奖数据加载失败，请稍后重试。'
          }
          onRetry={load}
        />
      ) : (
        <>
          {/* 概览 */}
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span className="badge">{LOTTERY_CONFIGS[type].name}</span>
            <span className="badge">共 {draws.length} 期</span>
            <span className="text-xs text-faint">当前显示第 {(page - 1) * pageSize + 1}—{Math.min(page * pageSize, draws.length)} 期</span>
          </div>

          {/* 桌面表格 */}
          <div className="surface hidden overflow-hidden md:block">
            <table className="data-table">
              <thead>
                <tr>
                  <th className="w-40">期号 Issue</th>
                  <th className="w-48">开奖日期 Date</th>
                  <th>开奖号码 Numbers</th>
                </tr>
              </thead>
              <tbody>
                {pageDraws.map((draw) => (
                  <tr key={draw.issue}>
                    <td className="numeric font-semibold text-parchment">第 {draw.issue} 期</td>
                    <td className="numeric text-muted">{draw.date}</td>
                    <td>
                      <LotteryNumbers numbers={draw.numbers} size="sm" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 移动端卡片 */}
          <div className="grid gap-3 md:hidden">
            {pageDraws.map((draw) => (
              <article key={draw.issue} className="surface p-5">
                <div className="mb-4 flex items-baseline justify-between gap-3 border-b border-[var(--line)] pb-3">
                  <p className="numeric text-sm font-semibold text-parchment">第 {draw.issue} 期</p>
                  <p className="numeric text-xs text-faint">{draw.date}</p>
                </div>
                <LotteryNumbers numbers={draw.numbers} size="sm" />
              </article>
            ))}
          </div>

          {/* 分页 */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <button
              disabled={page === 1}
              onClick={() => setPage((value) => value - 1)}
              className="btn-ghost px-4 py-2.5 text-[13px]"
            >
              <ChevronLeft size={15} />
              上一页
            </button>
            <span className="numeric rounded-lg border border-[var(--line)] bg-black/20 px-4 py-2.5 text-[13px] text-muted">
              <strong className="text-gold-300">{page}</strong> / {pageCount}
            </span>
            <button
              disabled={page === pageCount}
              onClick={() => setPage((value) => value + 1)}
              className="btn-ghost px-4 py-2.5 text-[13px]"
            >
              下一页
              <ChevronRight size={15} />
            </button>
          </div>
        </>
      )}
    </div>
  )
}
