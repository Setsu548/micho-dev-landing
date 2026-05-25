'use client'

import { motion } from 'framer-motion'
import ServiceCard from '@/components/molecules/ServiceCard'

interface ServicesDict {
  sectionLabel: string
  title: string
  backend: { title: string; items: string[] }
  fullstack: { title: string; items: string[] }
  digital: { title: string; items: string[] }
}

export default function Services({ t }: { t: ServicesDict }) {
  const cards = [
    { type: 'backend' as const, ...t.backend },
    { type: 'fullstack' as const, ...t.fullstack },
    { type: 'digital' as const, ...t.digital },
  ]

  return (
    <section id="services" className="relative z-1 py-24 md:py-32 bg-surface/35">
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <ServiceCard
              key={card.type}
              type={card.type}
              title={card.title}
              items={card.items}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
