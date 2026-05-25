'use client'

import { motion } from 'framer-motion'
import { Server, Layers, Zap } from 'lucide-react'

const icons = {
  backend: Server,
  fullstack: Layers,
  digital: Zap,
}

interface ServiceCardProps {
  type: keyof typeof icons
  title: string
  items: string[]
  index: number
}

export default function ServiceCard({ type, title, items, index }: ServiceCardProps) {
  const Icon = icons[type]

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.55, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{
        y: -6,
        scale: 1.03,
        boxShadow: '0 16px 40px rgba(55,138,221,0.18), 0 4px 12px rgba(0,0,0,0.25)',
        transition: { duration: 0.2, ease: 'easeOut' },
      }}
      className="group relative flex flex-col gap-5 p-7 rounded-lg bg-surface-low border border-outline-subtle hover:border-primary/40 transition-colors duration-300"
    >
      <div className="flex items-center gap-4">
        <div className="flex items-center justify-center w-11 h-11 rounded bg-primary-container text-primary">
          <Icon size={20} strokeWidth={1.5} />
        </div>
        <h3 className="text-lg font-semibold text-on-surface group-hover:text-accent transition-colors duration-300 tracking-tight">{title}</h3>
      </div>
      <ul className="flex flex-col gap-2.5">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-2.5 text-sm text-on-surface-muted group-hover:text-accent transition-colors duration-300">
            <span className="w-1 h-1 rounded-full bg-primary shrink-0" />
            {item}
          </li>
        ))}
      </ul>
      <div className="absolute bottom-0 left-0 h-px w-0 bg-primary transition-all duration-500 group-hover:w-full rounded-b-lg" />
    </motion.div>
  )
}
