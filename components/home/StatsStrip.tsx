'use client'

import { useEffect, useRef, useState } from 'react'

const STATS = [
  { value: 500,  suffix: '+', label: 'Happy Customers' },
  { value: 4.9,  suffix: '/5', label: 'Average Rating',   decimal: true },
  { value: 3,    suffix: '+',  label: 'Years of Research' },
  { value: 98,   suffix: '%',  label: 'Satisfaction Rate' },
]

function Counter({ target, suffix, decimal }: { target: number; suffix: string; decimal?: boolean }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const duration = 1800
          const steps = 60
          const increment = target / steps
          let current = 0
          const timer = setInterval(() => {
            current += increment
            if (current >= target) { current = target; clearInterval(timer) }
            setCount(decimal ? parseFloat(current.toFixed(1)) : Math.floor(current))
          }, duration / steps)
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target, decimal])

  return (
    <div ref={ref} className="tabular-nums">
      {decimal ? count.toFixed(1) : count}{suffix}
    </div>
  )
}

export default function StatsStrip() {
  return (
    <section className="py-14 bg-[#040d1e]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {STATS.map(stat => (
            <div key={stat.label} className="text-center group">
              <div className="text-3xl md:text-4xl font-extrabold gradient-text mb-1">
                <Counter target={stat.value} suffix={stat.suffix} decimal={stat.decimal} />
              </div>
              <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
