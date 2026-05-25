'use client'

import { motion } from 'framer-motion'
import ProjectCard from '@/components/molecules/ProjectCard'
import { projects } from '@/lib/data'

interface ProjectsDict {
  sectionLabel: string
  title: string
  viewCase: string
  comingSoon: string
  krapus: string
  taxitexi: string
  third: string
}

export default function Projects({ t }: { t: ProjectsDict }) {
  const descriptions: Record<string, string> = {
    krapus: t.krapus,
    taxitexi: t.taxitexi,
    third: t.third,
  }

  return (
    <section id="projects" className="relative z-1 py-24 md:py-32 bg-surface-dim/35">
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              name={project.name}
              description={descriptions[project.descriptionKey] ?? ''}
              tech={project.tech}
              githubUrl={project.githubUrl}
              caseStudyUrl={project.caseStudyUrl}
              viewCaseLabel={t.viewCase}
              comingSoonLabel={t.comingSoon}
              index={i}
              isPlaceholder={project.id === 'third'}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
