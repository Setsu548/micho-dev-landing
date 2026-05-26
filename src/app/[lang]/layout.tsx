import React from 'react'
import { hasLocale, getDictionary } from '@/lib/dictionaries'
import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

const siteUrl = 'https://micho-dev-landing.vercel.app'

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'es' }]
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>
}): Promise<Metadata> {
  const { lang } = await params
  const dict = await getDictionary(lang as 'en' | 'es')

  const title = 'Micho Dev — Backend Systems That Scale'
  const description = dict.hero.subtitle
  const ogImageUrl = `${siteUrl}/og?lang=${lang}`

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `${siteUrl}/${lang}`,
      siteName: 'Micho Dev',
      images: [{ url: ogImageUrl, width: 1200, height: 630, alt: title }],
      locale: lang === 'es' ? 'es_ES' : 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImageUrl],
    },
  }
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
