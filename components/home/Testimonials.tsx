'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, Star, BadgeCheck } from 'lucide-react'

const TESTIMONIALS = [
  {
    name: 'Amanda R.',
    location: 'Florida, USA',
    initials: 'AR',
    goal: 'Fat Loss',
    rating: 5,
    content:
      "PeptideWellness helped me lose 18 pounds and keep it off. I have more energy than I've had in years! The personalised quiz made it so easy to find the right protocol.",
    result: '18 lbs lost in 3 months',
  },
  {
    name: 'Marcus T.',
    location: 'California, USA',
    initials: 'MT',
    goal: 'Muscle & Recovery',
    rating: 5,
    content:
      "After knee surgery I thought I'd never compete again. The RECOVER Protocol had me back in the gym in half the expected time. BPC-157 is genuinely remarkable.",
    result: 'Recovery time cut in half',
  },
  {
    name: 'Sarah K.',
    location: 'New York, USA',
    initials: 'SK',
    goal: 'Anti-Aging',
    rating: 5,
    content:
      "I'm 52 and I sleep better, think clearer, and have more stamina than I did at 40. The LONGEVITY Protocol has completely changed how I approach aging.",
    result: 'Noticeably more energy at 52',
  },
  {
    name: 'James P.',
    location: 'Texas, USA',
    initials: 'JP',
    goal: 'Energy & Focus',
    rating: 5,
    content:
      "Running a startup means I need to be sharp at 5am and sharp at midnight. ENERGY+ is the only thing that's made a real, sustained difference — not just a caffeine spike.",
    result: 'Consistent energy all day',
  },
]

export default function Testimonials() {
  const [index, setIndex] = useState(0)

  const prev = () => setIndex(i => (i === 0 ? TESTIMONIALS.length - 1 : i - 1))
  const next = () => setIndex(i => (i === TESTIMONIALS.length - 1 ? 0 : i + 1))

  const current = TESTIMONIALS[index]

  return (
    <section className="py-24 bg-[#040d1e] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-emerald-500/[0.025] rounded-full blur-[100px]" />
      </div>

      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="glass-emerald text-emerald-400 text-xs font-semibold px-4 py-1.5 rounded-full inline-block mb-5 uppercase tracking-widest">
            Testimonials
          </span>
          <h2 className="section-heading text-white mb-4">
            Real people. <span className="gradient-text">Real results.</span>
          </h2>
          <p className="section-sub">
            Thousands of customers have transformed their health with PeptideWellness protocols.
          </p>
        </div>

        {/* Carousel */}
        <div className="glass rounded-3xl p-8 md:p-10 border border-white/7 relative">
          {/* Quote mark */}
          <div className="text-emerald-500/20 text-8xl font-serif leading-none mb-4 select-none">&ldquo;</div>

          {/* Content */}
          <p className="text-slate-200 text-lg md:text-xl leading-relaxed mb-8 -mt-6">
            {current.content}
          </p>

          {/* Result badge */}
          <div className="inline-flex items-center gap-2 glass-emerald rounded-full px-4 py-2 mb-7">
            <span className="w-2 h-2 bg-emerald-400 rounded-full" />
            <span className="text-emerald-400 text-sm font-medium">{current.result}</span>
          </div>

          {/* Author */}
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-700 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                {current.initials}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-white font-semibold">{current.name}</span>
                  <BadgeCheck className="w-4 h-4 text-emerald-400" />
                </div>
                <span className="text-slate-500 text-sm">{current.location} · {current.goal}</span>
              </div>
            </div>

            <div className="flex gap-0.5">
              {[1,2,3,4,5].map(i => (
                <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
              ))}
            </div>
          </div>

          {/* Nav buttons */}
          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-3">
            <button
              onClick={prev}
              className="w-10 h-10 glass rounded-full flex items-center justify-center text-slate-400 hover:text-white border border-white/10 hover:border-emerald-500/30 transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex gap-1.5">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === index ? 'w-5 h-2 bg-emerald-400' : 'w-2 h-2 bg-slate-700 hover:bg-slate-500'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 glass rounded-full flex items-center justify-center text-slate-400 hover:text-white border border-white/10 hover:border-emerald-500/30 transition-all"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="text-center text-slate-600 text-xs mt-10">
          Results may vary. Testimonials are from verified customers. Individual results depend on personal health, diet, and adherence.
        </p>
      </div>
    </section>
  )
}
