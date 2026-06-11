import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import PageHero from '@/components/ui/PageHero'
import Accordion from '@/components/ui/Accordion'
import Link from 'next/link'

const FAQ_SECTIONS = [
  {
    title: 'About Peptides',
    items: [
      { q: 'What are peptides?', a: 'Peptides are short chains of amino acids (2–50) that act as biological messengers in your body. They bind to specific cell receptors and trigger targeted physiological responses — from stimulating HGH release to accelerating tissue repair.' },
      { q: 'Are peptides safe?', a: 'The peptides in our protocols have strong safety records in published research. BPC-157, for example, has been studied for decades with no reported serious adverse effects. All our peptides are third-party tested for purity and potency.' },
      { q: 'How are peptides different from steroids?', a: 'Peptides are naturally occurring biological molecules that work with your body\'s existing signalling systems. They do not replace hormones — they optimize your body\'s own production. Anabolic steroids replace testosterone; peptides ask your pituitary to produce more of your own growth hormone.' },
      { q: 'Can I use peptides alongside other supplements?', a: 'Most peptides are highly compatible with standard supplements (protein, creatine, vitamins). For pharmaceutical medications, consult your healthcare provider before combining.' },
    ],
  },
  {
    title: 'Our Products',
    items: [
      { q: 'What makes PeptideWellness different from other suppliers?', a: 'Three things: (1) Every batch is third-party tested — we publish the Certificate of Analysis with every order. (2) All our protocols use needle-free delivery. (3) Our formulations are designed by a clinical team, not assembled from generic ingredients.' },
      { q: 'Where are your products manufactured?', a: 'All products are manufactured in a cGMP-certified facility in the United States, operating under FDA Good Manufacturing Practice guidelines.' },
      { q: 'Do I need a prescription to order?', a: 'No prescription is required. Our peptides are sold as research-grade supplements for educational purposes and are available to adults over 21.' },
      { q: 'Can I take multiple protocols simultaneously?', a: 'Yes. Our most popular stacks are RECOVER + ENERGY+ and LONGEVITY + RECOVER. We recommend starting with one protocol for 4–6 weeks before adding a second.' },
    ],
  },
  {
    title: 'Dosing & Results',
    items: [
      { q: 'How long before I see results?', a: 'It depends on the protocol. RECOVER users typically notice reduced DOMS within 1 week. ENERGY+ sleep improvements appear in 1–2 weeks, with energy and body composition changes in 4–8 weeks. LONGEVITY changes can take 4–12 weeks to become noticeable.' },
      { q: 'What if I miss a dose?', a: 'Take your next dose at your regular scheduled time. Do not double up. Most peptide protocols are forgiving of occasional missed doses — consistency over weeks and months matters more than any single day.' },
      { q: 'How long should I cycle each protocol?', a: 'Standard recommendation: 8 weeks on, 4 weeks off. Epithalon (LONGEVITY) is an exception — 10 days on, 4 months off. Your protocol includes a full dosing calendar.' },
      { q: 'Will I need to increase the dose over time?', a: 'No. Peptides do not produce the receptor downregulation seen with some pharmaceuticals. Standard doses remain effective with proper cycling.' },
    ],
  },
  {
    title: 'Orders & Shipping',
    items: [
      { q: 'How long does shipping take?', a: 'Standard US shipping: 3–5 business days. Express: 1–2 business days. International shipping varies by destination (7–14 business days). All orders ship from our US facility.' },
      { q: 'Is packaging discreet?', a: 'Yes. All orders ship in plain, unmarked boxes with no product branding on the outside. The shipping label lists only our holding company name.' },
      { q: 'What is your return policy?', a: 'We offer a 30-day satisfaction guarantee. If you\'re unsatisfied after following the protocol correctly, contact our team for a full refund. See our Shipping & Returns page for full details.' },
      { q: 'Do you ship internationally?', a: 'We ship to most countries. Note that some peptides may be subject to customs regulations in certain jurisdictions. We recommend checking your local regulations before ordering internationally.' },
    ],
  },
]

export default function FaqPage() {
  return (
    <>
      <Header />
      <main className="bg-[#020817] min-h-screen">
        <PageHero
          badge="FAQ"
          title="Frequently asked"
          highlight="questions"
          subtitle="Everything you need to know about peptides, our protocols, and how to get started."
        />

        <section className="max-w-3xl mx-auto px-6 py-12 pb-24 space-y-12">
          {FAQ_SECTIONS.map((section, i) => (
            <div key={i}>
              <h2 className="text-white text-lg font-bold mb-5 flex items-center gap-3">
                <span className="w-6 h-px bg-emerald-500/50" />
                {section.title}
              </h2>
              <Accordion items={section.items} />
            </div>
          ))}

          <div className="glass rounded-2xl p-6 border border-emerald-500/15 text-center">
            <p className="text-white font-semibold mb-2">Still have questions?</p>
            <p className="text-slate-400 text-sm mb-4">Our team responds to all enquiries within 24 hours.</p>
            <Link href="/contact" className="btn-primary text-sm">Contact Us</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
