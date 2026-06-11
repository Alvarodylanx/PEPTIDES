import { notFound } from 'next/navigation'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Accordion from '@/components/ui/Accordion'
import { PRODUCTS, getProduct } from '@/lib/products'
import { ArrowRight, Star, BadgeCheck, ShieldCheck, Package, FlaskConical } from 'lucide-react'

export function generateStaticParams() {
  return PRODUCTS.map(p => ({ slug: p.slug }))
}

const ACCENT: Record<string, { glow: string; border: string; badge: string; tag: string; dot: string; btn: string }> = {
  emerald: {
    glow: 'bg-emerald-500/10',
    border: 'border-emerald-500/25',
    badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    tag: 'text-emerald-400 border-emerald-500/20',
    dot: 'bg-emerald-400',
    btn: 'btn-primary',
  },
  amber: {
    glow: 'bg-amber-500/10',
    border: 'border-amber-500/25',
    badge: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    tag: 'text-amber-400 border-amber-500/20',
    dot: 'bg-amber-400',
    btn: 'btn-primary',
  },
  violet: {
    glow: 'bg-violet-500/10',
    border: 'border-violet-500/25',
    badge: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
    tag: 'text-violet-400 border-violet-500/20',
    dot: 'bg-violet-400',
    btn: 'btn-primary',
  },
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

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) notFound()

  const ac = ACCENT[product.accent]
  const hexColor = HEX_COLORS[product.accent]

  return (
    <>
      <Header />
      <main className="bg-[#020817] min-h-screen">

        {/* Hero */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          <div className="absolute inset-0">
            <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] ${ac.glow} rounded-full blur-[100px]`} />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#020817]" />
          </div>

          <div className="relative max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left */}
              <div>
                <Link href="/products" className="text-slate-500 hover:text-slate-300 text-sm mb-6 inline-flex items-center gap-1.5 transition-colors">
                  ← All Products
                </Link>

                <div className="flex flex-wrap gap-2 mb-5">
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${ac.badge}`}>
                    {product.badge}
                  </span>
                  {product.goals.map(g => (
                    <span key={g} className="glass text-slate-400 text-xs px-3 py-1 rounded-full border border-white/8">
                      {g}
                    </span>
                  ))}
                </div>

                <div className="text-5xl mb-4">{product.emoji}</div>
                <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-2">
                  {product.name}
                </h1>
                {product.dose && (
                  <p className="text-slate-500 text-sm font-mono mb-2">{product.dose} per vial</p>
                )}
                <p className="text-emerald-400 text-lg font-medium mb-4">{product.tagline}</p>
                <p className="text-slate-400 leading-relaxed mb-8 max-w-lg">{product.shortDescription}</p>

                {/* Compound chips — only show for protocols with defined peptides */}
                {product.peptides && product.peptides.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-8">
                    {product.peptides.map(p => (
                      <span key={p.name} className={`glass font-mono text-sm px-4 py-2 rounded-full border ${ac.tag}`}>
                        {p.name}
                      </span>
                    ))}
                  </div>
                )}

                {/* Price + CTA */}
                <div className="flex items-center gap-6 mb-6">
                  <div>
                    <span className="text-4xl font-bold text-white">${product.price}</span>
                    {product.dose ? (
                      <span className="text-slate-500 text-sm ml-1">per vial</span>
                    ) : (
                      <span className="text-slate-500 ml-1">/ month</span>
                    )}
                  </div>
                  <Link href="/quiz" className={`${ac.btn} text-sm`}>
                    Add to Plan <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Trust row */}
                <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                  {['cGMP Certified', 'Third-Party Tested', 'Free Shipping', 'Research Grade'].map(t => (
                    <span key={t} className="flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right: visual card */}
              <div className="hidden lg:block">
                <div className={`rounded-3xl overflow-hidden border ${ac.border} animate-float`}>
                  {/* Product visual */}
                  <div className="relative h-52" style={{ background: IMAGE_GRADIENTS[product.accent] }}>
                    <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.08 }}>
                      <defs>
                        <pattern id="hex-detail" x="0" y="0" width="56" height="48" patternUnits="userSpaceOnUse">
                          <polygon points="28,2 54,16 54,32 28,46 2,32 2,16" fill="none" stroke={hexColor} strokeWidth="1" />
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#hex-detail)" />
                    </svg>
                    <div
                      className="absolute inset-0"
                      style={{ background: `radial-gradient(ellipse 60% 50% at 50% 50%, ${hexColor}22 0%, transparent 70%)` }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-8xl" style={{ opacity: 0.5, filter: 'drop-shadow(0 0 32px rgba(255,255,255,0.15))' }}>
                        {product.emoji}
                      </span>
                    </div>
                    <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-[#081322] to-transparent" />
                  </div>

                  {/* Feature list */}
                  <div className="glass p-8">
                    <h3 className="text-white font-bold text-lg mb-5">What&apos;s included</h3>
                    <ul className="space-y-3 mb-7">
                      {product.features.map(f => (
                        <li key={f} className="flex items-center gap-3 text-slate-300 text-sm">
                          <span className={`w-2 h-2 rounded-full flex-shrink-0 ${ac.dot}`} />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <div className="pt-5 border-t border-white/6 flex flex-col gap-2">
                      <div className="flex items-center gap-2 text-slate-400 text-xs">
                        <Package className="w-4 h-4 text-emerald-400" /> Discreet packaging · fast dispatch
                      </div>
                      <div className="flex items-center gap-2 text-slate-400 text-xs">
                        <FlaskConical className="w-4 h-4 text-emerald-400" /> Certificate of Analysis included
                      </div>
                      <div className="flex items-center gap-2 text-slate-400 text-xs">
                        <BadgeCheck className="w-4 h-4 text-emerald-400" /> 30-day satisfaction guarantee
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="divider" />

        {/* Full description */}
        {product.fullDescription && (
          <>
            <section className="max-w-4xl mx-auto px-6 py-16">
              <h2 className="text-white text-2xl font-bold mb-4">About this product</h2>
              <p className="text-slate-400 leading-relaxed text-base">{product.fullDescription}</p>
            </section>
            <div className="divider" />
          </>
        )}

        {/* Short description for individual peptides */}
        {!product.fullDescription && (
          <>
            <section className="max-w-4xl mx-auto px-6 py-16">
              <h2 className="text-white text-2xl font-bold mb-4">About this product</h2>
              <p className="text-slate-400 leading-relaxed text-base">{product.shortDescription}</p>
            </section>
            <div className="divider" />
          </>
        )}

        {/* Active compounds (protocols only) */}
        {product.peptides && product.peptides.length > 0 && (
          <>
            <section className="max-w-7xl mx-auto px-6 py-16">
              <h2 className="text-white text-2xl font-bold mb-8">Active compounds</h2>
              <div className="grid md:grid-cols-2 gap-5">
                {product.peptides.map(p => (
                  <div key={p.name} className={`glass-card rounded-2xl p-6 border ${ac.border}`}>
                    <span className={`font-mono font-bold text-lg ${ac.tag.split(' ')[0]} mb-3 block`}>{p.name}</span>
                    <p className="text-slate-400 text-sm leading-relaxed mb-4">{p.description}</p>
                    <div className="glass rounded-lg px-3 py-2 inline-block">
                      <span className="text-slate-500 text-xs">Daily dose: </span>
                      <span className="text-white text-xs font-medium">{p.dose}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
            <div className="divider" />
          </>
        )}

        {/* How it works (protocols only) */}
        {product.howItWorks && product.howItWorks.length > 0 && (
          <>
            <section className="max-w-7xl mx-auto px-6 py-16">
              <h2 className="text-white text-2xl font-bold mb-10">How it works</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {product.howItWorks.map((step, i) => (
                  <div key={i} className="glass-card rounded-2xl p-6">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm mb-4 bg-gradient-to-br from-emerald-400 to-emerald-600">
                      {i + 1}
                    </div>
                    <h3 className="text-white font-semibold mb-2">{step.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{step.body}</p>
                  </div>
                ))}
              </div>
            </section>
            <div className="divider" />
          </>
        )}

        {/* Reviews */}
        {product.reviews && product.reviews.length > 0 && (
          <>
            <section className="max-w-7xl mx-auto px-6 py-16">
              <div className="flex items-center gap-3 mb-8">
                <h2 className="text-white text-2xl font-bold">Customer reviews</h2>
                <span className="glass text-slate-400 text-sm px-3 py-1 rounded-full">
                  {product.reviews.length} verified
                </span>
              </div>
              <div className="grid md:grid-cols-3 gap-5">
                {product.reviews.map((r, i) => (
                  <div key={i} className="glass-card rounded-2xl p-6">
                    <div className="flex items-center gap-2 mb-3">
                      {[1,2,3,4,5].map(j => (
                        <Star key={j} className={`w-3.5 h-3.5 ${j <= r.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-700'}`} />
                      ))}
                    </div>
                    <p className="text-slate-300 text-sm leading-relaxed mb-4">&ldquo;{r.content}&rdquo;</p>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-xs font-bold bg-gradient-to-br from-emerald-500 to-emerald-700">
                        {r.initials}
                      </div>
                      <div>
                        <div className="flex items-center gap-1">
                          <span className="text-white text-xs font-semibold">{r.name}</span>
                          <BadgeCheck className="w-3.5 h-3.5 text-emerald-400" />
                        </div>
                        <span className="text-slate-500 text-xs">{r.location} · {r.goal}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
            <div className="divider" />
          </>
        )}

        {/* FAQ */}
        {product.faqs && product.faqs.length > 0 && (
          <>
            <section className="max-w-3xl mx-auto px-6 py-16">
              <h2 className="text-white text-2xl font-bold mb-8">Frequently asked questions</h2>
              <Accordion items={product.faqs} />
            </section>
            <div className="divider" />
          </>
        )}

        {/* Bottom CTA */}
        <section className="py-16 border-t border-white/5">
          <div className="max-w-xl mx-auto px-6 text-center">
            <h2 className="text-white text-2xl font-bold mb-3">Ready to start?</h2>
            <p className="text-slate-400 mb-6">Not sure which product is right for you? Take our 2-minute quiz.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/quiz" className="btn-primary">Take the Quiz →</Link>
              <Link href="/contact" className="btn-outline text-sm">Talk to an Advisor</Link>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
