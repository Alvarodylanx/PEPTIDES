interface PageHeroProps {
  badge?: string
  title: string
  highlight?: string
  subtitle?: string
  centered?: boolean
}

export default function PageHero({ badge, title, highlight, subtitle, centered = true }: PageHeroProps) {
  return (
    <section className="relative pt-32 pb-16 overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0 bg-[#020817]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-emerald-500/[0.04] rounded-full blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#020817]/40 via-transparent to-[#020817]" />
      </div>

      <div className={`relative max-w-4xl mx-auto px-6 ${centered ? 'text-center' : ''}`}>
        {badge && (
          <span className="glass-emerald text-emerald-400 text-xs font-semibold px-4 py-1.5 rounded-full inline-block mb-6 uppercase tracking-widest">
            {badge}
          </span>
        )}
        <h1 className="section-heading text-white mb-4">
          {title}{' '}
          {highlight && <span className="gradient-text">{highlight}</span>}
        </h1>
        {subtitle && <p className="section-sub max-w-2xl mx-auto">{subtitle}</p>}
      </div>
    </section>
  )
}
