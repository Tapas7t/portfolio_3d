import React from 'react'
import { projectsConfig } from '../../config/projects'
import { SectionLabel } from '../ui/SectionLabel'
import { EditorialHeading } from '../ui/EditorialHeading'
import { ProjectCard } from '../ui/ProjectCard'

export const ProjectsSection: React.FC = () => {
  return (
    <section 
      id="projects" 
      className="py-24 sm:py-32 px-6 sm:px-12 max-w-[1360px] mx-auto scroll-mt-20"
      aria-label="Featured Projects and Case Studies"
    >
      {/* Section Header */}
      <div className="space-y-6 mb-16">
        <SectionLabel number="02" label="Selected Works & Case Studies" />
        <EditorialHeading
          title="Engineered for"
          italicWord="utility & longevity."
          subtitle="A curated selection of real-world full-stack platforms, client systems, and generative tools. Built with modern architectures and zero artificial embellishment."
        />
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {projectsConfig.map((project, idx) => (
          <ProjectCard key={project.id} project={project} index={idx} />
        ))}
      </div>
    </section>
  )
}
