import type { Metadata } from 'next'
import { Hanken_Grotesk } from 'next/font/google'
import './globals.css'

const hanken = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--font-hanken',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'Micho Dev — Backend Systems That Scale',
  description:
    'Backend architecture, microservices, and digital transformation crafted in Go. From concept to production.',
  icons: {
    icon: '/favicon.svg',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html className={hanken.variable}>
      <body className="bg-surface text-on-surface antialiased">{children}</body>
    </html>
  )
}
