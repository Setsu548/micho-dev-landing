'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Clock } from 'lucide-react'
import Badge from '@/components/atoms/Badge'
import { GithubIcon } from '@/components/atoms/SocialIcons'

interface ProjectCardProps {
  name: string
  description: string
  tech: string[]
  githubUrl: string | null
  caseStudyUrl: string | null
  viewCaseLabel: string
  comingSoonLabel: string
  index: number
  isPlaceholder?: boolean
}

export default function ProjectCard({
  name,
  description,
  tech,
  githubUrl,
  caseStudyUrl,
  viewCaseLabel,
  comingSoonLabel,
  index,
  isPlaceholder = false,
}: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.55, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      whileHover={
        !isPlaceholder
          ? {
              y: -6,
              scale: 1.02,
              boxShadow: '0 16px 40px rgba(55,138,221,0.15), 0 4px 12px rgba(0,0,0,0.25)',
              transition: { duration: 0.2, ease: 'easeOut' },
            }
          : undefined
      }
      className={`group flex flex-col gap-5 p-7 rounded-lg border transition-colors duration-300 ${
        isPlaceholder
          ? 'bg-surface-mid border-outline-subtle/50 opacity-60'
          : 'bg-surface-low border-outline-subtle hover:border-primary/40'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-xl font-semibold text-on-surface group-hover:text-accent transition-colors duration-300 tracking-tight">{name}</h3>
        {isPlaceholder && (
          <span className="flex items-center gap-1.5 text-xs text-on-surface-muted">
            <Clock size={13} />
            {comingSoonLabel}
          </span>
        )}
      </div>

      <p className="text-sm leading-relaxed text-on-surface-muted group-hover:text-accent transition-colors duration-300 flex-1">{description}</p>

      {tech.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {tech.map((t) => (
            <Badge key={t} variant="teal">
              {t}
            </Badge>
          ))}
        </div>
      )}

      {!isPlaceholder && (
        <div className="flex items-center gap-4 pt-1">
          {caseStudyUrl && (
            <a
              href={caseStudyUrl}
              className="flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent/80 transition-colors"
            >
              <ExternalLink size={14} />
              {viewCaseLabel}
            </a>
          )}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm text-on-surface-muted hover:text-on-surface transition-colors"
            >
              <GithubIcon size={14} />
              GitHub
            </a>
          )}
        </div>
      )}
    </motion.article>
  )
}
