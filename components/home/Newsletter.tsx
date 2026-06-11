'use client'

import { useState } from 'react'
import { Send, CheckCircle2 } from 'lucide-react'

export default function Newsletter() {
  const [email, setEmail]       = useState('')
  const [status, setStatus]     = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage]   = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email) return
    setStatus('loading')
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await res.json()
      if (res.ok) {
        setStatus('success')
        setMessage(data.message || 'You\'re in! Check your inbox.')
        setEmail('')
      } else {
        setStatus('error')
        setMessage(data.error || 'Something went wrong.')
      }
    } catch {
      setStatus('error')
      setMessage('Network error — please try again.')
    }
  }

  return (
    <section className="relative py-24 bg-[#020817] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-950/20 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
      </div>

      <div className="relative max-w-xl mx-auto px-6 text-center">
        <span className="text-amber-400 text-2xl mb-5 block">🎁</span>
        <h2 className="section-heading text-white mb-3">
          Get <span className="gradient-text-gold">15% off</span> your first order
        </h2>
        <p className="section-sub mb-8">
          Join thousands who stay ahead with the latest peptide research, exclusive discounts, and protocol updates.
        </p>

        {status === 'success' ? (
          <div className="glass-emerald rounded-2xl p-6 flex items-center justify-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-400" />
            <span className="text-emerald-300 font-medium">{message}</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="flex-1 glass rounded-full px-5 py-3.5 text-white text-sm placeholder-slate-500 border border-white/10 focus:border-emerald-500/40 focus:outline-none focus:ring-2 focus:ring-emerald-500/15 transition-all"
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="btn-primary flex-shrink-0 text-sm disabled:opacity-60"
            >
              {status === 'loading' ? (
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                  </svg>
                  Subscribing…
                </span>
              ) : (
                <>Claim 15% Off <Send className="w-4 h-4" /></>
              )}
            </button>
          </form>
        )}

        {status === 'error' && (
          <p className="text-red-400 text-sm mt-3">{message}</p>
        )}

        <p className="text-slate-600 text-xs mt-4">
          No spam. Unsubscribe anytime. We respect your privacy.
        </p>
      </div>
    </section>
  )
}
