import { Copy, Heart, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { LotteryNumbers } from '../components/LotteryNumbers'
import { PageHeader } from '../components/PageHeader'
import { StatePanel } from '../components/StatePanel'
import { LOTTERY_CONFIGS } from '../config/lottery'
import type { SavedLottery } from '../types/lottery'
import { formatNumbers } from '../utils/lottery'
import { loadSavedLotteries, saveLotteries } from '../utils/storage'

export function Saved({ notify }: { notify: (message: string) => void }) {
  const [items, setItems] = useState<SavedLottery[]>([])

  useEffect(() => setItems(loadSavedLotteries()), [])

  function update(next: SavedLottery[]) {
    setItems(next)
    saveLotteries(next)
  }

  async function copy(item: SavedLottery) {
    await navigator.clipboard.writeText(formatNumbers(item.numbers))
    notify('已复制')
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        kicker="My Numbers · 我的号码"
        title={<>收藏的每一组，<span className="text-gold-gradient">都是一份期待</span></>}
        description="收藏的号码保存在当前浏览器的 localStorage 中，不会上传到任何服务器，清除浏览器数据后将无法恢复。"
        action={
          items.length ? (
            <button onClick={() => update([])} className="btn-ghost px-5 py-2.5 text-[13px]">
              <Trash2 size={15} />
              清空全部
            </button>
          ) : (
            <span className="badge">
              <Heart size={12} /> 共 {items.length} 组
            </span>
          )
        }
      />

      {items.length === 0 ? (
        <StatePanel status="empty" text="还没有收藏的号码，去首页生成一组并点击收藏吧。" />
      ) : (
        <>
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span className="badge">共 {items.length} 组号码</span>
            <span className="text-xs text-faint">按收藏时间由近到远排列</span>
          </div>

          <div className="grid gap-3">
            {items.map((item, index) => (
              <article
                key={item.id}
                className="surface surface-hover flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6"
              >
                <div className="flex min-w-0 flex-wrap items-center gap-x-5 gap-y-3">
                  <span className="numeric w-7 shrink-0 text-xs text-faint">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <div className="mb-3 flex flex-wrap items-center gap-2.5">
                      <span className="badge">{LOTTERY_CONFIGS[item.type].name}</span>
                      <span className="numeric text-xs text-faint">
                        {new Date(item.createdAt).toLocaleString('zh-CN')}
                      </span>
                    </div>
                    <LotteryNumbers numbers={item.numbers} size="sm" />
                  </div>
                </div>
                <div className="flex shrink-0 gap-2 sm:pl-4">
                  <button onClick={() => copy(item)} className="btn-ghost px-4 py-2.5 text-[13px]">
                    <Copy size={14} />
                    复制
                  </button>
                  <button
                    onClick={() => update(items.filter((value) => value.id !== item.id))}
                    className="btn-icon h-10 w-10 hover:border-crimson-500/40 hover:text-crimson-300"
                    aria-label="删除这组号码"
                    title="删除"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
