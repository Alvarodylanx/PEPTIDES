'use client'

import { useState } from 'react'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { PRODUCTS } from '@/lib/products'
import { ArrowRight, CheckCircle2, ChevronLeft } from 'lucide-react'

const STEPS = [
  {
    id: 'goals',
    question: "What are your primary health goals?",
    sub: 'Select all that apply — we\'ll match you with the best protocol.',
    options: [
      { id: 'fat-loss',   emoji: '🔥', label: 'Fat Loss',         description: 'Support weight management and metabolism.' },
      { id: 'muscle',     emoji: '💪', label: 'Muscle & Recovery', description: 'Build lean muscle and improve recovery.' },
      { id: 'energy',     emoji: '⚡', label: 'Energy & Focus',    description: 'Boost energy, clarity, and performance.' },
      { id: 'anti-aging', emoji: '🌿', label: 'Anti-Aging',        description: 'Support longevity, skin health, and vitality.' },
    ],
  },
  {
    id: 'experience',
    question: 'What is your experience with peptides?',
    sub: 'This helps us calibrate the right starting dose.',
    options: [
      { id: 'beginner',     emoji: '🌱', label: 'New to peptides',     description: 'I\'ve never used peptide supplements before.' },
      { id: 'some',         emoji: '📚', label: 'Some experience',      description: 'I\'ve tried peptides before with some success.' },
      { id: 'experienced',  emoji: '🔬', label: 'Experienced user',     description: 'I\'ve used peptides regularly and know the science.' },
    ],
  },
  {
    id: 'priority',
    question: 'What matters most to you?',
    sub: 'Pick the outcome that would most improve your quality of life.',
    options: [
      { id: 'speed',    emoji: '⏱️', label: 'Fast results',       description: 'I want to see changes as quickly as possible.' },
      { id: 'longevity',emoji: '🕐', label: 'Long-term health',   description: 'I\'m playing the long game — health over decades.' },
      { id: 'daily',    emoji: '☀️', label: 'Daily performance',  description: 'I want to perform better every single day.' },
    ],
  },
]

const SLUG_MAP: Record<string, string> = {
  'fat-loss':   'energy-plus',
  'muscle':     'recover',
  'energy':     'energy-plus',
  'anti-aging': 'longevity',
}

export default function QuizPage() {
  const [step, setStep]         = useState(0)
  const [answers, setAnswers]   = useState<Record<string, string[]>>({})
  const [result, setResult]     = useState<string | null>(null)
  const [email, setEmail]       = useState('')
  const [submitted, setSubmitted] = useState(false)

  const current = STEPS[step]
  const isMulti = step === 0
  const selected = answers[current.id] ?? []

  function toggle(id: string) {
    const prev = answers[current.id] ?? []
    if (isMulti) {
      setAnswers(a => ({
        ...a,
        [current.id]: prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id],
      }))
    } else {
      setAnswers(a => ({ ...a, [current.id]: [id] }))
    }
  }

  function next() {
    if (step < STEPS.length - 1) {
      setStep(s => s + 1)
    } else {
      // Calculate recommendation
      const goals = answers['goals'] ?? []
      const scores: Record<string, number> = {}
      goals.forEach(g => {
        const slug = SLUG_MAP[g]
        if (slug) scores[slug] = (scores[slug] || 0) + 1
      })
      const top = Object.entries(scores).sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'recover'
      setResult(top)
    }
  }

  async function saveResult() {
    await fetch('/api/quiz', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ goals: answers['goals'] ?? [], email }),
    })
    setSubmitted(true)
  }

  const recommended = result ? PRODUCTS.find(p => p.slug === result) : null
  const progress = ((step) / STEPS.length) * 100

  return (
    <>
      <Header />
      <main className="bg-[#020817] min-h-screen pt-28 pb-20">
        <div className="max-w-2xl mx-auto px-6">

          {!result ? (
            <>
              {/* Progress */}
              <div className="mb-8">
                <div className="flex items-center justify-between text-slate-500 text-xs mb-2">
                  <span>Step {step + 1} of {STEPS.length}</span>
                  <span>{Math.round(progress)}% complete</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full transition-all duration-500"
                    style={{ width: `${progress + (100 / STEPS.length)}%` }}
                  />
                </div>
              </div>

              {/* Back */}
              {step > 0 && (
                <button
                  onClick={() => setStep(s => s - 1)}
                  className="flex items-center gap-1.5 text-slate-500 hover:text-slate-300 text-sm mb-5 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" /> Back
                </button>
              )}

              {/* Question */}
              <div className="mb-8">
                <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">{current.question}</h1>
                <p className="text-slate-400">{current.sub}</p>
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {current.options.map(opt => {
                  const isSelected = selected.includes(opt.id)
                  return (
                    <button
                      key={opt.id}
                      onClick={() => toggle(opt.id)}
                      className={`relative text-left p-5 rounded-2xl border transition-all duration-250 ${
                        isSelected
                          ? 'bg-emerald-500/10 border-emerald-500/40 shadow-lg shadow-emerald-500/10'
                          : 'glass border-white/7 hover:border-white/15 hover:bg-white/[0.03]'
                      }`}
                    >
                      {isSelected && (
                        <CheckCircle2 className="absolute top-3 right-3 w-4 h-4 text-emerald-400" />
                      )}
                      <div className="text-2xl mb-2">{opt.emoji}</div>
                      <div className={`font-semibold text-sm mb-1 ${isSelected ? 'text-emerald-300' : 'text-white'}`}>
                        {opt.label}
                      </div>
                      <div className="text-slate-500 text-xs leading-snug">{opt.description}</div>
                    </button>
                  )
                })}
              </div>

              <button
                onClick={next}
                disabled={selected.length === 0}
                className="btn-primary w-full justify-center disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
              >
                {step === STEPS.length - 1 ? 'Get My Recommendation' : 'Continue'} <ArrowRight className="w-4 h-4" />
              </button>
            </>
          ) : (
            /* Result */
            <div className="animate-fade-up">
              <div className="text-center mb-8">
                <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-3xl shadow-lg shadow-emerald-500/30">
                  {recommended?.emoji}
                </div>
                <span className="glass-emerald text-emerald-400 text-xs font-semibold px-4 py-1.5 rounded-full inline-block mb-4 uppercase tracking-widest">
                  Your Match
                </span>
                <h2 className="text-3xl font-extrabold text-white mb-2">{recommended?.name}</h2>
                <p className="text-slate-400 leading-relaxed mb-2 max-w-sm mx-auto">{recommended?.shortDescription}</p>
                <p className="text-emerald-400 font-medium italic">{recommended?.tagline}</p>
              </div>

              <div className="glass rounded-2xl p-6 mb-6">
                <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wide">Why this protocol fits you</h3>
                <ul className="space-y-2">
                  {recommended?.features.slice(0, 4).map(f => (
                    <li key={f} className="flex items-center gap-2.5 text-slate-300 text-sm">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" /> {f}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Email capture */}
              {!submitted ? (
                <div className="glass rounded-2xl p-6 mb-6 border border-amber-500/15">
                  <p className="text-white font-semibold mb-1">Get 15% off your first order</p>
                  <p className="text-slate-400 text-sm mb-4">Enter your email to save your results and unlock your discount.</p>
                  <div className="flex gap-2">
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="flex-1 glass rounded-full px-4 py-2.5 text-white text-sm placeholder-slate-600 border border-white/8 focus:border-emerald-500/40 focus:outline-none"
                    />
                    <button onClick={saveResult} className="btn-primary text-sm !py-2.5 !px-5 flex-shrink-0">
                      Save
                    </button>
                  </div>
                </div>
              ) : (
                <div className="glass-emerald rounded-2xl p-4 mb-6 text-center">
                  <span className="text-emerald-300 text-sm font-medium">✓ Saved! Your 15% code: <strong>WELCOME15</strong></span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3">
                <Link href={`/products/${recommended?.slug}`} className="btn-primary flex-1 justify-center text-sm">
                  View {recommended?.name} <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  onClick={() => { setStep(0); setAnswers({}); setResult(null); setSubmitted(false) }}
                  className="btn-outline text-sm"
                >
                  Retake
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
