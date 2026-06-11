'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

const GOALS = [
  {
    id: 'fat-loss',
    emoji: '🔥',
    label: 'Fat Loss',
    description: 'Support weight management and metabolism.',
    recommended: 'ENERGY+ Protocol',
    slug: 'energy-plus',
  },
  {
    id: 'muscle',
    emoji: '💪',
    label: 'Muscle & Recovery',
    description: 'Build lean muscle and improve recovery.',
    recommended: 'RECOVER Protocol',
    slug: 'recover',
  },
  {
    id: 'energy',
    emoji: '⚡',
    label: 'Energy & Focus',
    description: 'Boost energy, mental clarity, and performance.',
    recommended: 'ENERGY+ Protocol',
    slug: 'energy-plus',
  },
  {
    id: 'anti-aging',
    emoji: '🌿',
    label: 'Anti-Aging',
    description: 'Support longevity, skin health, and vitality.',
    recommended: 'LONGEVITY Protocol',
    slug: 'longevity',
  },
]

export default function QuizSection() {
  const [selected, setSelected] = useState<string[]>([])
  const [step, setStep]         = useState<'select' | 'result'>('select')

  function toggle(id: string) {
    setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }

  function getRecommendation() {
    if (selected.length === 0) return null
    const counts: Record<string, number> = {}
    GOALS.filter(g => selected.includes(g.id)).forEach(g => {
      counts[g.slug] = (counts[g.slug] || 0) + 1
    })
    const topSlug = Object.entries(counts).sort((a,b) => b[1]-a[1])[0][0]
    return GOALS.find(g => g.slug === topSlug)
  }

  const recommendation = getRecommendation()

  return (
    <section className="relative py-24 bg-[#020817] overflow-hidden">
      {/* BG accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-emerald-500/[0.03] rounded-full blur-[80px]" />
      </div>

      <div className="relative max-w-3xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="glass-emerald text-emerald-400 text-xs font-semibold px-4 py-1.5 rounded-full inline-block mb-5 uppercase tracking-widest">
            Personalised for You
          </span>
          <h2 className="section-heading text-white mb-4">
            What's your <span className="gradient-text">goal?</span>
          </h2>
          <p className="section-sub max-w-md mx-auto">
            Select everything that applies — we'll recommend the right protocol for you.
          </p>
        </div>

        {step === 'select' && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {GOALS.map(goal => {
                const isSelected = selected.includes(goal.id)
                return (
                  <button
                    key={goal.id}
                    onClick={() => toggle(goal.id)}
                    className={`relative text-left p-5 rounded-2xl border transition-all duration-300 ${
                      isSelected
                        ? 'bg-emerald-500/10 border-emerald-500/40 shadow-lg shadow-emerald-500/10'
                        : 'glass border-white/7 hover:border-white/15 hover:bg-white/[0.03]'
                    }`}
                  >
                    {/* Selected checkmark */}
                    {isSelected && (
                      <CheckCircle2 className="absolute top-4 right-4 w-5 h-5 text-emerald-400" />
                    )}

                    <div className="text-3xl mb-3">{goal.emoji}</div>
                    <h3 className={`font-bold text-base mb-1 ${isSelected ? 'text-emerald-300' : 'text-white'}`}>
                      {goal.label}
                    </h3>
                    <p className="text-slate-500 text-sm leading-snug">{goal.description}</p>
                  </button>
                )
              })}
            </div>

            <div className="text-center">
              <button
                onClick={() => selected.length > 0 && setStep('result')}
                disabled={selected.length === 0}
                className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
              >
                Get My Recommendation <ArrowRight className="w-4 h-4" />
              </button>
              {selected.length === 0 && (
                <p className="text-slate-600 text-xs mt-3">Select at least one goal to continue</p>
              )}
            </div>
          </>
        )}

        {step === 'result' && recommendation && (
          <div className="animate-fade-up">
            <div className="glass rounded-3xl p-8 border border-emerald-500/20 text-center mb-6">
              <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-3xl shadow-lg shadow-emerald-500/30">
                {GOALS.find(g => g.slug === recommendation.slug)?.emoji}
              </div>
              <p className="text-emerald-400 text-sm font-semibold uppercase tracking-widest mb-2">
                Recommended Protocol
              </p>
              <h3 className="text-3xl font-extrabold text-white mb-3">{recommendation.recommended}</h3>
              <p className="text-slate-400 leading-relaxed mb-7 max-w-sm mx-auto">
                Based on your goals, the {recommendation.recommended} is your ideal starting point.
                Clinically informed and third-party tested.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link href={`/products/${recommendation.slug}`} className="btn-primary">
                  Shop {recommendation.recommended} →
                </Link>
                <button
                  onClick={() => { setSelected([]); setStep('select') }}
                  className="btn-outline text-sm"
                >
                  Retake Quiz
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
