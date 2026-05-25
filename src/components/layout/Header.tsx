'use client'

import { useState, useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Logo from '@/components/atoms/Logo'
import AudioPlayer from '@/components/atoms/AudioPlayer'

interface NavDict {
  services: string
  projects: string
  techStack: string
  whyUs: string
  pricing: string
  contact: string
  cta: string
}

interface HeaderProps {
  t: NavDict
  lang: string
}

const navItems = [
  { label: 'services', href: '#services' },
  { label: 'projects', href: '#projects' },
  { label: 'techStack', href: '#tech-stack' },
  { label: 'whyUs', href: '#why-us' },
  { label: 'pricing', href: '#pricing' },
  { label: 'contact', href: '#contact' },
] as const

export default function Header({ t, lang }: HeaderProps) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [logoHovered, setLogoHovered] = useState(false)
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const switchLocale = () => {
    const next = lang === 'en' ? 'es' : 'en'
    const newPath = pathname.replace(/^\/[a-z]{2}/, `/${next}`)
    router.push(newPath)
    setOpen(false)
  }

  const handleNavClick = () => setOpen(false)

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-surface/90 backdrop-blur-md border-b border-outline-subtle'
          : 'bg-transparent'
      }`}
    >
      {/* Audio player anchored to the top bar — h-20 keeps it out of the mobile menu */}
      <div className="absolute left-3 md:left-5 top-0 h-20 flex items-center z-10">
        <AudioPlayer />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          onHoverStart={() => setLogoHovered(true)}
          onHoverEnd={() => setLogoHovered(false)}
          className="mt-1"
        >
          <Link href={`/${lang}`} aria-label="Micho Dev — Home" className="flex items-center gap-3">
            <Logo size={88} variant="light" color={logoHovered ? '#e9c349' : undefined} />
          </Link>
        </motion.div>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
          {navItems.map(({ label, href }) => (
            <motion.a
              key={label}
              href={href}
              className="px-3 py-2 text-lg font-semibold text-on-surface-muted hover:text-accent transition-colors duration-300 rounded inline-block"
              whileHover={{ scale: 1.12 }}
              transition={{ type: 'spring', stiffness: 350, damping: 18 }}
            >
              {t[label]}
            </motion.a>
          ))}
        </nav>

        {/* Desktop right */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={switchLocale}
            className="px-2.5 py-1 text-xs font-semibold tracking-widest uppercase border border-outline-subtle rounded text-on-surface-muted hover:border-primary hover:text-primary transition-colors"
            aria-label={`Switch to ${lang === 'en' ? 'Spanish' : 'English'}`}
          >
            {lang === 'en' ? 'ES' : 'EN'}
          </button>
          <a
            href="#contact"
            className="px-4 py-2 text-sm font-semibold rounded bg-accent text-accent-dark hover:bg-accent/90 hover:text-accent-dark transition-colors duration-300"
          >
            {t.cta}
          </a>
        </div>

        {/* Mobile: lang + hamburger */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={switchLocale}
            className="px-2 py-1 text-xs font-semibold tracking-widest uppercase border border-outline-subtle rounded text-on-surface-muted"
            aria-label={`Switch language`}
          >
            {lang === 'en' ? 'ES' : 'EN'}
          </button>
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="p-2 text-on-surface-muted hover:text-on-surface transition-colors"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-surface-low border-t border-outline-subtle">
          <nav className="flex flex-col py-4" aria-label="Mobile navigation">
            {navItems.map(({ label, href }) => (
              <motion.a
                key={label}
                href={href}
                onClick={handleNavClick}
                className="px-6 py-3 text-lg font-semibold text-on-surface-muted hover:text-accent hover:bg-surface-high transition-colors duration-300 inline-block"
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 350, damping: 18 }}
              >
                {t[label]}
              </motion.a>
            ))}
            <div className="px-6 pt-4 pb-2">
              <a
                href="#contact"
                onClick={handleNavClick}
                className="flex items-center justify-center h-10 px-4 text-sm font-semibold rounded bg-accent text-accent-dark"
              >
                {t.cta}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
