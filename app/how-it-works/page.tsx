import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import PageHero from '@/components/ui/PageHero'
import Accordion from '@/components/ui/Accordion'
import { ArrowRight, MessageSquare, ClipboardList, Sparkles, Truck, ShieldCheck, FlaskConical } from 'lucide-react'

const STEPS = [
  {
    number: '01',
    icon: <MessageSquare className="w-6 h-6" />,
    title: 'Take the Quiz',
    duration: '~2 minutes',
    description: 'Answer a few questions about your health goals, lifestyle, and experience level. Our quiz is designed by our clinical advisory team to match you with the right protocol.',
    details: [
      'Goal assessment (fat loss, recovery, energy, longevity)',
      'Experience level and tolerance check',
      'Activity and lifestyle questions',
      'Health priority ranking',
    ],
  },
  {
    number: '02',
    icon: <ClipboardList className="w-6 h-6" />,
    title: 'Receive Your Protocol',
    duration: 'Instant result',
    description: 'Our algorithm scores your responses and matches you to the most clinically appropriate peptide protocol. You\'ll see exactly which peptides are included, why they work, and how to use them.',
    details: [
      'Personalised protocol recommendation',
      'Explanation of each peptide\'s mechanism',
      'Dosing schedule and instructions',
      'Expected results timeline',
    ],
  },
  {
    number: '03',
    icon: <Truck className="w-6 h-6" />,
    title: 'Your Order Ships',
    duration: 'Within 24 hours',
    description: 'Every order is processed in our cGMP-certified facility, third-party tested for purity, and shipped in discreet packaging — no labels, no product branding on the outside.',
    details: [
      'cGMP-certified facility processing',
      'Third-party purity testing',
      'Discreet, unmarked packaging',
      'Tracking number emailed immediately',
    ],
  },
  {
    number: '04',
    icon: <Sparkles className="w-6 h-6" />,
    title: 'Start & Track Progress',
    duration: 'Ongoing',
    description: 'Follow your dosing schedule and track your progress. Most users notice meaningful improvements within 2–6 weeks. Your protocol includes a progress tracking guide.',
    details: [
      'Clear daily dosing schedule included',
      'Progress tracking checklist',
      'What to expect each week',
      'How to adjust if needed',
    ],
  },
]

const DELIVERY = [
  { icon: '💧', title: 'Sublingual (under the tongue)', description: 'The most common delivery for our protocols. Drops placed under the tongue absorb directly into the bloodstream — fast, effective, no needles.' },
  { icon: '💊', title: 'Oral capsules', description: 'Some peptides (notably BPC-157) are bioavailable orally. Our capsule formulations maximise absorption through enteric coating.' },
  { icon: '🧴', title: 'Topical cream', description: 'For certain skin and joint peptides, transdermal application delivers the compound directly to the target tissue.' },
]

const FAQS = [
  { q: 'Are these peptides FDA approved?', a: 'Peptides sold as research compounds are not FDA-approved drugs. PeptideWellness products are sold for educational and research purposes. Consult a healthcare professional before use.' },
  { q: 'How are your products different from injectable peptides?', a: 'We exclusively use oral, sublingual, or topical delivery systems. This eliminates the need for injections while maintaining strong bioavailability through our proprietary formulation.' },
  { q: 'Can I take multiple protocols at once?', a: 'Yes. Our protocols are designed to be stackable. Common combinations: RECOVER + ENERGY+, or LONGEVITY + RECOVER. We recommend starting with one protocol for 4–6 weeks before adding another.' },
  { q: 'What if I don\'t see results?', a: 'We offer a 30-day satisfaction guarantee. If you\'re not satisfied with your results after following the protocol correctly, contact our team for a full refund.' },
  { q: 'Do I need a prescription?', a: 'No prescription is required to purchase PeptideWellness protocols. They are sold as research-grade supplements for educational purposes.' },
  { q: 'How long should I take the protocols?', a: 'Most protocols are designed for 8-week cycles with a 4-week break. LONGEVITY (Epithalon) uses a 10-day cycle, 2–3 times per year. Your protocol includes a full dosing calendar.' },
]

export default function HowItWorksPage() {
  return (
    <>
      <Header />
      <main className="bg-[#020817] min-h-screen">
        <PageHero
          badge="How It Works"
          title="Simple, science-backed,"
          highlight="needle-free"
          subtitle="From your first quiz to real results — here's exactly what happens and why it works."
        />

        {/* Steps */}
        <section className="max-w-5xl mx-auto px-6 py-16">
          <div className="space-y-8">
            {STEPS.map((step, i) => (
              <div key={i} className="grid md:grid-cols-12 gap-6 items-start">
                {/* Number */}
                <div className="md:col-span-1 flex md:flex-col items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white flex-shrink-0 shadow-lg shadow-emerald-500/20">
                    {step.icon}
                  </div>
                  {i < STEPS.length - 1 && (
                    <div className="hidden md:block w-px flex-1 bg-gradient-to-b from-emerald-500/30 to-transparent min-h-[60px]" />
                  )}
                </div>

                {/* Content */}
                <div className="md:col-span-11 glass-card rounded-2xl p-6 mb-2">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="text-emerald-500/40 text-3xl font-black select-none">{step.number}</span>
                    <h3 className="text-white text-xl font-bold">{step.title}</h3>
                    <span className="glass text-slate-500 text-xs px-3 py-1 rounded-full border border-white/6">
                      {step.duration}
                    </span>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4">{step.description}</p>
                  <ul className="grid sm:grid-cols-2 gap-2">
                    {step.details.map((d, j) => (
                      <li key={j} className="flex items-center gap-2 text-slate-300 text-sm">
                        <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full flex-shrink-0" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="divider" />

        {/* Delivery methods */}
        <section className="max-w-5xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <h2 className="text-white text-2xl font-bold mb-3">Needle-free delivery</h2>
            <p className="text-slate-400 max-w-xl mx-auto text-sm leading-relaxed">
              All PeptideWellness protocols use non-injectable delivery methods without compromising efficacy.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {DELIVERY.map((d, i) => (
              <div key={i} className="glass-card rounded-2xl p-6 text-center">
                <div className="text-3xl mb-4">{d.icon}</div>
                <h3 className="text-white font-semibold mb-2 text-sm">{d.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{d.description}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="divider" />

        {/* Trust section */}
        <section className="max-w-5xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <h2 className="text-white text-2xl font-bold mb-3">Quality you can verify</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: <FlaskConical className="w-5 h-5" />, title: 'Third-Party Tested', body: 'Every batch is independently tested for purity, potency, and contamination by an ISO-certified laboratory.' },
              { icon: <ShieldCheck className="w-5 h-5" />, title: 'cGMP Certified Facility', body: 'Our manufacturing partner holds full cGMP certification, ensuring consistent quality at every step.' },
              { icon: <ClipboardList className="w-5 h-5" />, title: 'Certificate of Analysis', body: 'Every order includes a Certificate of Analysis (CoA) with exact purity readings for your specific batch.' },
            ].map((item, i) => (
              <div key={i} className="glass-card rounded-2xl p-6 flex gap-4">
                <div className="w-10 h-10 glass-emerald rounded-xl flex items-center justify-center text-emerald-400 flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm mb-1">{item.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="divider" />

        {/* FAQ */}
        <section className="max-w-3xl mx-auto px-6 py-16">
          <h2 className="text-white text-2xl font-bold mb-8 text-center">Common questions</h2>
          <Accordion items={FAQS} />
        </section>

        {/* CTA */}
        <section className="py-16 border-t border-white/5">
          <div className="max-w-xl mx-auto px-6 text-center">
            <h2 className="text-white text-2xl font-bold mb-3">Ready to find your protocol?</h2>
            <p className="text-slate-400 mb-6">The quiz takes 2 minutes and gives you a personalised recommendation.</p>
            <Link href="/quiz" className="btn-primary">
              Take the Quiz <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
