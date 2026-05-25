'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import Logo from '@/components/atoms/Logo'
import Button from '@/components/atoms/Button'

// Design system gold accent — matches --color-accent: #e9c349
const GOLD = '#e9c349'
const BLUE = '#378ADD'

interface HeroDict {
  label: string
  headline: string
  subtitle: string
  cta: string
  ctaSecondary: string
  scrollHint: string
}

export default function Hero({ t }: { t: HeroDict }) {
  const [logoHovered, setLogoHovered] = useState(false)

  return (
    <>
      {/* Video background — plays continuously as ambient atmosphere */}
      <video
        className="fixed inset-0 w-full h-full object-cover opacity-60 pointer-events-none z-0"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
      >
        <source src="/assets/video.mp4" type="video/mp4" />
      </video>

    <section
      id="hero"
      className="relative z-1 min-h-screen flex flex-col items-center justify-center"
    >
      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-surface/45 via-surface/10 to-surface/30 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(149,209,206,0.05)_0%,transparent_70%)] pointer-events-none" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(149,209,206,1) 1px, transparent 1px), linear-gradient(90deg, rgba(149,209,206,1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 flex flex-col items-center text-center">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.75 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 cursor-pointer"
          onHoverStart={() => setLogoHovered(true)}
          onHoverEnd={() => setLogoHovered(false)}
        >
          <motion.div
            animate={logoHovered ? {
              filter: [
                `drop-shadow(0 0 24px ${GOLD}99) drop-shadow(0 0 60px ${GOLD}55) drop-shadow(0 0 120px ${GOLD}33)`,
                `drop-shadow(0 0 40px ${GOLD}ee) drop-shadow(0 0 100px ${GOLD}88) drop-shadow(0 0 180px ${GOLD}44)`,
                `drop-shadow(0 0 24px ${GOLD}99) drop-shadow(0 0 60px ${GOLD}55) drop-shadow(0 0 120px ${GOLD}33)`,
              ],
              y: [0, -10, 0],
            } : {
              filter: [
                `drop-shadow(0 0 16px ${BLUE}80) drop-shadow(0 0 48px ${BLUE}33)`,
                `drop-shadow(0 0 32px ${BLUE}d9) drop-shadow(0 0 80px ${BLUE}66) drop-shadow(0 0 120px ${BLUE}26)`,
                `drop-shadow(0 0 16px ${BLUE}80) drop-shadow(0 0 48px ${BLUE}33)`,
              ],
              y: [0, -10, 0],
            }}
            transition={logoHovered
              ? {
                  duration: 0.3,
                  ease: 'easeOut',
                  filter: { repeat: Infinity, duration: 2.5, ease: 'easeInOut' },
                  y: { repeat: Infinity, duration: 4, ease: 'easeInOut' },
                }
              : {
                  duration: 0.3,
                  ease: 'easeIn',
                  filter: { repeat: Infinity, duration: 3.5, ease: 'easeInOut' },
                  y: { repeat: Infinity, duration: 4, ease: 'easeInOut' },
                }
            }
            style={{ willChange: 'filter' }}
          >
            <Logo size={330} variant="light" color={logoHovered ? GOLD : undefined} className="w-45 h-45 sm:w-65 sm:h-65 md:w-82.5 md:h-82.5" />
          </motion.div>
        </motion.div>

        {/* Label */}
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
          className="inline-block mb-6 px-3 py-1 rounded border border-primary/30 text-primary text-xs font-semibold tracking-widest uppercase"
        >
          {t.label}
        </motion.span>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          className="max-w-4xl text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-on-surface leading-[1.1]"
        >
          {t.headline}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: 'easeOut' }}
          className="mt-6 max-w-2xl text-lg md:text-xl text-on-surface-muted leading-relaxed"
        >
          {t.subtitle}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease: 'easeOut' }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <Button variant="primary" size="lg" href="#contact">
            {t.cta}
          </Button>
          <Button variant="secondary" size="lg" href="#projects">
            {t.ctaSecondary}
          </Button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-on-surface-muted"
      >
        <span className="text-xs tracking-widest uppercase">{t.scrollHint}</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
    </>
  )
}
