import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'PeptideWellness — Advanced Peptide Science for Modern Living',
  description:
    'Personalized, needle-free peptide protocols backed by science. Designed for your goals — from fat loss to longevity.',
  keywords: ['peptides', 'wellness', 'needle-free', 'peptide therapy', 'longevity', 'fat loss'],
  openGraph: {
    title: 'PeptideWellness — Smarter peptides. Real results.',
    description: 'Personalized, needle-free peptide protocols. Clinically informed, third-party tested.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  )
}
