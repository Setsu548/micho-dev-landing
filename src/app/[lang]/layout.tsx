import React from 'react'
import { hasLocale, getDictionary } from '@/lib/dictionaries'
import { notFound } from 'next/navigation'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'es' }]
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ lang: string }>
}) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const dict = await getDictionary(lang)

  return (
    <>
      <Header t={dict.nav} lang={lang} />
      <main>{children}</main>
      <Footer tagline={dict.footer.tagline} rights={dict.footer.rights} lang={lang} />
    </>
  )
}
