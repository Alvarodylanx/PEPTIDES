import Link from 'next/link'
import { ArrowRight, Play, Star } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">

      {/* ── Background ─────────────────────────────── */}
      <div className="absolute inset-0 bg-[#020817]">
        {/* Gradient orbs */}
        <div className="absolute top-0 left-1/4 w-[900px] h-[900px] bg-emerald-500/[0.04] rounded-full blur-[120px] -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-[700px] h-[700px] bg-blue-600/[0.04] rounded-full blur-[100px] translate-y-1/2" />
        <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-emerald-400/[0.03] rounded-full blur-[80px] -translate-y-1/2" />

        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />

        {/* Radial fade over grid at edges */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#020817]/60 via-transparent to-[#020817]/80" />
      </div>

      {/* ── Content ────────────────────────────────── */}
      <div className="relative max-w-7xl mx-auto px-6 pt-28 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div className="max-w-xl">
            {/* Live badge */}
            <div className="inline-flex items-center gap-2.5 glass-emerald rounded-full px-4 py-2 mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="text-emerald-400 text-sm font-medium tracking-wide">Advanced Peptide Science</span>
            </div>

            <h1 className="section-heading text-white mb-5">
              Smarter peptides.<br />
              <span className="gradient-text">Real results.</span>
            </h1>

            <p className="section-sub mb-9 max-w-md">
              Personalized, needle-free protocols backed by clinical research.
              Designed around your goals — whether that&#39;s fat loss, peak recovery, or longevity.
            </p>

            {/* Check list */}
            <ul className="flex flex-wrap gap-x-6 gap-y-2.5 mb-10">
              {['Needle-Free Delivery', 'Science-Backed Formulas', 'Personalized to You', 'cGMP Certified'].map(item => (
                <li key={item} className="flex items-center gap-2 text-slate-300 text-sm">
                  <svg className="w-4 h-4 text-emerald-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>

            {/* CTA row */}
            <div className="flex flex-wrap gap-3 mb-10">
              <Link href="/quiz" className="btn-primary">
                Find Your Protocol <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/how-it-works" className="btn-outline">
                <Play className="w-4 h-4 fill-current" /> See How It Works
              </Link>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-4">
              {/* Avatars */}
              <div className="flex -space-x-2.5">
                {['AM', 'JR', 'SK', 'TP'].map((initials, i) => (
                  <div
                    key={i}
                    className="w-9 h-9 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 border-2 border-[#020817] flex items-center justify-center text-white text-[0.65rem] font-bold"
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 mb-0.5">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  ))}
                  <span className="text-white font-semibold text-sm ml-1">4.9</span>
                </div>
                <p className="text-slate-500 text-xs">Trusted by 500+ customers</p>
              </div>
            </div>
          </div>

          {/* Right — hero card */}
          <div className="hidden lg:flex justify-center">
            <div className="relative">
              {/* Glow ring */}
              <div className="absolute inset-0 rounded-3xl bg-emerald-500/10 blur-3xl scale-110 animate-glow" />

              {/* Main card */}
              <div className="relative glass rounded-3xl p-8 w-[340px] animate-float border border-white/10 hover:border-emerald-500/25 transition-colors">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/30 text-2xl">
                    🧬
                  </div>
                  <span className="glass-emerald text-emerald-400 text-xs font-semibold px-3 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>

                <h3 className="text-white text-xl font-bold mb-1">RECOVER Protocol</h3>
                <p className="text-slate-500 text-sm mb-5">BPC-157 · TB-500</p>

                {/* Features */}
                <ul className="space-y-2.5 mb-6">
                  {['Faster Muscle Recovery', 'Reduced Inflammation', 'Improved Performance', 'Enhanced Joint Health'].map(f => (
                    <li key={f} className="flex items-center gap-2.5 text-slate-300 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* Price + CTA */}
                <div className="flex items-center justify-between pt-5 border-t border-white/6">
                  <div>
                    <span className="text-2xl font-bold text-white">$89</span>
                    <span className="text-slate-500 text-sm ml-1">/ month</span>
                  </div>
                  <Link href="/products/recover" className="btn-primary !text-xs !py-2.5 !px-5">
                    Shop Now
                  </Link>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -right-6 glass border border-amber-500/20 rounded-2xl px-3.5 py-2.5 shadow-xl">
                <span className="text-amber-400 text-xs font-semibold">✓ cGMP Certified</span>
              </div>
              <div className="absolute -bottom-4 -left-6 glass border border-emerald-500/20 rounded-2xl px-3.5 py-2.5 shadow-xl">
                <span className="text-emerald-400 text-xs font-semibold">🔬 Third-Party Tested</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Scroll indicator ───────────────────────── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-40">
        <span className="text-slate-500 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-slate-500 to-transparent" />
      </div>
    </section>
  )
}
