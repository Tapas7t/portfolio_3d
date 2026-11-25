import React, { useState } from 'react'
import type { ProjectItem } from '../../types'
import { ArrowUpRight, Info } from 'lucide-react'
import { ProjectDetailModal } from './ProjectDetailModal'
import { TiltCard } from './TiltCard'

interface ProjectCardProps {
  project: ProjectItem
  index: number
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <div data-cinematic="card" data-reveal="card" className="h-full will-change-transform">
        <TiltCard
          maxTilt={5}
          scaleOnHover={1.018}
          spotlightColor="rgba(200, 138, 88, 0.10)"
          data-animate="project-card"
          className="group relative border border-[#E0D5C1] bg-[#FBF8F3] p-6 sm:p-10 hover:border-[#461B22] shadow-sm hover:shadow-xl flex flex-col justify-between h-full transition-all duration-500 text-[#191615]"
        >
          <div>
            {/* Visual Cover Slot - Clickable to open modal with gentle zoom */}
            <div
              data-animate="project-visual"
              onClick={() => setModalOpen(true)}
              className="relative w-full aspect-[16/9] mb-8 bg-gradient-to-br from-[#2C0D13] via-[#191615] to-[#3D141E] border border-[#73503B]/30 flex flex-col items-center justify-center p-6 text-center overflow-hidden will-change-transform cursor-pointer group-hover:border-[#461B22] transition-colors duration-500"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setModalOpen(true)
                }
              }}
              aria-label={`Open architecture case study for ${project.title}`}
            >
              {/* Subtle Geometric Wireframe Background with Gentle Zoom Interaction */}
              <div
                className="absolute inset-0 opacity-20 flex items-center justify-center pointer-events-none transition-transform duration-700 ease-out group-hover:scale-105"
                aria-hidden="true"
              >
                <div className="w-72 h-72 border border-[#FBF8F3] rotate-12 rounded-lg transition-transform duration-700 ease-out group-hover:rotate-18 group-hover:scale-105" />
                <div className="w-56 h-56 border border-[#C88A58] -rotate-45 absolute transition-transform duration-700 ease-out group-hover:-rotate-30 group-hover:scale-105" />
              </div>

              <div className="relative z-10 space-y-2 pointer-events-none transition-transform duration-500 ease-out group-hover:-translate-y-0.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#C88A58] font-semibold px-2.5 py-1 bg-[#191615]/90 border border-[#73503B]/40 shadow-sm inline-flex items-center gap-1.5 transition-colors duration-300 group-hover:border-[#C88A58]">
                  <span>Inspect Case Study</span>
                  <ArrowUpRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-[#C88A58]" />
                </span>
                <p className="font-serif italic text-2xl sm:text-3xl text-[#FBF8F3] group-hover:text-[#FFFFFF] transition-colors">
                  {project.title}
                </p>
                <p className="font-sans text-[11px] text-[#E0D5C1] uppercase tracking-wider">
                  {project.category} System
                </p>
              </div>
            </div>

            {/* Project Information Block */}
            <div data-animate="project-info" className="will-change-transform">
              {/* Top Metadata Line */}
              <div className="flex items-center justify-between gap-4 mb-4 pb-4 border-b border-[#73503B]/20">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-[#461B22] font-semibold">
                    [0{index + 1}]
                  </span>
                  <span className="font-sans text-xs uppercase tracking-[0.2em] text-[#73503B] font-medium">
                    {project.category}
                  </span>
                </div>

                {/* Status Badge */}
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-sans tracking-wide uppercase border border-[#E0D5C1] bg-[#F0E6D6] text-[#523828]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C88A58]" />
                  {project.status}
                </span>
              </div>

              {/* Title & Tagline */}
              <h3 className="font-serif text-3xl sm:text-4xl text-[#461B22] group-hover:text-[#5A232C] transition-colors mb-2">
                {project.title}
              </h3>
              <p className="font-sans text-sm sm:text-base text-[#523828] font-normal leading-relaxed mb-4">
                {project.subtitle}
              </p>

              {/* Short Summary */}
              <p className="font-sans text-xs sm:text-sm text-[#73503B] leading-relaxed mb-6 font-normal">
                {project.summary}
              </p>

              {/* Inspect Details Trigger Button with Directional Feedback */}
              <div className="mb-6">
                <button
                  onClick={() => setModalOpen(true)}
                  className="group/btn inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#461B22] hover:text-[#5A232C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#461B22] py-1 rounded cursor-pointer font-medium"
                  aria-haspopup="dialog"
                >
                  <Info className="w-3.5 h-3.5 text-[#C88A58] transition-transform duration-300 group-hover/btn:scale-110 group-hover/btn:rotate-6" />
                  <span className="underline decoration-[#C88A58] underline-offset-4 group-hover/btn:text-[#5A232C] transition-colors">
                    View Architecture & Details
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Tech Tags & Actions */}
          <div>
            <div className="flex flex-wrap gap-2 mb-6">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 text-[11px] font-mono tracking-tight text-[#523828] bg-[#F0E6D6] border border-[#E0D5C1] hover:border-[#461B22] transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="pt-4 border-t border-[#73503B]/20 flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono text-xs text-[#73503B]">
                Year / {project.year}
              </span>

              <div className="flex items-center gap-4">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link text-xs uppercase tracking-wider text-[#523828] hover:text-[#461B22] inline-flex items-center gap-1 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#461B22]"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#C88A58] transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                  </a>
                ) : (
                  <span className="text-xs uppercase tracking-wider text-[#73503B]/50 cursor-not-allowed">
                    Repo Private
                  </span>
                )}

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link text-xs uppercase tracking-wider text-[#461B22] hover:text-[#5A232C] font-semibold inline-flex items-center gap-1 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#461B22]"
                    aria-label={`Live Demo of ${project.title}`}
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#C88A58] transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                  </a>
                ) : (
                  <span className="text-xs uppercase tracking-wider text-[#73503B]/50 cursor-not-allowed">
                    Demo Staging
                  </span>
                )}
              </div>
            </div>
          </div>
        </TiltCard>
      </div>

      {/* Accessible Case Study Dialog */}
      <ProjectDetailModal
        project={modalOpen ? project : null}
        onClose={() => setModalOpen(false)}
      />
    </>
  )
}
