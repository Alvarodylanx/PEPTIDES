import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import PageHero from '@/components/ui/PageHero'

const SECTIONS = [
  {
    title: '1. Information We Collect',
    body: `We collect information you provide directly to us, such as when you create an account, place an order, subscribe to our newsletter, take our quiz, or contact us for support.

This may include: your name, email address, shipping address, payment information (processed securely by our payment provider — we do not store card numbers), health goal preferences from the quiz, and any communications you send us.

We also automatically collect certain usage data when you visit our website, including IP address, browser type, pages visited, and referring URLs, through cookies and similar technologies.`,
  },
  {
    title: '2. How We Use Your Information',
    body: `We use the information we collect to:
- Process and fulfil your orders
- Send order confirmations, shipping notifications, and receipts
- Respond to your comments, questions, and customer service requests
- Send marketing communications if you have opted in (you may opt out at any time)
- Personalise your experience and provide protocol recommendations
- Improve our products and website
- Comply with legal obligations`,
  },
  {
    title: '3. Information Sharing',
    body: `We do not sell, trade, or rent your personal information to third parties.

We may share your information with trusted third-party service providers who assist us in operating our website and conducting our business — such as payment processors, shipping carriers, and email marketing platforms — subject to confidentiality agreements.

We may disclose information when required by law, to protect our rights, or to prevent fraud or illegal activity.`,
  },
  {
    title: '4. Cookies',
    body: `We use cookies and similar tracking technologies to enhance your experience on our website. Cookies are small text files stored on your device.

You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, some features of our website may not function properly without cookies.

We use cookies for: session management, remembering preferences (such as age verification), and analytics.`,
  },
  {
    title: '5. Data Security',
    body: `We take reasonable measures to protect your personal information from unauthorised access, use, or disclosure. All payment transactions are encrypted using SSL technology.

However, no method of transmission over the Internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your information, we cannot guarantee its absolute security.`,
  },
  {
    title: '6. Your Rights',
    body: `Depending on your location, you may have rights including:
- Access to the personal data we hold about you
- Correction of inaccurate data
- Deletion of your personal data (subject to legal obligations)
- Opt-out from marketing communications at any time
- Data portability

To exercise any of these rights, contact us at privacy@peptidewellness.com.`,
  },
  {
    title: '7. Contact Us',
    body: `If you have any questions about this Privacy Policy, please contact us at:

PeptideWellness
Email: privacy@peptidewellness.com
Phone: +1 (800) 123-4567

Last updated: June 2025`,
  },
]

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="bg-[#020817] min-h-screen">
        <PageHero
          badge="Legal"
          title="Privacy"
          highlight="Policy"
          subtitle="How we collect, use, and protect your personal information."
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
