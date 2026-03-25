import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Kadima - AI Business Partner for Early Stage Startups',
  description:
    'Kadima is an AI-powered business partner platform that helps early stage startups make faster, smarter decisions across strategy, engineering, product, and marketing.',
  openGraph: {
    title: 'Kadima - AI Business Partner for Startups',
    description:
      'An AI-powered business partner platform for early stage startups.',
    type: 'website',
    url: 'https://www.kadimabot.com',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
