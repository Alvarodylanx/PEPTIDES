const BENEFITS = [
  {
    emoji: '🧬',
    title: 'Hormone Support',
    description:
      'Optimise growth hormone levels naturally. Improve body composition, energy, and overall hormonal balance without synthetic steroids.',
    tags: ['Sermorelin', 'CJC-1295'],
  },
  {
    emoji: '💪',
    title: 'Muscle & Recovery',
    description:
      'Accelerate muscle repair, reduce DOMS, and return to training faster. BPC-157 and TB-500 are proven tissue-repair agents.',
    tags: ['BPC-157', 'TB-500'],
  },
  {
    emoji: '⚖️',
    title: 'Weight Management',
    description:
      'Regulate appetite signalling, support fat oxidation, and preserve lean muscle during a caloric deficit.',
    tags: ['AOD-9604', 'HGH Frag'],
  },
  {
    emoji: '🧠',
    title: 'Brain & Focus',
    description:
      'Enhance cognitive function, memory formation, and mental clarity. Support neuroprotective pathways for long-term brain health.',
    tags: ['Semax', 'Selank'],
  },
  {
    emoji: '🌙',
    title: 'Sleep & Mood',
    description:
      'Improve sleep architecture, reduce anxiety, and stabilise mood. Peptides that modulate GABA and serotonin pathways.',
    tags: ['DSIP', 'Selank'],
  },
  {
    emoji: '🛡️',
    title: 'Immune & Longevity',
    description:
      'Support telomere integrity, enhance immune response, and activate cellular repair mechanisms for longer healthspan.',
    tags: ['Epithalon', 'Thymosin α1'],
  },
]

export default function BenefitGrid() {
  return (
    <section className="py-24 bg-[#020817]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="glass-emerald text-emerald-400 text-xs font-semibold px-4 py-1.5 rounded-full inline-block mb-5 uppercase tracking-widest">
            Benefits
          </span>
          <h2 className="section-heading text-white mb-4">
            One platform. <span className="gradient-text">Six dimensions</span> of health.
          </h2>
          <p className="section-sub max-w-xl mx-auto">
            Our protocols target the six pillars of modern wellness — each backed by peer-reviewed research.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {BENEFITS.map((b, i) => (
            <div
              key={i}
              className="glass-card rounded-3xl p-6 group"
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {b.emoji}
              </div>

              <h3 className="text-white font-bold text-lg mb-2">{b.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">{b.description}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {b.tags.map(tag => (
                  <span
                    key={tag}
                    className="glass text-emerald-400 text-xs font-mono px-2.5 py-1 rounded-full border border-emerald-500/15"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
