import { hasLocale, getDictionary } from '@/lib/dictionaries'
import { notFound } from 'next/navigation'
import Hero from '@/components/organisms/Hero'
import Services from '@/components/organisms/Services'
import Projects from '@/components/organisms/Projects'
import TechStack from '@/components/organisms/TechStack'
import WhyChoose from '@/components/organisms/WhyChoose'
import Pricing from '@/components/organisms/Pricing'
import Contact from '@/components/organisms/Contact'

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'es' }]
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const dict = await getDictionary(lang)

  return (
    <>
      <Hero t={dict.hero} />
      <Services t={dict.services} />
      <Projects t={dict.projects} />
      <TechStack t={dict.techStack} />
      <WhyChoose t={dict.whyUs} />
      <Pricing t={dict.pricing} />
      <Contact t={dict.contact} />
    </>
  )
}
