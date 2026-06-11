import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import PageHero from '@/components/ui/PageHero'
import { Package, RefreshCw, Clock, Globe } from 'lucide-react'

export default function ShippingPage() {
  return (
    <>
      <Header />
      <main className="bg-[#020817] min-h-screen">
        <PageHero
          badge="Policies"
          title="Shipping &"
          highlight="Returns"
          subtitle="Fast, discreet shipping and a 30-day satisfaction guarantee."
        />

        <section className="max-w-3xl mx-auto px-6 py-12 pb-24 space-y-8">

          {[
            {
              icon: <Package className="w-5 h-5" />,
              title: 'Shipping',
              content: [
                { label: 'Processing time', value: 'Orders are processed within 1 business day.' },
                { label: 'Standard US Shipping', value: '3–5 business days — Free on all orders' },
                { label: 'Express US Shipping', value: '1–2 business days — $12.95' },
                { label: 'International Shipping', value: '7–14 business days — Rates calculated at checkout' },
                { label: 'Packaging', value: 'All orders ship in plain, discreet packaging with no product branding on the outside. The shipping label lists only our holding company name.' },
                { label: 'Tracking', value: 'A tracking number is emailed as soon as your order ships.' },
              ],
            },
            {
              icon: <Globe className="w-5 h-5" />,
              title: 'International Orders',
              content: [
                { label: 'Coverage', value: 'We ship to most countries worldwide.' },
                { label: 'Customs', value: 'International customers are responsible for any applicable customs duties, taxes, or import fees. We are not responsible for packages held or seized by customs.' },
                { label: 'Regulations', value: 'Peptide regulations vary by country. It is the buyer\'s responsibility to ensure that the ordered compounds are legal to import in their jurisdiction.' },
              ],
            },
            {
              icon: <RefreshCw className="w-5 h-5" />,
              title: 'Returns & Refunds',
              content: [
                { label: '30-Day Guarantee', value: 'If you are unsatisfied with your purchase after correctly following the protocol for at least 30 days, contact us for a full refund.' },
                { label: 'Damaged or Incorrect Orders', value: 'If your order arrives damaged or incorrect, contact us within 7 days of delivery with photos. We will replace or refund immediately.' },
                { label: 'How to Request a Return', value: 'Email support@peptidewellness.com with your order number and reason. Our team will respond within 24 hours with return instructions.' },
                { label: 'Refund Processing', value: 'Approved refunds are processed within 3–5 business days back to your original payment method.' },
              ],
            },
            {
              icon: <Clock className="w-5 h-5" />,
              title: 'Contact & Support',
              content: [
                { label: 'Email', value: 'support@peptidewellness.com' },
                { label: 'Phone', value: '+1 (800) 123-4567' },
                { label: 'Hours', value: 'Monday–Friday, 9am–6pm EST' },
                { label: 'Response Time', value: 'All emails are answered within 24 hours on business days.' },
              ],
            },
          ].map((section, i) => (
            <div key={i} className="glass-card rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 glass-emerald rounded-xl flex items-center justify-center text-emerald-400">
                  {section.icon}
                </div>
                <h2 className="text-white font-bold text-lg">{section.title}</h2>
              </div>
              <div className="space-y-3">
                {section.content.map((item, j) => (
                  <div key={j} className="grid sm:grid-cols-3 gap-1 sm:gap-4">
                    <span className="text-slate-500 text-sm font-medium">{item.label}</span>
                    <span className="text-slate-300 text-sm sm:col-span-2 leading-relaxed">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>
      </main>
      <Footer />
    </>
  )
}
