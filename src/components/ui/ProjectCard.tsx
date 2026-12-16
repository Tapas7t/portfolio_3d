import React, { useState } from 'react'
import type { ProjectItem } from '../../types'
import { ArrowUpRight, Info, Layers } from 'lucide-react'
import { ProjectDetailModal } from './ProjectDetailModal'
import { TiltCard } from './TiltCard'

interface ProjectCardProps {
  project: ProjectItem
  index: number
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const [modalOpen, setModalOpen] = useState(false)
  const [modalTab, setModalTab] = useState<'architecture' | 'details'>('details')

  return (
    <>
      <div data-cinematic="card" data-reveal="card" className="h-full will-change-transform">
        <TiltCard
          maxTilt={5}
          scaleOnHover={1.018}
          spotlightColor="rgba(200, 138, 88, 0.10)"
          data-animate="project-card"
          onClick={() => {
            setModalTab('details')
            setModalOpen(true)
          }}
          className="group relative cursor-pointer border border-[#E0D5C1] bg-[#FBF8F3] p-5 sm:p-6 lg:p-6 xl:p-7 hover:border-[#461B22] shadow-sm hover:shadow-xl flex flex-col justify-between h-full transition-all duration-500 text-[#191615]"
        >
          <div>
            {/* Visual Cover Slot - Clickable to open modal with gentle zoom */}
            <div
              data-animate="project-visual"
              onClick={(e) => {
                e.stopPropagation()
                setModalTab('architecture')
                setModalOpen(true)
              }}
              className="relative w-full aspect-[16/8] sm:aspect-[16/8.5] mb-4 sm:mb-5 bg-gradient-to-br from-[#2C0D13] via-[#191615] to-[#3D141E] border border-[#73503B]/30 flex flex-col items-center justify-center p-4 sm:p-5 text-center overflow-hidden will-change-transform cursor-pointer group-hover:border-[#461B22] transition-colors duration-500"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setModalTab('architecture')
                  setModalOpen(true)
                }
              }}
              aria-label={`Open architecture case study for ${project.title}`}
            >
              {/* Cover Image or Geometric Wireframe Fallback */}
              {project.coverImage ? (
                <>
                  <img
                    src={project.coverImage}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#191615]/65 via-transparent to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                  <div className="relative z-10 mt-auto self-start pointer-events-none transition-transform duration-500 ease-out group-hover:-translate-y-0.5">
                    <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-[#C88A58] font-semibold px-2 py-0.5 bg-[#191615]/90 border border-[#73503B]/40 shadow-sm inline-flex items-center gap-1.5 transition-colors duration-300 group-hover:border-[#C88A58]">
                      <span>Inspect Case Study</span>
                      <ArrowUpRight className="w-2.5 h-2.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-[#C88A58]" />
                    </span>
                  </div>
                </>
              ) : (
                <>
                  {/* Subtle Geometric Wireframe Background with Gentle Zoom Interaction */}
                  <div
                    className="absolute inset-0 opacity-20 flex items-center justify-center pointer-events-none transition-transform duration-700 ease-out group-hover:scale-105"
                    aria-hidden="true"
                  >
                    <div className="w-56 h-56 border border-[#FBF8F3] rotate-12 rounded-lg transition-transform duration-700 ease-out group-hover:rotate-18 group-hover:scale-105" />
                    <div className="w-44 h-44 border border-[#C88A58] -rotate-45 absolute transition-transform duration-700 ease-out group-hover:-rotate-30 group-hover:scale-105" />
                  </div>

                  <div className="relative z-10 space-y-1.5 pointer-events-none transition-transform duration-500 ease-out group-hover:-translate-y-0.5">
                    <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-[#C88A58] font-semibold px-2 py-0.5 bg-[#191615]/90 border border-[#73503B]/40 shadow-sm inline-flex items-center gap-1.5 transition-colors duration-300 group-hover:border-[#C88A58]">
                      <span>Inspect Case Study</span>
                      <ArrowUpRight className="w-2.5 h-2.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-[#C88A58]" />
                    </span>
                    <p className="font-serif italic text-xl sm:text-2xl text-[#FBF8F3] group-hover:text-[#FFFFFF] transition-colors">
                      {project.title}
                    </p>
                    <p className="font-sans text-[10px] text-[#E0D5C1] uppercase tracking-wider">
                      {project.category} System
                    </p>
                  </div>
                </>
              )}
            </div>

            {/* Project Information Block */}
            <div data-animate="project-info" className="will-change-transform">
              {/* Top Metadata Line */}
              <div className="flex items-center justify-between gap-3 mb-3 pb-2.5 border-b border-[#73503B]/20">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs text-[#461B22] font-semibold">
                    0{index + 1}
                  </span>
                  <span className="font-sans text-[11px] uppercase tracking-[0.18em] text-[#73503B] font-medium">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Title & Tagline */}
              <h3 className="font-serif text-2xl lg:text-2xl xl:text-3xl text-[#461B22] group-hover:text-[#5A232C] transition-colors mb-1">
                {project.title}
              </h3>
              <p className="font-sans text-xs sm:text-[13px] text-[#523828] font-normal leading-snug mb-2 line-clamp-1">
                {project.subtitle}
              </p>

              {/* Short Summary */}
              <p className="font-sans text-[11px] sm:text-xs text-[#73503B] leading-relaxed mb-3.5 font-normal line-clamp-2 xl:line-clamp-3">
                {project.summary}
              </p>

              {/* Two Distinct Actions: View Architecture & View Details */}
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setModalTab('architecture')
                    setModalOpen(true)
                  }}
                  className="group/btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#C88A58]/50 bg-[#F0E6D6]/80 text-[#461B22] hover:bg-[#461B22] hover:text-[#FBF8F3] hover:border-[#461B22] text-[11px] uppercase tracking-wider font-sans font-medium transition-all duration-200 cursor-pointer shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A58]"
                  aria-haspopup="dialog"
                  aria-label={`View architecture for ${project.title}`}
                >
                  <Layers className="w-3.5 h-3.5 text-[#C88A58] group-hover/btn:text-[#FBF8F3] transition-colors" />
                  <span>View Architecture</span>
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setModalTab('details')
                    setModalOpen(true)
                  }}
                  className="group/btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-[#E0D5C1] bg-[#FBF8F3] text-[#523828] hover:border-[#461B22] hover:text-[#461B22] text-[11px] uppercase tracking-wider font-sans font-medium transition-all duration-200 cursor-pointer shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#461B22]"
                  aria-haspopup="dialog"
                  aria-label={`View details for ${project.title}`}
                >
                  <Info className="w-3.5 h-3.5 text-[#C88A58] group-hover/btn:text-[#461B22] transition-colors" />
                  <span>View Details</span>
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Tech Tags & Actions */}
          <div>
            <div className="flex flex-wrap gap-1.5 mb-3.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 text-[10px] font-mono tracking-tight text-[#523828] bg-[#F0E6D6] border border-[#E0D5C1] hover:border-[#461B22] transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="pt-2 border-t border-[#73503B]/20 flex items-center justify-between gap-3 text-xs">
              <span className="font-mono text-[11px] text-[#73503B]">
                Year / {project.year}
              </span>

              <div className="flex items-center gap-2 sm:gap-3 text-[11px]">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="group/link uppercase tracking-wider text-[#523828] hover:text-[#461B22] min-h-[44px] px-1 inline-flex items-center gap-1 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#461B22] rounded"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3 h-3 text-[#C88A58] transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                  </a>
                ) : (
                  <span className="uppercase tracking-wider text-[#73503B]/50 cursor-not-allowed min-h-[44px] inline-flex items-center">
                    Repo Private
                  </span>
                )}

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="group/link uppercase tracking-wider text-[#461B22] hover:text-[#5A232C] font-semibold min-h-[44px] px-1 inline-flex items-center gap-1 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#461B22] rounded"
                    aria-label={`Live Demo of ${project.title}`}
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-3 h-3 text-[#C88A58] transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                  </a>
                ) : (
                  <span className="uppercase tracking-wider text-[#73503B]/50 cursor-not-allowed min-h-[44px] inline-flex items-center">
                    Demo Staging
                  </span>
                )}
              </div>
            </div>
          </div>
        </TiltCard>
      </div>

      {/* Accessible Case Study Dialog Portaled to Document Body */}
      <ProjectDetailModal
        project={modalOpen ? project : null}
        initialTab={modalTab}
        onClose={() => setModalOpen(false)}
      />
    </>
  )
}
