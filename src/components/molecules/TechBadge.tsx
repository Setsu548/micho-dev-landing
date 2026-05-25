'use client'

import { motion } from 'framer-motion'

interface TechBadgeProps {
  name: string
  index: number
}

export default function TechBadge({ name, index }: TechBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.88 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{
        scale: 1.08,
        y: -3,
        boxShadow: '0 6px 20px rgba(55,138,221,0.2)',
        transition: { duration: 0.15, ease: 'easeOut' },
      }}
      className="group flex items-center justify-center px-4 py-2.5 rounded bg-surface-low border border-outline-subtle hover:border-primary/50 hover:bg-surface-high transition-colors duration-200 cursor-default"
    >
      <span className="text-sm font-medium text-on-surface-muted group-hover:text-accent tracking-wide transition-colors duration-300">{name}</span>
    </motion.div>
  )
}
