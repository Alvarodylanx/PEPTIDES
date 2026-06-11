'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Dna } from 'lucide-react'

const NAV = [
  { label: 'Products',     href: '/products' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'Benefits',     href: '/benefits' },
  { label: 'About',        href: '/about' },
  { label: 'Contact',      href: '/contact' },
]

export default function Header() {
  const [scrolled, setScrolled]   = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#020817]/90 backdrop-blur-2xl border-b border-white/5 py-3 shadow-2xl'
          : 'py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

        {/* ── Logo ──────────────────────────────────── */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/25 group-hover:shadow-emerald-500/40 transition-shadow">
            <Dna className="w-5 h-5 text-white" strokeWidth={2} />
          </div>
          <span className="font-bold text-lg text-white tracking-tight">
            Peptide<span className="text-emerald-400">Wellness</span>
          </span>
        </Link>

        {/* ── Desktop nav ──────────────────────────── */}
        <nav className="hidden md:flex items-center gap-7">
          {NAV.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className="text-slate-400 hover:text-white text-[0.875rem] font-medium transition-colors duration-200 hover:text-emerald-400"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* ── Desktop CTA ──────────────────────────── */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/quiz" className="btn-primary text-sm !py-2.5 !px-5">
            Find Your Protocol →
          </Link>
        </div>

        {/* ── Mobile toggle ────────────────────────── */}
        <button
          onClick={() => setMobileOpen(o => !o)}
          className="md:hidden w-9 h-9 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* ── Mobile menu ──────────────────────────────── */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-[#020817]/95 backdrop-blur-2xl border-t border-white/5 px-6 py-5">
          <nav className="flex flex-col gap-4 mb-5">
            {NAV.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="text-slate-300 hover:text-emerald-400 font-medium text-base transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/quiz"
            className="btn-primary text-sm block text-center"
            onClick={() => setMobileOpen(false)}
          >
            Find Your Protocol →
          </Link>
        </div>
      </div>
    </header>
  )
}
