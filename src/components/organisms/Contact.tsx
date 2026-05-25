'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MessageSquare } from 'lucide-react'
import Button from '@/components/atoms/Button'
import { GithubIcon, LinkedinIcon, WhatsAppIcon } from '@/components/atoms/SocialIcons'
import { socialLinks } from '@/lib/data'

interface ContactDict {
  sectionLabel: string
  title: string
  subtitle: string
  cta: string
  form: {
    name: string
    namePlaceholder: string
    email: string
    emailPlaceholder: string
    message: string
    messagePlaceholder: string
    submit: string
    sending: string
    success: string
    error: string
  }
  or: string
}

export default function Contact({ t }: { t: ContactDict }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    await new Promise((r) => setTimeout(r, 600))
    const mailto = `mailto:${socialLinks.email}?subject=Project Inquiry from ${form.name}&body=${encodeURIComponent(form.message)}`
    window.location.href = mailto
    setStatus('success')
  }

  const directLinks = [
    { Icon: Mail, label: socialLinks.email, href: `mailto:${socialLinks.email}` },
    { Icon: WhatsAppIcon, label: '+591 6573 0961', href: socialLinks.whatsapp },
    { Icon: LinkedinIcon, label: 'linkedin.com/in/mijael-balderrama', href: socialLinks.linkedin },
    { Icon: GithubIcon, label: 'github.com/Setsu548', href: socialLinks.github },
  ]

  return (
    <section id="contact" className="relative z-1 py-24 md:py-32 bg-surface-dim/35">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left — copy + direct links */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <span className="text-xs font-semibold tracking-widest uppercase text-primary mb-3 block">
              {t.sectionLabel}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-on-surface tracking-tight mb-5">
              {t.title}
            </h2>
            <p className="text-on-surface-muted leading-relaxed mb-10">{t.subtitle}</p>

            <Button variant="primary" size="lg" href={socialLinks.whatsapp} className="mb-10">
              {t.cta}
            </Button>

            <p className="text-xs tracking-widest uppercase text-on-surface-muted mb-5">
              {t.or}
            </p>

            <div className="flex flex-col gap-4">
              {directLinks.map(({ Icon, label, href }) => (
                <motion.a
                  key={href}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-lg font-semibold text-on-surface-muted hover:text-accent transition-colors duration-200 group"
                  whileHover={{ x: 4 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                >
                  <motion.span
                    className="shrink-0 w-8 h-8 flex items-center justify-center rounded bg-surface-low border border-outline-subtle text-primary group-hover:text-accent group-hover:border-accent transition-colors duration-200"
                    whileHover={{ scale: 1.2 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                  >
                    <Icon />
                  </motion.span>
                  {label}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right — contact form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          >
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-5 p-8 rounded-lg bg-surface-low border border-outline-subtle"
            >
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="name"
                  className="text-xs font-semibold tracking-wide text-on-surface-muted uppercase"
                >
                  {t.form.name}
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="h-11 px-4 rounded bg-surface-mid border border-outline-subtle text-on-surface text-sm focus:outline-none focus:border-accent transition-colors"
                  placeholder={t.form.namePlaceholder}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="email"
                  className="text-xs font-semibold tracking-wide text-on-surface-muted uppercase"
                >
                  {t.form.email}
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="h-11 px-4 rounded bg-surface-mid border border-outline-subtle text-on-surface text-sm focus:outline-none focus:border-accent transition-colors"
                  placeholder={t.form.emailPlaceholder}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="message"
                  className="text-xs font-semibold tracking-wide text-on-surface-muted uppercase"
                >
                  {t.form.message}
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="px-4 py-3 rounded bg-surface-mid border border-outline-subtle text-on-surface text-sm focus:outline-none focus:border-accent transition-colors resize-none"
                  placeholder={t.form.messagePlaceholder}
                />
              </div>

              {status === 'success' ? (
                <p className="text-sm text-primary text-center py-2">{t.form.success}</p>
              ) : status === 'error' ? (
                <p className="text-sm text-red-400 text-center py-2">{t.form.error}</p>
              ) : (
                <Button
                  type="submit"
                  variant="primary"
                  disabled={status === 'sending'}
                  className="w-full"
                >
                  <MessageSquare size={16} />
                  {status === 'sending' ? t.form.sending : t.form.submit}
                </Button>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
