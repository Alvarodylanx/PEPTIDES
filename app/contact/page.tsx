'use client'

import { useState } from 'react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import PageHero from '@/components/ui/PageHero'
import { Send, CheckCircle2, Mail, Phone, Clock } from 'lucide-react'

const SUBJECTS = [
  'General Enquiry',
  'Which Protocol Is Right for Me?',
  'Order Status / Shipping',
  'Returns & Refunds',
  'Certificate of Analysis',
  'Partnership / Wholesale',
  'Press & Media',
]

export default function ContactPage() {
  const [form, setForm]         = useState({ name: '', email: '', subject: SUBJECTS[0], message: '' })
  const [status, setStatus]     = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')

  function update(field: string, value: string) {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (res.ok) {
        setStatus('success')
        setFeedback(data.message)
        setForm({ name: '', email: '', subject: SUBJECTS[0], message: '' })
      } else {
        setStatus('error')
        setFeedback(data.error || 'Something went wrong.')
      }
    } catch {
      setStatus('error')
      setFeedback('Network error — please try again.')
    }
  }

  return (
    <>
      <Header />
      <main className="bg-[#020817] min-h-screen">
        <PageHero
          badge="Contact Us"
          title="We're here to"
          highlight="help"
          subtitle="Questions about protocols, orders, or the science behind our products? Reach out — our team responds within 24 hours."
        />

        <section className="max-w-5xl mx-auto px-6 py-12 pb-24">
          <div className="grid lg:grid-cols-3 gap-8">

            {/* Contact info sidebar */}
            <div className="space-y-4">
              {[
                { icon: <Mail className="w-5 h-5" />, label: 'Email', value: 'support@peptidewellness.com', href: 'mailto:support@peptidewellness.com' },
                { icon: <Phone className="w-5 h-5" />, label: 'Phone', value: '+1 (800) 123-4567', href: 'tel:+18001234567' },
                { icon: <Clock className="w-5 h-5" />, label: 'Response Time', value: 'Within 24 hours', href: null },
              ].map((item, i) => (
                <div key={i} className="glass-card rounded-2xl p-5 flex gap-4">
                  <div className="w-10 h-10 glass-emerald rounded-xl flex items-center justify-center text-emerald-400 flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-slate-500 text-xs mb-0.5">{item.label}</div>
                    {item.href ? (
                      <a href={item.href} className="text-white text-sm font-medium hover:text-emerald-400 transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      <div className="text-white text-sm font-medium">{item.value}</div>
                    )}
                  </div>
                </div>
              ))}

              <div className="glass rounded-2xl p-5 border border-emerald-500/15">
                <p className="text-slate-400 text-sm leading-relaxed">
                  <strong className="text-white block mb-1">Not sure which protocol to choose?</strong>
                  Take our 2-minute quiz for a personalised recommendation.
                </p>
                <a href="/quiz" className="text-emerald-400 text-sm font-medium hover:text-emerald-300 transition-colors mt-3 block">
                  Take the Quiz →
                </a>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              {status === 'success' ? (
                <div className="glass rounded-3xl p-10 text-center border border-emerald-500/20">
                  <CheckCircle2 className="w-14 h-14 text-emerald-400 mx-auto mb-5" />
                  <h3 className="text-white text-xl font-bold mb-3">Message received!</h3>
                  <p className="text-slate-400 leading-relaxed">{feedback}</p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="btn-outline text-sm mt-6"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="glass rounded-3xl p-7 border border-white/7 space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-slate-400 text-xs font-medium block mb-1.5">Full Name *</label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={e => update('name', e.target.value)}
                        required
                        placeholder="Jane Smith"
                        className="w-full glass rounded-xl px-4 py-3 text-white text-sm placeholder-slate-600 border border-white/8 focus:border-emerald-500/40 focus:outline-none focus:ring-2 focus:ring-emerald-500/10 transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-slate-400 text-xs font-medium block mb-1.5">Email Address *</label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={e => update('email', e.target.value)}
                        required
                        placeholder="jane@example.com"
                        className="w-full glass rounded-xl px-4 py-3 text-white text-sm placeholder-slate-600 border border-white/8 focus:border-emerald-500/40 focus:outline-none focus:ring-2 focus:ring-emerald-500/10 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-slate-400 text-xs font-medium block mb-1.5">Subject</label>
                    <select
                      value={form.subject}
                      onChange={e => update('subject', e.target.value)}
                      className="w-full glass rounded-xl px-4 py-3 text-white text-sm border border-white/8 focus:border-emerald-500/40 focus:outline-none focus:ring-2 focus:ring-emerald-500/10 transition-all bg-transparent appearance-none cursor-pointer"
                    >
                      {SUBJECTS.map(s => (
                        <option key={s} value={s} className="bg-slate-900">{s}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-slate-400 text-xs font-medium block mb-1.5">Message *</label>
                    <textarea
                      value={form.message}
                      onChange={e => update('message', e.target.value)}
                      required
                      rows={5}
                      placeholder="Tell us how we can help..."
                      className="w-full glass rounded-xl px-4 py-3 text-white text-sm placeholder-slate-600 border border-white/8 focus:border-emerald-500/40 focus:outline-none focus:ring-2 focus:ring-emerald-500/10 transition-all resize-none"
                    />
                  </div>

                  {status === 'error' && (
                    <p className="text-red-400 text-sm">{feedback}</p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="btn-primary w-full justify-center disabled:opacity-60"
                  >
                    {status === 'loading' ? (
                      <span className="flex items-center gap-2">
                        <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"/>
                        </svg>
                        Sending…
                      </span>
                    ) : (
                      <><Send className="w-4 h-4" /> Send Message</>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
