'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

interface AccordionItem {
  q: string
  a: string
}

export default function Accordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <div
          key={i}
          className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
            open === i
              ? 'glass-emerald border-emerald-500/25'
              : 'glass border-white/7 hover:border-white/12'
          }`}
        >
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
          >
            <span className={`font-semibold text-sm leading-snug ${open === i ? 'text-emerald-300' : 'text-white'}`}>
              {item.q}
            </span>
            <span className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
              open === i ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/5 text-slate-400'
            }`}>
              {open === i ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
            </span>
          </button>
          <div
            className={`overflow-hidden transition-all duration-300 ${open === i ? 'max-h-64' : 'max-h-0'}`}
          >
            <p className="px-6 pb-5 text-slate-400 text-sm leading-relaxed">{item.a}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
