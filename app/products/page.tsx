'use client'

import { useState } from 'react'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import PageHero from '@/components/ui/PageHero'
import { PRODUCTS } from '@/lib/products'
import { ArrowRight, Star } from 'lucide-react'

const FILTERS = ['All', 'Fat Loss', 'Muscle & Recovery', 'Energy & Focus', 'Anti-Aging', 'Cognitive', 'Sexual Health']

const ACCENT: Record<string, { tag: string; dot: string; border: string; badge: string }> = {
  emerald: { tag: 'text-emerald-400 border-emerald-500/20', dot: 'bg-emerald-400', border: 'hover:border-emerald-500/30', badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
  amber:   { tag: 'text-amber-400 border-amber-500/20',     dot: 'bg-amber-400',   border: 'hover:border-amber-500/30',   badge: 'bg-amber-500/10 text-amber-400 border-amber-500/20'   },
  violet:  { tag: 'text-violet-400 border-violet-500/20',   dot: 'bg-violet-400',  border: 'hover:border-violet-500/30',  badge: 'bg-violet-500/10 text-violet-400 border-violet-500/20'  },
}

const IMAGE_GRADIENTS: Record<string, string> = {
  emerald: 'linear-gradient(135deg, #020d19 0%, #011c12 55%, #023d26 100%)',
  amber:   'linear-gradient(135deg, #020d19 0%, #1a0c00 55%, #3d1700 100%)',
  violet:  'linear-gradient(135deg, #020d19 0%, #0d0720 55%, #1e0b45 100%)',
}

const HEX_COLORS: Record<string, string> = {
  emerald: '#10b981',
  amber:   '#f59e0b',
  violet:  '#8b5cf6',
}

function ProductImage({ accent, emoji, dose, slug }: { accent: string; emoji: string; dose?: string; slug: string }) {
  return (
    <div className="relative h-48 overflow-hidden" style={{ background: IMAGE_GRADIENTS[accent] }}>
      {/* Hexagonal molecular pattern */}
      <svg
        className="absolute inset-0 w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        style={{ opacity: 0.07 }}
      >
        <defs>
          <pattern id={`hex-${slug}`} x="0" y="0" width="56" height="48" patternUnits="userSpaceOnUse">
            <polygon
              points="28,2 54,16 54,32 28,46 2,32 2,16"
              fill="none"
              stroke={HEX_COLORS[accent]}
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#hex-${slug})`} />
      </svg>

      {/* Radial glow */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 60% 50% at 50% 50%, ${HEX_COLORS[accent]}22 0%, transparent 70%)`,
        }}
      />

      {/* Dose badge */}
      {dose && (
        <div className="absolute top-3 right-3 backdrop-blur-sm bg-black/40 text-white/60 text-xs font-mono px-2.5 py-1 rounded-full border border-white/10">
          {dose}
        </div>
      )}

      {/* Emoji */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-6xl" style={{ opacity: 0.55, filter: 'drop-shadow(0 0 24px rgba(255,255,255,0.15))' }}>
          {emoji}
        </span>
      </div>

      {/* Bottom fade into card */}
      <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-[#081322]/90 to-transparent" />
    </div>
  )
}

export default function ProductsPage() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.goals.some(g => g.toLowerCase().includes(active.toLowerCase())))

  return (
    <>
      <Header />
      <main className="bg-[#020817] min-h-screen">
        <PageHero
          badge="Our Products"
          title="Research-grade"
          highlight="peptides"
          subtitle="25+ clinically researched peptides and bioactive compounds — third-party tested and formulated for performance, recovery, and longevity."
        />

        {/* Filter tabs */}
        <div className="max-w-7xl mx-auto px-6 pb-6">
          <div className="flex flex-wrap gap-2 justify-center">
            {FILTERS.map(f => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 border ${
                  active === f
                    ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35'
                    : 'glass text-slate-400 border-white/7 hover:text-white hover:border-white/15'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Product grid */}
        <section className="max-w-7xl mx-auto px-6 py-10 pb-24">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(product => {
              const ac = ACCENT[product.accent]
              return (
                <div key={product.slug} className={`glass-card rounded-3xl overflow-hidden flex flex-col ${ac.border} transition-all duration-300`}>
                  {/* Visual image header */}
                  <ProductImage
                    accent={product.accent}
                    emoji={product.emoji}
                    dose={product.dose}
                    slug={product.slug}
                  />

                  <div className="p-6 flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${ac.badge}`}>
                        {product.badge}
                      </span>
                      <div className="flex gap-0.5 mt-0.5">
                        {[1,2,3,4,5].map(i => (
                          <Star key={i} className="w-3 h-3 text-amber-400 fill-amber-400" />
                        ))}
                      </div>
                    </div>

                    <h3 className="text-white text-xl font-bold mb-1">{product.name}</h3>
                    <p className="text-slate-500 text-sm mb-4 italic leading-snug">{product.tagline}</p>

                    <ul className="space-y-2 mb-5">
                      {product.features.slice(0, 4).map(f => (
                        <li key={f} className="flex items-center gap-2.5 text-slate-300 text-sm">
                          <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${ac.dot}`} />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-6 pt-0 border-t border-white/5">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-2xl font-bold text-white">${product.price}</span>
                        {product.dose ? (
                          <span className="text-slate-500 text-xs">per vial</span>
                        ) : (
                          <span className="text-slate-500 text-sm">/ month</span>
                        )}
                      </div>
                      <span className="text-emerald-400 text-xs font-medium">Free shipping</span>
                    </div>
                    <Link href={`/products/${product.slug}`} className="btn-primary w-full justify-center text-sm">
                      View Details <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-slate-500">No products match this filter.</p>
              <button onClick={() => setActive('All')} className="btn-outline text-sm mt-4">
                Show All Products
              </button>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  )
}
