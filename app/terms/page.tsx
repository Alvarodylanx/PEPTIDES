import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import PageHero from '@/components/ui/PageHero'

const SECTIONS = [
  {
    title: '1. Acceptance of Terms',
    body: `By accessing or using the PeptideWellness website and purchasing our products, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website or services.

You must be at least 21 years of age to purchase from PeptideWellness. By placing an order, you confirm that you meet this age requirement.`,
  },
  {
    title: '2. Products — Research & Educational Use',
    body: `All products sold by PeptideWellness are intended for research and educational purposes only. They are not intended to diagnose, treat, cure, or prevent any disease or medical condition.

These statements have not been evaluated by the Food and Drug Administration (FDA). Our products are not intended for human consumption and are not FDA-approved drugs.

By purchasing, you acknowledge that you understand and accept these limitations.`,
  },
  {
    title: '3. Orders & Payment',
    body: `All orders are subject to availability and confirmation. We reserve the right to refuse or cancel any order at our discretion, including orders that appear to be placed for commercial resale.

Payment must be made in full at the time of order. We accept major credit cards and other payment methods as displayed at checkout. All prices are in US dollars unless otherwise stated.`,
  },
  {
    title: '4. Shipping & Delivery',
    body: `We will make every effort to ship orders within 1 business day of receipt. Delivery times are estimates and not guaranteed. We are not responsible for delays caused by shipping carriers or customs.

Risk of loss and title for products pass to you upon delivery to the carrier.`,
  },
  {
    title: '5. Returns & Refunds',
    body: `We offer a 30-day satisfaction guarantee. If you are not satisfied with your purchase after correctly following the included protocol, contact us for a full refund.

We cannot accept returns of opened products unless they are defective or incorrectly shipped. See our Shipping & Returns page for complete details.`,
  },
  {
    title: '6. Intellectual Property',
    body: `All content on this website, including text, graphics, logos, images, and software, is the property of PeptideWellness and is protected by applicable intellectual property laws.

You may not reproduce, distribute, modify, or create derivative works from any content on this website without our explicit written permission.`,
  },
  {
    title: '7. Limitation of Liability',
    body: `To the maximum extent permitted by law, PeptideWellness shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, or goodwill.

Our total liability for any claim arising from these terms or your use of our products shall not exceed the amount you paid for the specific product giving rise to the claim.`,
  },
  {
    title: '8. Governing Law',
    body: `These Terms of Service shall be governed by and construed in accordance with the laws of the State of Delaware, United States, without regard to its conflict of law provisions.

Any disputes arising from these terms shall be resolved through binding arbitration in accordance with the American Arbitration Association rules.

Last updated: June 2025`,
  },
]

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="bg-[#020817] min-h-screen">
        <PageHero
          badge="Legal"
          title="Terms of"
          highlight="Service"
          subtitle="Please read these terms carefully before using our website or purchasing our products."
        />

        <section className="max-w-3xl mx-auto px-6 py-12 pb-24 space-y-6">
          {SECTIONS.map((section, i) => (
            <div key={i} className="glass-card rounded-2xl p-6">
              <h2 className="text-white font-bold mb-4">{section.title}</h2>
              <div className="text-slate-400 text-sm leading-relaxed whitespace-pre-line">{section.body}</div>
            </div>
          ))}
        </section>
      </main>
      <Footer />
    </>
  )
}
