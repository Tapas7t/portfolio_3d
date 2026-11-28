import React from 'react'
import { projectsConfig } from '../../config/projects'
import { SectionLabel } from '../ui/SectionLabel'
import { EditorialHeading } from '../ui/EditorialHeading'
import { ProjectCard } from '../ui/ProjectCard'
import { useCinematicSectionTransition } from '../../hooks/useCinematicSectionTransition'

export const ProjectsSection: React.FC = () => {
  const sectionRef = useCinematicSectionTransition<HTMLElement>({
    visibilityFirst: true,
    headingScale: 1.35,
    headingOrigin: 'left center',
    entranceStyle: 'showcase',
    cardSelector: '[data-cinematic="card"]',
    headerSelector: '[data-cinematic="header"]',
    titleSelector: '[data-cinematic="title"]',
    subtitleSelector: '[data-cinematic="subtitle"]',
    layeredChildrenSelector: '[data-animate="project-visual"], [data-animate="project-info"]',
    motionScale: 0.9,
  })

  return (
    <section 
      id="projects" 
      ref={sectionRef}
      className="relative z-20 pt-16 sm:pt-20 lg:pt-24 pb-20 sm:pb-28 px-5 sm:px-10 lg:px-12 max-w-[1440px] mx-auto border-t border-[#73503B]/20 scroll-mt-20 overflow-hidden text-[#191615]"
      aria-label="Selected Projects Showcase"
    >
      {/* Anchor alias for sitemap links */}
      <div id="work" className="absolute -top-24 pointer-events-none" aria-hidden="true" />
      {/* Cinematic Heading Focus Block */}
      <div data-cinematic="header" className="space-y-4 sm:space-y-5 mb-8 sm:mb-10 lg:mb-12 max-w-4xl will-change-transform">
        <div data-cinematic="subtitle" className="will-change-transform">
          <SectionLabel label="Selected Case Studies" />
        </div>
        <div data-cinematic="title" className="will-change-transform">
          <EditorialHeading
            disableReveal
            title="Practical software built for"
            italicWord="real operational needs."
            style="mask"
            subtitle="Three core full-stack platforms reflecting authentic scope, clear architecture, and measurable utility — without exaggerated metrics or fictional features."
          />
        </div>
      </div>

      {/* 3 Balanced Editorial Project Showcases (All 3 simultaneously fit desktop viewport; stacked on mobile/tablet) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {projectsConfig.map((project, idx) => (
          <ProjectCard key={project.id} project={project} index={idx} />
        ))}
      </div>
    </section>
  )
}
