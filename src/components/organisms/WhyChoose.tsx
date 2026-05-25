'use client'

import { motion } from 'framer-motion'
import { Award, TrendingUp, Users, GitMerge } from 'lucide-react'

const icons = [Award, TrendingUp, Users, GitMerge]

interface WhyChooseDict {
  sectionLabel: string
  title: string
  experienced: { title: string; description: string }
  results: { title: string; description: string }
  leadership: { title: string; description: string }
  endToEnd: { title: string; description: string }
}

export default function WhyChoose({ t }: { t: WhyChooseDict }) {
  const props = [t.experienced, t.results, t.leadership, t.endToEnd]

  return (
    <section id="why-us" className="relative z-1 py-24 md:py-32 bg-surface-dim/35">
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {props.map((prop, i) => {
            const Icon = icons[i]
            return (
              <motion.div
                key={prop.title}
                initial={{ opacity: 0, y: 28, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.55, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{
                  y: -6,
                  scale: 1.03,
                  boxShadow: '0 16px 40px rgba(55,138,221,0.18), 0 4px 12px rgba(0,0,0,0.25)',
                  transition: { duration: 0.2, ease: 'easeOut' },
                }}
                className="group flex flex-col gap-4 p-7 rounded-lg bg-surface-low border border-outline-subtle"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded bg-primary-container text-primary">
                  <Icon size={18} strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-on-surface group-hover:text-accent transition-colors duration-300 mb-2">{prop.title}</h3>
                  <p className="text-sm leading-relaxed text-on-surface-muted group-hover:text-accent transition-colors duration-300">{prop.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
