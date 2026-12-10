import {
  BarChart3,
  BookOpenCheck,
  Heart,
  History,
  Info,
  Menu,
  ScrollText,
  Sparkles,
  X,
} from 'lucide-react'
import { useState } from 'react'

const nav = [
  { href: '#/', label: '首页', icon: Sparkles },
  { href: '#/history', label: '历史开奖', icon: History },
  { href: '#/statistics', label: '数据统计', icon: BarChart3 },
  { href: '#/saved', label: '我的号码', icon: Heart },
  { href: '#/rules', label: '中奖规则', icon: ScrollText },
  { href: '#/checker', label: '中奖验证', icon: BookOpenCheck },
  { href: '#/about', label: '关于', icon: Info },
]

export function Layout({ children, route }: { children: React.ReactNode; route: string }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <div className="app-backdrop" aria-hidden="true" />
      <div className="app-shell">
        <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-ink-950/75 backdrop-blur-xl">
          <div className="container-wide flex h-[74px] items-center justify-between gap-6">
            {/* 品牌 */}
            <a href="#/" className="group flex shrink-0 items-center gap-3" aria-label="Lucky Lottery 首页">
              <span className="relative grid h-9 w-9 place-items-center rounded-xl border border-[var(--line-strong)] bg-gradient-to-br from-gold-300/25 to-gold-600/10 text-gold-300 transition-transform duration-300 group-hover:rotate-12">
                <Sparkles size={17} strokeWidth={1.6} />
              </span>
              <span className="font-serif text-[19px] tracking-[0.14em] text-parchment">
                <span className="font-bold text-gold-300">LUCKY</span>
                <span className="mx-1.5 text-gold-600">/</span>
                LOTTERY
              </span>
            </a>

            {/* 桌面导航 */}
            <nav className="hidden items-center gap-1 lg:flex" aria-label="主导航">
              {nav.map((item) => {
                const active = route === item.href.slice(1)
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={`relative flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-[13px] font-semibold transition-all duration-200 ${
                      active
                        ? 'bg-gold-400/10 text-gold-200'
                        : 'text-muted hover:bg-white/5 hover:text-parchment'
                    }`}
                  >
                    <item.icon size={14} strokeWidth={1.8} />
                    {item.label}
                    {active ? (
                      <span className="absolute -bottom-[15px] left-1/2 h-[2px] w-6 -translate-x-1/2 rounded-full bg-gold-400 shadow-[0_0_10px_rgba(207,168,98,.8)]" />
                    ) : null}
                  </a>
                )
              })}
            </nav>

            {/* 右侧标记 */}
            <div className="hidden shrink-0 items-center gap-2 xl:flex">
              <span className="badge">
                <span className="h-1.5 w-1.5 rounded-full bg-gold-300" />
                EST. 2026
              </span>
            </div>

            {/* 移动端菜单按钮 */}
            <button
              className="btn-icon lg:hidden"
              onClick={() => setOpen(!open)}
              aria-label="切换导航"
              aria-expanded={open}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>

          {/* 移动端下拉导航 */}
          {open ? (
            <nav className="animate-fade-in border-t border-[var(--line)] bg-ink-900/95 px-5 py-3 backdrop-blur-xl lg:hidden">
              <div className="mx-auto grid max-w-2xl grid-cols-2 gap-1.5">
                {nav.map((item) => {
                  const active = route === item.href.slice(1)
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`flex items-center gap-2.5 rounded-xl px-3.5 py-3 text-sm font-semibold transition-colors ${
                        active
                          ? 'bg-gold-400/10 text-gold-200'
                          : 'text-muted hover:bg-white/5 hover:text-parchment'
                      }`}
                    >
                      <item.icon size={16} strokeWidth={1.8} />
                      {item.label}
                    </a>
                  )
                })}
              </div>
            </nav>
          ) : null}
        </header>

        <main className="container-wide relative flex-1 pb-16 pt-10 sm:pt-14">{children}</main>

        <footer className="relative border-t border-[var(--line)]">
          <div className="container-wide flex flex-col gap-4 py-7 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="font-serif text-sm tracking-[0.2em] text-parchment">
                LUCKY <span className="text-gold-600">/</span> LOTTERY
              </span>
              <span className="h-3 w-px bg-[var(--line-strong)]" />
              <span className="text-xs text-faint">理性购彩 · 仅供娱乐与数据研究</span>
            </div>
            <p className="font-serif text-xs tracking-wider text-faint">
              MIT License © 2026 · 开奖数据来源于公开渠道
            </p>
          </div>
        </footer>
      </div>
    </>
  )
}
