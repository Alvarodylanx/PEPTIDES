import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import PageHero from '@/components/ui/PageHero'
import { ArrowRight, Dna, ShieldCheck, FlaskConical, Heart } from 'lucide-react'

const VALUES = [
  {
    icon: <FlaskConical className="w-6 h-6" />,
    title: 'Science First',
    description: 'Every peptide in our protocols has peer-reviewed research supporting its mechanism and efficacy. We never recommend a compound based on anecdote alone.',
  },
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    title: 'Radical Transparency',
    description: 'Every batch has a Certificate of Analysis. You can verify exactly what you\'re getting — peptide identity, purity percentage, and absence of contaminants.',
  },
  {
    icon: <Dna className="w-6 h-6" />,
    title: 'Accessibility',
    description: 'Cutting-edge peptide science shouldn\'t require expensive clinics or prescriptions. We make research-grade protocols accessible to anyone committed to their health.',
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: 'Customer Outcomes',
    description: 'We succeed only when you do. Our support team includes people with backgrounds in nutrition, biochemistry, and exercise science — not just customer service agents.',
  },
]

const TEAM = [
  {
    initials: 'DR',
    name: 'Dr. Rachel Chen',
    role: 'Chief Scientific Officer',
    bio: 'PhD in Biochemistry from Johns Hopkins. 15 years of peptide research experience. Former research lead at a longevity biotech firm.',
  },
  {
    initials: 'MT',
    name: 'Michael Torres',
    role: 'Head of Formulation',
    bio: 'MS in Pharmaceutical Sciences. Pioneered sublingual peptide delivery systems at two major nutraceutical companies before joining PeptideWellness.',
  },
  {
    initials: 'SA',
    name: 'Dr. Sophia Adler',
    role: 'Clinical Advisory Lead',
    bio: 'MD with specialty in anti-aging medicine and sports performance. Works with elite athletes and executives on personalised longevity protocols.',
  },
  {
    initials: 'JK',
    name: 'James Kim',
    role: 'Quality & Compliance',
    bio: 'Former FDA quality systems specialist. Oversees our cGMP certification, third-party testing programme, and all compliance documentation.',
  },
]

const MILESTONES = [
  { year: '2021', text: 'PeptideWellness founded after 3 years of R&D on non-injectable peptide delivery' },
  { year: '2022', text: 'First cGMP certification achieved; RECOVER Protocol launched' },
  { year: '2023', text: 'ENERGY+ and LONGEVITY protocols launched; 1,000+ customers' },
  { year: '2024', text: 'Third-party testing programme expanded; 4.9-star average maintained across 500+ reviews' },
  { year: '2025', text: 'New personalised quiz engine launched; AI-assisted protocol matching' },
]

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="bg-[#020817] min-h-screen">
        <PageHero
          badge="Our Story"
          title="Built by scientists."
          highlight="For everyone."
          subtitle="PeptideWellness was founded on a simple premise: the most powerful tools in longevity science shouldn't require a clinic visit or an injection."
        />

        {/* Mission */}
        <section className="max-w-4xl mx-auto px-6 py-16">
          <div className="glass rounded-3xl p-8 md:p-10 border border-emerald-500/15">
            <h2 className="text-white text-2xl font-bold mb-5">Our mission</h2>
            <p className="text-slate-300 text-lg leading-relaxed mb-4">
              For decades, peptide therapy was the exclusive domain of anti-aging clinics charging thousands per month
              and requiring regular needle injections. The science was sound — the access wasn&apos;t.
            </p>
            <p className="text-slate-400 leading-relaxed mb-4">
              We spent three years developing sublingual and oral formulations that preserve the bioavailability of
              research-grade peptides without any needles. The result: the same compounds used by elite biohackers and
              longevity physicians, available to anyone, shipped to your door.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Every protocol we sell is built on peer-reviewed research, manufactured in a cGMP-certified facility,
              and tested by an independent laboratory before it ships. We publish every Certificate of Analysis.
              That&apos;s our promise.
            </p>
          </div>
        </section>

        <div className="divider" />

        {/* Values */}
        <section className="max-w-5xl mx-auto px-6 py-16">
          <h2 className="text-white text-2xl font-bold mb-10 text-center">What we stand for</h2>
          <div className="grid sm:grid-cols-2 gap-5">
            {VALUES.map((v, i) => (
              <div key={i} className="glass-card rounded-2xl p-6 flex gap-5">
                <div className="w-11 h-11 glass-emerald rounded-xl flex items-center justify-center text-emerald-400 flex-shrink-0">
                  {v.icon}
                </div>
                <div>
                  <h3 className="text-white font-bold mb-2">{v.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{v.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="divider" />

        {/* Team */}
        <section className="max-w-5xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <h2 className="text-white text-2xl font-bold mb-3">The team behind the science</h2>
            <p className="text-slate-400 max-w-xl mx-auto text-sm leading-relaxed">
              Every protocol recommendation, formulation decision, and quality check is made by people with deep domain expertise.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {TEAM.map((member, i) => (
              <div key={i} className="glass-card rounded-2xl p-6 flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-700 flex items-center justify-center text-white font-bold flex-shrink-0">
                  {member.initials}
                </div>
                <div>
                  <div className="text-white font-bold">{member.name}</div>
                  <div className="text-emerald-400 text-xs font-medium mb-2">{member.role}</div>
                  <p className="text-slate-400 text-sm leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="divider" />

        {/* Timeline */}
        <section className="max-w-3xl mx-auto px-6 py-16">
          <h2 className="text-white text-2xl font-bold mb-10 text-center">Our journey</h2>
          <div className="space-y-4">
            {MILESTONES.map((m, i) => (
              <div key={i} className="flex gap-5 items-start">
                <div className="flex flex-col items-center">
                  <div className="w-14 h-8 glass-emerald rounded-full flex items-center justify-center text-emerald-400 font-bold text-xs flex-shrink-0">
                    {m.year}
                  </div>
                  {i < MILESTONES.length - 1 && (
                    <div className="w-px h-8 bg-emerald-500/20 mt-1" />
                  )}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed pt-1.5">{m.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 border-t border-white/5">
          <div className="max-w-xl mx-auto px-6 text-center">
            <h2 className="text-white text-2xl font-bold mb-3">Ready to experience the difference?</h2>
            <p className="text-slate-400 mb-6">Find your protocol in 2 minutes.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/quiz" className="btn-primary">Take the Quiz <ArrowRight className="w-4 h-4" /></Link>
              <Link href="/contact" className="btn-outline text-sm">Contact the Team</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
