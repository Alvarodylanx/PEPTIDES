import { ShieldCheck, FlaskConical, Award, Package, Lock, Leaf } from 'lucide-react'

const BADGES = [
  { icon: <ShieldCheck className="w-5 h-5" />, label: 'Clinically Informed' },
  { icon: <FlaskConical className="w-5 h-5" />, label: 'Science Backed' },
  { icon: <Award className="w-5 h-5" />, label: 'cGMP Certified' },
  { icon: <Leaf className="w-5 h-5" />, label: 'Third-Party Tested' },
  { icon: <Package className="w-5 h-5" />, label: 'Discreet Shipping' },
  { icon: <Lock className="w-5 h-5" />, label: 'Secure Checkout' },
]

export default function TrustBar() {
  return (
    <section className="relative py-10 border-y border-white/5 bg-[#040d1e]">
      {/* Top/bottom accent lines */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
          {BADGES.map(({ icon, label }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-2.5 group"
            >
              <div className="w-10 h-10 rounded-xl glass flex items-center justify-center text-emerald-400 group-hover:text-emerald-300 group-hover:border-emerald-500/30 transition-all duration-300">
                {icon}
              </div>
              <span className="text-slate-400 text-xs font-medium text-center leading-tight group-hover:text-slate-300 transition-colors">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
