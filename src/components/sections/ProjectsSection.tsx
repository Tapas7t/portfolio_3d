import React from 'react'
import { projectsConfig } from '../../config/projects'
import { SectionLabel } from '../ui/SectionLabel'
import { EditorialHeading } from '../ui/EditorialHeading'
import { ProjectCard } from '../ui/ProjectCard'

export const ProjectsSection: React.FC = () => {
  return (
    <section 
      id="projects" 
      className="py-28 sm:py-36 px-6 sm:px-12 max-w-[1440px] mx-auto border-t border-[#350D19]/40 scroll-mt-20"
      aria-label="Selected Projects Showcase"
    >
      <div className="space-y-6 mb-16 max-w-4xl">
        <SectionLabel number="05" label="Selected Works / Case Studies" />
        <EditorialHeading
          title="Practical software built for"
          italicWord="real operational needs."
          subtitle="Three core full-stack platforms reflecting authentic scope, clear architecture, and measurable utility — without exaggerated metrics or fictional features."
        />
      </div>

      {/* 3 Large Editorial Project Showcases */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {projectsConfig.map((project, idx) => (
          <ProjectCard key={project.id} project={project} index={idx} />
        ))}
      </div>
    </section>
  )
}
