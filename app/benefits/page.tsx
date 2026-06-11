import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import PageHero from '@/components/ui/PageHero'
import { ArrowRight } from 'lucide-react'

const BENEFITS = [
  {
    id: 'fat-loss',
    emoji: '🔥',
    title: 'Fat Loss & Metabolism',
    tagline: 'Burn fat. Keep muscle.',
    description: 'Peptides that target fat loss work by stimulating growth hormone release, which directly promotes lipolysis — the breakdown of stored fat for energy. Unlike stimulants that burn muscle alongside fat, these peptides preferentially target adipose tissue while preserving lean mass.',
    mechanisms: [
      'Stimulate GH-mediated lipolysis in adipose tissue',
      'Preserve lean muscle mass during caloric restriction',
      'Regulate appetite signalling via ghrelin pathways',
      'Improve insulin sensitivity and glucose metabolism',
    ],
    peptides: ['Sermorelin', 'CJC-1295', 'HGH Fragment 176-191', 'AOD-9604'],
    protocol: 'ENERGY+',
    slug: 'energy-plus',
    timeframe: '6–12 weeks for significant change',
  },
  {
    id: 'muscle',
    emoji: '💪',
    title: 'Muscle & Recovery',
    tagline: 'Repair faster. Train harder.',
    description: 'BPC-157 and TB-500 are the most studied tissue-repair peptides available. They accelerate healing at the cellular level by promoting angiogenesis (new blood vessel growth), activating growth factor receptors in damaged tissue, and reducing systemic inflammation.',
    mechanisms: [
      'Activate growth factor signalling (VEGF, EGF)',
      'Promote angiogenesis in healing tissue',
      'Reduce pro-inflammatory cytokine production',
      'Accelerate satellite cell activation in muscle',
    ],
    peptides: ['BPC-157', 'TB-500', 'IGF-1 LR3', 'Hexarelin'],
    protocol: 'RECOVER',
    slug: 'recover',
    timeframe: '1–3 weeks for acute soreness; 4–8 weeks for injury',
  },
  {
    id: 'energy',
    emoji: '⚡',
    title: 'Energy & Cognitive Focus',
    tagline: 'Think clearer. Perform longer.',
    description: 'Cognitive and energy-enhancing peptides work through the central nervous system to modulate neurotransmitter systems, promote neurogenesis, and reduce neuroinflammation. Semax and Selank in particular show remarkable neuroprotective effects.',
    mechanisms: [
      'Modulate BDNF and NGF for neuroplasticity',
      'Regulate dopamine and serotonin receptor sensitivity',
      'Reduce neuroinflammation and oxidative stress',
      'Enhance mitochondrial function in neurons',
    ],
    peptides: ['Semax', 'Selank', 'Dihexa', 'Noopept'],
    protocol: 'ENERGY+',
    slug: 'energy-plus',
    timeframe: '1–2 weeks for acute effects; 4–6 weeks for sustained improvement',
  },
  {
    id: 'anti-aging',
    emoji: '🌿',
    title: 'Anti-Aging & Longevity',
    tagline: 'Slow the clock at the cellular level.',
    description: 'Epithalon is the flagship anti-aging peptide. It activates telomerase — the enzyme that rebuilds telomeres, the protective caps at chromosome ends that shorten with each cell division. Longer telomeres are directly correlated with healthspan and reduced biological age.',
    mechanisms: [
      'Activate telomerase to maintain telomere length',
      'Regulate pineal gland melatonin production',
      'Modulate circadian rhythm and sleep architecture',
      'Stimulate cellular antioxidant defence systems',
    ],
    peptides: ['Epithalon', 'Thymosin Alpha-1', 'GHK-Cu', 'BPC-157'],
    protocol: 'LONGEVITY',
    slug: 'longevity',
    timeframe: '4–12 weeks per cycle; benefits compound over months',
  },
  {
    id: 'sleep',
    emoji: '🌙',
    title: 'Sleep & Mood',
    tagline: 'Deeper rest. Calmer mind.',
    description: 'Delta sleep-inducing peptide (DSIP) and Selank directly modulate GABAergic and serotonergic pathways to improve sleep quality and reduce anxiety without sedation or dependence. Users report deeper, more restorative sleep cycles and significantly reduced stress response.',
    mechanisms: [
      'Enhance slow-wave sleep (SWS) architecture',
      'Modulate GABA-A receptor sensitivity',
      'Regulate cortisol response to stress',
      'Support serotonin synthesis and receptor function',
    ],
    peptides: ['DSIP', 'Selank', 'Epithalon', 'CJC-1295'],
    protocol: 'LONGEVITY',
    slug: 'longevity',
    timeframe: '3–10 days for sleep; 2–4 weeks for mood stabilisation',
  },
  {
    id: 'immune',
    emoji: '🛡️',
    title: 'Immune & Longevity',
    tagline: 'A stronger, smarter immune system.',
    description: 'Thymosin Alpha-1 is one of the most powerful immune-modulating peptides known. Originally derived from the thymus gland, it activates T-cell differentiation and enhances the innate immune response. Combined with Epithalon, it creates a comprehensive immune and longevity stack.',
    mechanisms: [
      'Activate T-helper cell differentiation',
      'Stimulate natural killer (NK) cell activity',
      'Upregulate interferon-gamma production',
      'Enhance antigen presentation by dendritic cells',
    ],
    peptides: ['Thymosin Alpha-1', 'Epithalon', 'BPC-157', 'LL-37'],
    protocol: 'LONGEVITY',
    slug: 'longevity',
    timeframe: '2–6 weeks for measurable immune enhancement',
  },
]

export default function BenefitsPage() {
  return (
    <>
      <Header />
      <main className="bg-[#020817] min-h-screen">
        <PageHero
          badge="Benefits"
          title="Six dimensions of"
          highlight="optimal health"
          subtitle="Each benefit category is addressed by specific peptides with well-documented mechanisms. Here's the science."
        />

        {/* Anchor nav */}
        <div className="sticky top-16 z-30 bg-[#020817]/90 backdrop-blur-xl border-b border-white/5 py-3">
          <div className="max-w-7xl mx-auto px-6 overflow-x-auto">
            <div className="flex gap-2 min-w-max">
              {BENEFITS.map(b => (
                <a
                  key={b.id}
                  href={`#${b.id}`}
                  className="flex items-center gap-1.5 glass text-slate-400 hover:text-white text-xs px-3 py-1.5 rounded-full border border-white/6 hover:border-emerald-500/25 transition-all whitespace-nowrap"
                >
                  {b.emoji} {b.title.split(' ')[0]}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Benefit sections */}
        <div className="max-w-5xl mx-auto px-6">
          {BENEFITS.map((b, idx) => (
            <section
              key={b.id}
              id={b.id}
              className={`py-20 ${idx < BENEFITS.length - 1 ? 'border-b border-white/5' : ''}`}
            >
              <div className="grid lg:grid-cols-2 gap-12 items-start">
                {/* Left */}
                <div>
                  <div className="text-5xl mb-5">{b.emoji}</div>
                  <h2 className="text-white text-3xl font-extrabold mb-2">{b.title}</h2>
                  <p className="text-emerald-400 font-medium mb-5 italic">{b.tagline}</p>
                  <p className="text-slate-400 leading-relaxed mb-6">{b.description}</p>

                  <div className="glass rounded-2xl px-4 py-3 inline-flex items-center gap-2 text-slate-400 text-sm border border-white/6 mb-6">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                    Typical timeframe: <strong className="text-white ml-1">{b.timeframe}</strong>
                  </div>

                  <Link href={`/products/${b.slug}`} className="btn-primary text-sm block w-fit">
                    {b.protocol} Protocol <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Right */}
                <div className="space-y-4">
                  {/* Mechanisms */}
                  <div className="glass-card rounded-2xl p-5">
                    <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wide">How it works</h4>
                    <ul className="space-y-2.5">
                      {b.mechanisms.map((m, i) => (
                        <li key={i} className="flex items-start gap-3 text-slate-300 text-sm">
                          <span className="w-5 h-5 rounded-full bg-emerald-500/15 text-emerald-400 text-xs flex items-center justify-center flex-shrink-0 mt-0.5 font-bold">
                            {i + 1}
                          </span>
                          {m}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Peptides */}
                  <div className="glass-card rounded-2xl p-5">
                    <h4 className="text-white font-semibold text-sm mb-3 uppercase tracking-wide">Key peptides</h4>
                    <div className="flex flex-wrap gap-2">
                      {b.peptides.map(p => (
                        <span key={p} className="glass text-emerald-400 font-mono text-xs px-3 py-1.5 rounded-full border border-emerald-500/15">
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>

        {/* Bottom CTA */}
        <section className="py-16 border-t border-white/5">
          <div className="max-w-xl mx-auto px-6 text-center">
            <h2 className="text-white text-2xl font-bold mb-3">Not sure where to start?</h2>
            <p className="text-slate-400 mb-6">Take our 2-minute quiz and we'll match you to the right protocol.</p>
            <Link href="/quiz" className="btn-primary">
              Find My Protocol <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
