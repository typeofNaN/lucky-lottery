/** 全站统一的页面标题区 */
export function PageHeader({
  kicker,
  title,
  description,
  action,
}: {
  kicker: string
  title: React.ReactNode
  description?: string
  action?: React.ReactNode
}) {
  return (
    <header className="animate-fade-up mb-10 flex flex-col gap-6 border-b border-[var(--line)] pb-9 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <span className="kicker">{kicker}</span>
        <h1 className="display-title mt-4 text-[clamp(36px,4.6vw,60px)] text-parchment">
          {title}
        </h1>
        {description ? (
          <p className="mt-4 max-w-xl text-sm leading-7 text-muted md:text-[15px]">{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </header>
  )
}
