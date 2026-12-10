import { Code2, Database, Github, ShieldCheck, Sparkles } from 'lucide-react'
import { Notice } from '../components/Notice'
import { PageHeader } from '../components/PageHeader'

const features = [
  {
    icon: Sparkles,
    title: '真随机选号',
    text: '优先使用浏览器 Crypto API 生成号码，支持双色球与超级大乐透两种玩法。',
  },
  {
    icon: Database,
    title: '静态数据架构',
    text: '开奖数据以静态 JSON 存放于项目内，浏览器端直读，不受第三方接口波动影响。',
  },
  {
    icon: ShieldCheck,
    title: '本地隐私优先',
    text: '收藏号码仅保存在当前浏览器 localStorage，不上传、不追踪、无需登录。',
  },
  {
    icon: Code2,
    title: '现代前端栈',
    text: 'React 19、TypeScript、Vite 与 Tailwind CSS 构建，适配 GitHub Pages 自动部署。',
  },
]

export function About() {
  return (
    <div className="animate-fade-in mx-auto max-w-4xl">
      <PageHeader
        kicker="About · 关于项目"
        title={<>关于 <span className="text-gold-gradient">Lucky Lottery</span></>}
        description="一个面向双色球与超级大乐透的随机选号、历史开奖查询与号码出现次数统计工具。"
        action={<Notice />}
      />

      {/* 项目简介 */}
      <section className="surface-strong relative overflow-hidden p-7 sm:p-9">
        <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-gold-400/10 blur-3xl" />
        <div className="relative">
          <span className="kicker">What is this</span>
          <h2 className="display-title mt-4 text-2xl text-parchment sm:text-3xl">
            把一点随机，做成一件<span className="text-gold-gradient">好看的小事</span>
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-8 text-muted">
            Lucky Lottery 是一个纯前端工具，用于生成随机号码、查询历史开奖结果、统计号码出现次数，以及按历史期数验证投注号码与中奖奖级。项目使用
            React、TypeScript、Vite 与 Tailwind CSS 构建，适合部署到 GitHub Pages，不依赖任何后端服务。
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <span className="badge">React 19</span>
            <span className="badge">TypeScript</span>
            <span className="badge">Tailwind CSS</span>
            <span className="badge">Vite</span>
          </div>
        </div>
      </section>

      {/* 特性 */}
      <div className="mt-7 grid gap-4 sm:grid-cols-2">
        {features.map((item) => (
          <article key={item.title} className="surface surface-hover p-6">
            <span className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--line-strong)] bg-gold-400/[0.08] text-gold-300">
              <item.icon size={19} strokeWidth={1.6} />
            </span>
            <h3 className="display-title mt-4 text-lg text-parchment">{item.title}</h3>
            <p className="mt-2 text-[13px] leading-6 text-muted">{item.text}</p>
          </article>
        ))}
      </div>

      {/* 数据来源与协议 */}
      <div className="mt-7 grid gap-4 md:grid-cols-2">
        <section className="surface p-6 sm:p-7">
          <span className="kicker">Data Source</span>
          <h2 className="display-title mt-3 text-xl text-parchment">数据来源</h2>
          <p className="mt-4 text-[13px] leading-7 text-muted">
            项目采用 GitHub Actions 定时同步静态 JSON 的架构。双色球更新脚本优先请求中国福彩网公开开奖接口；大乐透更新脚本优先请求中国体彩网公开开奖接口。浏览器端只读取项目内的静态
            JSON，避免 GitHub Pages 运行时受到第三方接口 CORS、频率或临时故障影响。
          </p>
        </section>
        <section className="surface p-6 sm:p-7">
          <span className="kicker">Open Source</span>
          <h2 className="display-title mt-3 text-xl text-parchment">开源协议</h2>
          <p className="mt-4 text-[13px] leading-7 text-muted">
            本项目使用 MIT License，欢迎学习、修改和自托管。项目仅供娱乐和数据研究使用，不预测彩票开奖结果，不提供任何中奖保证。
          </p>
          <a
            href="https://github.com/typeofNaN/lucky-lottery"
            target="_blank"
            rel="noreferrer"
            className="btn-ghost mt-5 px-4 py-2.5 text-[13px]"
          >
            <Github size={15} />
            访问仓库
          </a>
        </section>
      </div>
    </div>
  )
}
