'use client'

import { useState, useEffect } from 'react'
import { ShieldCheck } from 'lucide-react'

export default function AgeGate() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const confirmed = localStorage.getItem('pw_age_confirmed')
    if (!confirmed) setVisible(true)
  }, [])

  function confirm() {
    localStorage.setItem('pw_age_confirmed', '1')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-[#020817]/95 backdrop-blur-xl" />

      {/* Card */}
      <div className="relative glass rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl border border-white/10 animate-fade-up">
        <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/30">
          <ShieldCheck className="w-8 h-8 text-white" />
        </div>

        <h2 className="text-white text-2xl font-bold mb-2">Age Verification</h2>
        <p className="text-slate-400 text-sm leading-relaxed mb-7">
          In accordance with industry guidelines, access to this website is restricted to
          individuals <strong className="text-white">21 years of age or older.</strong>
        </p>

        <div className="space-y-3">
          <button onClick={confirm} className="btn-primary w-full justify-center text-sm">
            I am 21 or older — Enter Site
          </button>
          <p className="text-slate-600 text-xs">
            By entering you agree to our Terms of Service and Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  )
}
