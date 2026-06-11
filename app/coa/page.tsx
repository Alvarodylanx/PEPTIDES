import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import PageHero from '@/components/ui/PageHero'
import { FlaskConical, Download } from 'lucide-react'

const COAS = [
  { protocol: 'RECOVER Protocol', compound: 'BPC-157', batch: 'RC-2025-04', date: 'April 2025', purity: '99.4%', method: 'HPLC', lab: 'Janssen Analytics LLC' },
  { protocol: 'RECOVER Protocol', compound: 'TB-500', batch: 'RC-2025-04', date: 'April 2025', purity: '99.1%', method: 'HPLC', lab: 'Janssen Analytics LLC' },
  { protocol: 'ENERGY+ Protocol', compound: 'Sermorelin', batch: 'EP-2025-03', date: 'March 2025', purity: '99.6%', method: 'HPLC', lab: 'Janssen Analytics LLC' },
  { protocol: 'ENERGY+ Protocol', compound: 'CJC-1295', batch: 'EP-2025-03', date: 'March 2025', purity: '98.9%', method: 'HPLC', lab: 'Janssen Analytics LLC' },
  { protocol: 'LONGEVITY Protocol', compound: 'Epithalon', batch: 'LG-2025-04', date: 'April 2025', purity: '99.7%', method: 'HPLC/MS', lab: 'Janssen Analytics LLC' },
  { protocol: 'LONGEVITY Protocol', compound: 'BPC-157', batch: 'LG-2025-04', date: 'April 2025', purity: '99.4%', method: 'HPLC', lab: 'Janssen Analytics LLC' },
]

export default function CoaPage() {
  return (
    <>
      <Header />
      <main className="bg-[#020817] min-h-screen">
        <PageHero
          badge="Transparency"
          title="Certificate of"
          highlight="Analysis"
          subtitle="Every batch we ship is independently tested. Here are the current results for all active protocols."
        />

        <section className="max-w-5xl mx-auto px-6 py-12 pb-24">
          {/* Explanation */}
          <div className="glass rounded-2xl p-6 mb-10 flex gap-5 border border-emerald-500/15">
            <div className="w-10 h-10 glass-emerald rounded-xl flex items-center justify-center text-emerald-400 flex-shrink-0">
              <FlaskConical className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-white font-semibold mb-1">What is a Certificate of Analysis?</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                A CoA is an independent laboratory report confirming the identity, purity, and potency of each compound
                in our protocols. All testing is performed by ISO-certified third-party labs using High-Performance
                Liquid Chromatography (HPLC) and mass spectrometry (MS). We maintain ≥98% purity as our minimum standard.
              </p>
            </div>
          </div>

          {/* CoA table */}
          <div className="glass rounded-2xl overflow-hidden border border-white/7">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/7 bg-white/[0.02]">
                    {['Protocol', 'Compound', 'Batch', 'Test Date', 'Purity', 'Method', 'Laboratory', 'CoA'].map(h => (
                      <th key={h} className="px-4 py-4 text-left text-slate-500 text-xs font-semibold uppercase tracking-wider whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {COAS.map((row, i) => (
                    <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                      <td className="px-4 py-4">
                        <span className="text-white text-sm font-medium">{row.protocol}</span>
                      </td>
                      <td className="px-4 py-4">
                        <span className="text-emerald-400 font-mono text-sm">{row.compound}</span>
                      </td>
                      <td className="px-4 py-4">
                        <span className="text-slate-400 text-xs font-mono">{row.batch}</span>
                      </td>
                      <td className="px-4 py-4">
                        <span className="text-slate-400 text-sm">{row.date}</span>
                      </td>
                      <td className="px-4 py-4">
                        <span className="inline-flex items-center gap-1.5 glass-emerald text-emerald-400 text-xs font-bold px-2.5 py-1 rounded-full">
                          ✓ {row.purity}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <span className="text-slate-500 text-xs font-mono">{row.method}</span>
                      </td>
                      <td className="px-4 py-4">
                        <span className="text-slate-500 text-xs">{row.lab}</span>
                      </td>
                      <td className="px-4 py-4">
                        <button className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 text-xs font-medium transition-colors">
                          <Download className="w-3.5 h-3.5" /> PDF
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="text-slate-600 text-xs mt-5 text-center">
            CoA PDFs are included with every order. Contact us if you need a CoA for a specific batch.
          </p>
        </section>
      </main>
      <Footer />
    </>
  )
}
