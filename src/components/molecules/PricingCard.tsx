'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import Button from '@/components/atoms/Button'

interface PricingCardProps {
  title: string
  price: string
  items: string[]
  ctaLabel: string
  isRecommended?: boolean
  recommendedLabel?: string
  ctaHref?: string
  index: number
}

export default function PricingCard({
  title,
  price,
  items,
  ctaLabel,
  isRecommended = false,
  recommendedLabel,
  ctaHref = '#contact',
  index,
}: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.55, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{
        y: -6,
        scale: 1.02,
        boxShadow: isRecommended
          ? '0 20px 50px rgba(55,138,221,0.3), 0 4px 16px rgba(0,0,0,0.3)'
          : '0 16px 40px rgba(55,138,221,0.15), 0 4px 12px rgba(0,0,0,0.25)',
        transition: { duration: 0.2, ease: 'easeOut' },
      }}
      className={`group relative flex flex-col gap-6 p-7 rounded-lg border transition-all duration-300 ${
        isRecommended
          ? 'bg-primary-container border-primary shadow-[0_0_40px_rgba(149,209,206,0.08)]'
          : 'bg-surface-low border-outline-subtle'
      }`}
    >
      {isRecommended && recommendedLabel && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-accent text-accent-dark tracking-wide">
            {recommendedLabel}
          </span>
        </div>
      )}

      <div>
        <h3
          className={`text-xl font-semibold tracking-tight group-hover:text-accent transition-colors duration-300 ${isRecommended ? 'text-primary' : 'text-on-surface'}`}
        >
          {title}
        </h3>
        <p className={`mt-2 text-2xl font-bold group-hover:text-accent transition-colors duration-300 ${isRecommended ? 'text-on-surface' : 'text-on-surface'}`}>
          {price}
        </p>
      </div>

      <ul className="flex flex-col gap-3 flex-1">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm text-on-surface-muted group-hover:text-accent transition-colors duration-300">
            <Check
              size={15}
              className={`shrink-0 mt-0.5 ${isRecommended ? 'text-primary' : 'text-accent'}`}
            />
            {item}
          </li>
        ))}
      </ul>

      <Button
        variant={isRecommended ? 'primary' : 'secondary'}
        href={ctaHref}
        className="w-full"
      >
        {ctaLabel}
      </Button>
    </motion.div>
  )
}
