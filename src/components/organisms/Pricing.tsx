'use client'

import { motion } from 'framer-motion'
import PricingCard from '@/components/molecules/PricingCard'

interface PricingDict {
  sectionLabel: string
  title: string
  recommended: string
  ctaConsultation: string
  ctaDevelopment: string
  ctaLeadership: string
  consultation: { title: string; price: string; items: string[] }
  development: { title: string; price: string; items: string[] }
  leadership: { title: string; price: string; items: string[] }
}

export default function Pricing({ t }: { t: PricingDict }) {
  const tiers = [
    {
      key: 'consultation',
      ...t.consultation,
      ctaLabel: t.ctaConsultation,
      isRecommended: false,
    },
    {
      key: 'development',
      ...t.development,
      ctaLabel: t.ctaDevelopment,
      isRecommended: true,
    },
    {
      key: 'leadership',
      ...t.leadership,
      ctaLabel: t.ctaLeadership,
      isRecommended: false,
    },
  ]

  return (
    <section id="pricing" className="relative z-1 py-24 md:py-32 bg-surface/35">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-14"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-primary mb-3 block">
            {t.sectionLabel}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-on-surface tracking-tight">
            {t.title}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {tiers.map((tier, i) => (
            <PricingCard
              key={tier.key}
              title={tier.title}
              price={tier.price}
              items={tier.items}
              ctaLabel={tier.ctaLabel}
              isRecommended={tier.isRecommended}
              recommendedLabel={t.recommended}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
