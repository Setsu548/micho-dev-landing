'use client'

import { Mail } from 'lucide-react'
import { motion } from 'framer-motion'
import Logo from '@/components/atoms/Logo'
import { GithubIcon, LinkedinIcon } from '@/components/atoms/SocialIcons'
import { socialLinks } from '@/lib/data'

interface FooterProps {
  tagline: string
  rights: string
  lang: string
}

export default function Footer({ tagline, rights, lang }: FooterProps) {
  const year = new Date().getFullYear()

  return (
    <footer className="relative z-1 border-t border-outline-subtle bg-surface-dim/55">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-8 flex flex-col md:flex-row items-center md:items-start justify-between gap-5">
        {/* Brand */}
        <div className="flex flex-col items-center md:items-start gap-3">
          <Logo size={120} variant="light" />
          <p className="text-lg text-on-surface-muted max-w-60 text-center md:text-left leading-relaxed">
            {tagline}
          </p>
        </div>

        {/* Social links */}
        <div className="flex items-center gap-4">
          <motion.a
            href={`mailto:${socialLinks.email}`}
            aria-label="Email"
            whileHover={{ scale: 1.25 }}
            transition={{ type: 'spring', stiffness: 350, damping: 18 }}
            className="p-2 rounded text-on-surface-muted hover:text-accent border border-outline-subtle hover:border-accent transition-colors duration-300"
          >
            <Mail size={24} />
          </motion.a>
          <motion.a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            whileHover={{ scale: 1.25 }}
            transition={{ type: 'spring', stiffness: 350, damping: 18 }}
            className="p-2 rounded text-on-surface-muted hover:text-accent border border-outline-subtle hover:border-accent transition-colors duration-300"
          >
            <GithubIcon size={24} />
          </motion.a>
          <motion.a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            whileHover={{ scale: 1.25 }}
            transition={{ type: 'spring', stiffness: 350, damping: 18 }}
            className="p-2 rounded text-on-surface-muted hover:text-accent border border-outline-subtle hover:border-accent transition-colors duration-300"
          >
            <LinkedinIcon size={24} />
          </motion.a>
        </div>
      </div>

      <div className="border-t border-outline-subtle">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="text-lg text-on-surface-muted">© {year} Micho Dev. {rights}</span>
          <div className="flex items-center gap-4">
            <a href={`/${lang === 'en' ? 'es' : 'en'}`} className="text-lg hover:text-on-surface transition-colors text-on-surface-muted">
              {lang === 'en' ? 'Español' : 'English'}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
