import Link from 'next/link'
import { MessageSquare, ClipboardList, Sparkles, ArrowRight } from 'lucide-react'

const STEPS = [
  {
    number: '01',
    icon: <MessageSquare className="w-7 h-7" />,
    title: 'Consult',
    description:
      'Answer a few simple questions about your health goals, lifestyle, and activity level. Takes under 2 minutes.',
  },
  {
    number: '02',
    icon: <ClipboardList className="w-7 h-7" />,
    title: 'Get Your Plan',
    description:
      'We build a personalised peptide protocol matched to your specific goals — no guesswork, no one-size-fits-all.',
  },
  {
    number: '03',
    icon: <Sparkles className="w-7 h-7" />,
    title: 'Start & Thrive',
    description:
      'Receive your protocols discreetly at your door. Begin your transformation and track real, measurable progress.',
  },
]

export default function ProcessFlow() {
  return (
    <section className="py-24 bg-[#040d1e] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-emerald-500/[0.025] rounded-full blur-[80px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="glass-emerald text-emerald-400 text-xs font-semibold px-4 py-1.5 rounded-full inline-block mb-5 uppercase tracking-widest">
            How It Works
          </span>
          <h2 className="section-heading text-white mb-4">
            Simple as <span className="gradient-text">one, two, three</span>
          </h2>
          <p className="section-sub max-w-xl mx-auto">
            Getting started takes less than 2 minutes. Your first protocol ships within 24 hours.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-6 relative mb-12">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-16 left-[20%] right-[20%] h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />

          {STEPS.map((step, i) => (
            <div key={i} className="relative flex flex-col items-center text-center group">
              {/* Step number */}
              <div className="relative mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-xl shadow-emerald-500/20 group-hover:shadow-emerald-500/35 transition-shadow duration-300 text-white">
                  {step.icon}
                </div>
                <span className="absolute -top-2 -right-2 w-6 h-6 glass rounded-full text-emerald-400 text-[0.65rem] font-extrabold flex items-center justify-center border border-emerald-500/20">
                  {i + 1}
                </span>
              </div>

              <span className="text-emerald-500/50 text-5xl font-black mb-3 select-none">{step.number}</span>
              <h3 className="text-white text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed max-w-xs">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/quiz" className="btn-primary">
            Start My Consult <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
