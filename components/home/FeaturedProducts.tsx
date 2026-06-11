import Link from 'next/link'
import { ArrowRight, Star } from 'lucide-react'

const PRODUCTS = [
  {
    slug:     'recover',
    emoji:    '🔋',
    badge:    'Best for Athletes',
    name:     'RECOVER Protocol',
    tagline:  'Repair. Rebuild. Return Stronger.',
    peptides: ['BPC-157', 'TB-500'],
    price:    89,
    rating:   4.9,
    reviews:  143,
    accent:   'emerald',
    features: [
      'Faster muscle recovery',
      'Reduced inflammation',
      'Enhanced joint health',
      'Improved performance',
    ],
    goals: ['Muscle & Recovery', 'Joint Health'],
  },
  {
    slug:     'energy-plus',
    emoji:    '⚡',
    badge:    'Most Popular',
    name:     'ENERGY+ Protocol',
    tagline:  'Sharper. Faster. Unstoppable.',
    peptides: ['Sermorelin', 'CJC-1295'],
    price:    99,
    rating:   4.9,
    reviews:  211,
    accent:   'amber',
    features: [
      'Enhanced energy levels',
      'Improved mental clarity',
      'Better fat metabolism',
      'Sustained stamina',
    ],
    goals: ['Fat Loss', 'Energy & Focus'],
  },
  {
    slug:     'longevity',
    emoji:    '🌿',
    badge:    'For Long-Term Health',
    name:     'LONGEVITY Protocol',
    tagline:  'Age Better. Live Longer.',
    peptides: ['Epithalon', 'BPC-157'],
    price:    109,
    rating:   4.8,
    reviews:  87,
    accent:   'violet',
    features: [
      'Cellular regeneration',
      'Improved sleep quality',
      'Telomere protection',
      'Skin & immune support',
    ],
    goals: ['Anti-Aging', 'Longevity'],
  },
]

const ACCENT_CLASSES: Record<string, { badge: string; tag: string; border: string; dot: string }> = {
  emerald: { badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20', tag: 'text-emerald-400', border: 'hover:border-emerald-500/30', dot: 'bg-emerald-400' },
  amber:   { badge: 'bg-amber-500/10 text-amber-400 border-amber-500/20',      tag: 'text-amber-400',   border: 'hover:border-amber-500/30',   dot: 'bg-amber-400'   },
  violet:  { badge: 'bg-violet-500/10 text-violet-400 border-violet-500/20',   tag: 'text-violet-400',  border: 'hover:border-violet-500/30',  dot: 'bg-violet-400'  },
}

export default function FeaturedProducts() {
  return (
    <section className="py-24 bg-[#040d1e]">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-14">
          <span className="glass-emerald text-emerald-400 text-xs font-semibold px-4 py-1.5 rounded-full inline-block mb-5 uppercase tracking-widest">
            Our Protocols
          </span>
          <h2 className="section-heading text-white mb-4">
            Precision peptides for <span className="gradient-text">every goal</span>
          </h2>
          <p className="section-sub max-w-xl mx-auto">
            Each protocol is formulated by our clinical advisory team, tested by independent labs,
            and shipped discreetly to your door.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {PRODUCTS.map(product => {
            const ac = ACCENT_CLASSES[product.accent]
            return (
              <div
                key={product.slug}
                className={`glass-card rounded-3xl overflow-hidden flex flex-col ${ac.border}`}
              >
                {/* Card top */}
                <div className="p-7 flex-1">
                  {/* Badge + emoji */}
                  <div className="flex items-start justify-between mb-6">
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${ac.badge}`}>
                      {product.badge}
                    </span>
                    <span className="text-3xl">{product.emoji}</span>
                  </div>

                  {/* Peptides */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {product.peptides.map(p => (
                      <span key={p} className={`glass text-xs font-mono px-2.5 py-1 rounded-full ${ac.tag}`}>
                        {p}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-white text-xl font-bold mb-1">{product.name}</h3>
                  <p className="text-slate-500 text-sm mb-5 italic">{product.tagline}</p>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-5">
                    <div className="flex gap-0.5">
                      {[1,2,3,4,5].map(i => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${i <= Math.round(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-700'}`}
                        />
                      ))}
                    </div>
                    <span className="text-slate-400 text-xs">{product.rating} ({product.reviews} reviews)</span>
                  </div>

                  {/* Goals */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {product.goals.map(g => (
                      <span key={g} className="glass text-slate-400 text-xs px-2.5 py-1 rounded-full">
                        {g}
                      </span>
                    ))}
                  </div>

                  {/* Features */}
                  <ul className="space-y-2">
                    {product.features.map(f => (
                      <li key={f} className="flex items-center gap-2.5 text-slate-300 text-sm">
                        <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${ac.dot}`} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card bottom */}
                <div className="p-7 pt-0 border-t border-white/5 mt-auto">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className="text-2xl font-bold text-white">${product.price}</span>
                      <span className="text-slate-500 text-sm ml-1">/ month</span>
                    </div>
                    <span className="text-emerald-400 text-xs font-medium">Free shipping</span>
                  </div>
                  <Link
                    href={`/products/${product.slug}`}
                    className="btn-primary w-full justify-center text-sm"
                  >
                    View Protocol <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>

        <div className="text-center">
          <Link href="/products" className="btn-outline text-sm">
            View All Protocols
          </Link>
        </div>
      </div>
    </section>
  )
}
