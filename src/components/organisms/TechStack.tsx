'use client'

import { motion } from 'framer-motion'
import TechBadge from '@/components/molecules/TechBadge'
import { techStack } from '@/lib/data'

interface TechStackDict {
  sectionLabel: string
  title: string
  categories: Record<string, string>
}

const categoryOrder = ['backend', 'database', 'cloud', 'frontend'] as const

export default function TechStack({ t }: { t: TechStackDict }) {
  const grouped = categoryOrder.reduce(
    (acc, cat) => {
      acc[cat] = techStack.filter((item) => item.category === cat)
      return acc
    },
    {} as Record<string, typeof techStack>,
  )

  return (
    <section id="tech-stack" className="relative z-1 py-24 md:py-32 bg-surface/35">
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

        <div className="flex flex-col gap-10">
          {categoryOrder.map((cat) => (
            <div key={cat}>
              <motion.p
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="text-xs font-semibold tracking-widest uppercase text-on-surface-muted mb-4"
              >
                {t.categories[cat]}
              </motion.p>
              <div className="flex flex-wrap gap-3">
                {grouped[cat].map((item, i) => (
                  <TechBadge key={item.name} name={item.name} index={i} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
