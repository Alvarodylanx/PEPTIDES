import { Dna, Zap, TrendingUp } from 'lucide-react'

const STEPS = [
  {
    icon: <Dna className="w-6 h-6" />,
    title: 'Peptides are amino acid chains',
    body: 'Short sequences of amino acids — the same building blocks as proteins — that your body naturally produces to regulate biological processes.',
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'They act as biological messengers',
    body: 'Peptides bind to specific cell receptors and trigger targeted responses: stimulating HGH release, reducing inflammation, or accelerating tissue repair.',
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: 'Levels decline with age',
    body: 'After 30, peptide and growth hormone output drops by ~15% per decade. Supplementing precisely restores optimal signalling without synthetic hormones.',
  },
]

export default function EducationSection() {
  return (
    <section className="relative py-24 bg-[#020817] overflow-hidden">
      {/* Accent blobs */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/[0.03] rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left: visual */}
          <div className="relative flex justify-center order-2 lg:order-1">
            <div className="relative w-72 h-72">
              {/* Spinning ring */}
              <div className="absolute inset-0 rounded-full border border-emerald-500/10 animate-spin-slow" />
              <div className="absolute inset-4 rounded-full border border-emerald-500/15 animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '15s' }} />
              <div className="absolute inset-8 rounded-full border border-emerald-500/20 animate-spin-slow" style={{ animationDuration: '10s' }} />

              {/* Center */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-28 h-28 rounded-3xl bg-gradient-to-br from-emerald-400 to-emerald-700 flex items-center justify-center text-5xl shadow-2xl shadow-emerald-500/30 animate-glow">
                  🧬
                </div>
              </div>

              {/* Orbital dots */}
              {[0, 60, 120, 180, 240, 300].map((deg, i) => (
                <div
                  key={i}
                  className="absolute w-3 h-3 rounded-full bg-emerald-500/60 top-1/2 left-1/2"
                  style={{
                    transform: `rotate(${deg}deg) translateX(130px) rotate(-${deg}deg)`,
                    marginTop: -6,
                    marginLeft: -6,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Right: content */}
          <div className="order-1 lg:order-2">
            <span className="glass-emerald text-emerald-400 text-xs font-semibold px-4 py-1.5 rounded-full inline-block mb-5 uppercase tracking-widest">
              The Science
            </span>
            <h2 className="section-heading text-white mb-4">
              What are <span className="gradient-text">peptides?</span>
            </h2>
            <p className="section-sub mb-10">
              Peptides are short chains of amino acids that communicate with your cells for optimal function.
              Think of them as precision-guided biological signals.
            </p>

            <div className="space-y-7">
              {STEPS.map((step, i) => (
                <div key={i} className="flex gap-5">
                  <div className="flex-shrink-0 w-11 h-11 rounded-xl glass-emerald flex items-center justify-center text-emerald-400">
                    {step.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1.5">{step.title}</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">{step.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
