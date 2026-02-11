// app/layout.tsx
import type { Metadata } from 'next'
import { Inter, Playfair_Display, Source_Sans_3 } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })
const sourceSans = Source_Sans_3({ subsets: ['latin'], variable: '--font-source-sans' })

export const metadata: Metadata = {
  title: 'Marco Antonio Arrieta Cruz - Manufacturing Engineer & Developer',
  description: 'Technical professional with 5+ years in advanced manufacturing, automation, and cloud technologies. Azure certified with expertise in Python, JavaScript, C#, and system optimization.',
  keywords: 'Manufacturing Engineer, Developer, Azure, Python, JavaScript, C#, Automation, Intel, Costa Rica',
  authors: [{ name: 'Marco Antonio Arrieta Cruz' }],
  openGraph: {
    title: 'Marco Antonio Arrieta Cruz - Manufacturing Engineer & Developer',
    description: 'Technical professional specializing in manufacturing, automation, and cloud technologies',
    url: 'https://your-domain.com',
    siteName: 'Marco Arrieta Portfolio',
    locale: 'en_US',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${sourceSans.variable}`}>
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  )
}
