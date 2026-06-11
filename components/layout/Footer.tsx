import Link from 'next/link'
import { Dna, Mail, Phone } from 'lucide-react'

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
)
const XIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
)
const YoutubeIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
)

const PRODUCTS = [
  { label: 'RECOVER Protocol', href: '/products/recover' },
  { label: 'ENERGY+ Protocol', href: '/products/energy-plus' },
  { label: 'LONGEVITY Protocol', href: '/products/longevity' },
  { label: 'View All Protocols', href: '/products' },
]

const BENEFITS = [
  { label: 'Fat Loss',          href: '/benefits#fat-loss' },
  { label: 'Muscle & Recovery', href: '/benefits#muscle' },
  { label: 'Energy & Focus',    href: '/benefits#energy' },
  { label: 'Anti-Aging',        href: '/benefits#anti-aging' },
  { label: 'Sleep & Mood',      href: '/benefits#sleep' },
  { label: 'Immune Support',    href: '/benefits#immune' },
]

const SUPPORT = [
  { label: 'FAQ',                href: '/faq' },
  { label: 'How It Works',       href: '/how-it-works' },
  { label: 'Certificate of Analysis', href: '/coa' },
  { label: 'Shipping & Returns', href: '/shipping' },
  { label: 'Privacy Policy',     href: '/privacy' },
  { label: 'Terms of Service',   href: '/terms' },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-[#020817]">
      {/* Top glow */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">

          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center">
                <Dna className="w-5 h-5 text-white" strokeWidth={2} />
              </div>
              <span className="font-bold text-lg text-white">
                Peptide<span className="text-emerald-400">Wellness</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Advanced peptide therapies designed to help you look, feel, and live your best life.
              Backed by science. Trusted by you.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: <InstagramIcon />, href: '#' },
                { icon: <XIcon />,        href: '#' },
                { icon: <YoutubeIcon />,  href: '#' },
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  className="w-9 h-9 glass rounded-lg flex items-center justify-center text-slate-400 hover:text-emerald-400 hover:border-emerald-500/30 transition-all duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Protocols */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-widest">Protocols</h4>
            <ul className="space-y-3">
              {PRODUCTS.map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-slate-400 hover:text-emerald-400 text-sm transition-colors duration-200">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Benefits */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-widest">Benefits</h4>
            <ul className="space-y-3">
              {BENEFITS.map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-slate-400 hover:text-emerald-400 text-sm transition-colors duration-200">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support + contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-widest">Support</h4>
            <ul className="space-y-3 mb-7">
              {SUPPORT.map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-slate-400 hover:text-emerald-400 text-sm transition-colors duration-200">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="space-y-2 text-sm text-slate-500">
              <a href="mailto:support@peptidewellness.com" className="flex items-center gap-2 hover:text-slate-300 transition-colors">
                <Mail className="w-3.5 h-3.5" /> support@peptidewellness.com
              </a>
              <a href="tel:+18001234567" className="flex items-center gap-2 hover:text-slate-300 transition-colors">
                <Phone className="w-3.5 h-3.5" /> +1 (800) 123-4567
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="divider mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-xs">
            © {new Date().getFullYear()} PeptideWellness. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            {['cGMP Certified', 'Third-Party Tested', 'Secure Checkout', 'Discreet Shipping'].map(b => (
              <span key={b} className="glass text-slate-500 text-xs px-3 py-1 rounded-full border border-white/5">
                ✓ {b}
              </span>
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <p className="text-slate-700 text-xs mt-5 leading-relaxed">
          * These statements have not been evaluated by the Food and Drug Administration. This product is not
          intended to diagnose, treat, cure, or prevent any disease. Results may vary. For educational
          purposes only — consult a healthcare professional before beginning any supplement programme.
        </p>
      </div>
    </footer>
  )
}
