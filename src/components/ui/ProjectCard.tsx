import React, { useState } from 'react'
import type { ProjectItem } from '../../types'
import { ArrowUpRight, Info } from 'lucide-react'
import { ProjectDetailModal } from './ProjectDetailModal'

interface ProjectCardProps {
  project: ProjectItem
  index: number
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <article 
        data-animate="project-card"
        className="group relative border border-[#350D19]/50 bg-gradient-to-b from-[#100E10] via-[#120B0F] to-[#100E10] p-6 sm:p-10 transition-all duration-500 hover:border-[#581526] hover:shadow-xl hover:shadow-[#350D19]/10 flex flex-col justify-between will-change-transform"
      >
        <div>
          {/* Visual Cover Slot - Clickable to open modal */}
          <div 
            data-animate="project-visual"
            onClick={() => setModalOpen(true)}
            className="relative w-full aspect-[16/9] mb-8 bg-gradient-to-br from-[#1A0A10] via-[#100E10] to-[#250B15] border border-[#350D19]/60 flex flex-col items-center justify-center p-6 text-center overflow-hidden will-change-transform transition-all cursor-pointer group-hover:border-[#581526]/80"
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
            {/* Subtle Geometric Wireframe Background with Controlled Parallax Hover */}
            <div className="absolute inset-0 opacity-20 flex items-center justify-center pointer-events-none" aria-hidden="true">
              <div className="w-72 h-72 border border-[#E8E6E4] rotate-12 rounded-lg transition-transform duration-700 ease-out group-hover:scale-110 group-hover:rotate-18" />
              <div className="w-56 h-56 border border-[#581526] -rotate-45 absolute transition-transform duration-700 ease-out group-hover:scale-95 group-hover:-rotate-30" />
            </div>

            <div className="relative z-10 space-y-2 pointer-events-none">
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#E24A6F] font-semibold px-2.5 py-1 bg-[#100E10]/85 border border-[#350D19]/80">
                Inspect Case Study
              </span>
              <p className="font-serif italic text-2xl sm:text-3xl text-[#F7F5F2] group-hover:text-[#FFFFFF] transition-colors">
                {project.title}
              </p>
              <p className="font-sans text-[11px] text-[#9E98A3] uppercase tracking-wider">
                {project.category} System
              </p>
            </div>
          </div>

          {/* Project Information Block */}
          <div data-animate="project-info" className="will-change-transform">
            {/* Top Metadata Line */}
            <div className="flex items-center justify-between gap-4 mb-4 pb-4 border-b border-[#350D19]/30">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-[#E24A6F] font-semibold">
                  [0{index + 1}]
                </span>
                <span className="font-sans text-xs uppercase tracking-[0.2em] text-[#9E98A3]">
                  {project.category}
                </span>
              </div>
              
              {/* Status Badge */}
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-sans tracking-wide uppercase border border-[#350D19] bg-[#100E10] text-[#E8E6E4]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E24A6F]" />
                {project.status}
              </span>
            </div>

            {/* Title & Tagline */}
            <h3 className="font-serif text-3xl sm:text-4xl text-[#F7F5F2] group-hover:text-[#FFFFFF] transition-colors mb-2">
              {project.title}
            </h3>
            <p className="font-sans text-sm sm:text-base text-[#E8E6E4] font-normal leading-relaxed mb-4">
              {project.subtitle}
            </p>

            {/* Short Summary */}
            <p className="font-sans text-xs sm:text-sm text-[#9E98A3] leading-relaxed mb-6 font-light">
              {project.summary}
            </p>

            {/* Inspect Details Trigger Button */}
            <div className="mb-6">
              <button
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#E8E6E4] hover:text-[#FFFFFF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E24A6F] py-1 rounded"
                aria-haspopup="dialog"
              >
                <Info className="w-3.5 h-3.5 text-[#E24A6F]" />
                <span className="underline decoration-[#E24A6F] underline-offset-4">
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
                className="px-2.5 py-1 text-[11px] font-mono tracking-tight text-[#E8E6E4] bg-[#350D19]/30 border border-[#350D19]/60"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="pt-4 border-t border-[#350D19]/30 flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono text-xs text-[#9E98A3]">
              Year / {project.year}
            </span>

            <div className="flex items-center gap-4">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs uppercase tracking-wider text-[#E8E6E4] hover:text-[#FFFFFF] inline-flex items-center gap-1 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#581526]"
                  aria-label={`View ${project.title} on GitHub`}
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span className="text-xs uppercase tracking-wider text-[#858187]/60 cursor-not-allowed">
                  Repo Private
                </span>
              )}

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs uppercase tracking-wider text-[#FFFFFF] hover:text-[#F7F5F2] inline-flex items-center gap-1 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FFFFFF]"
                  aria-label={`Live Demo of ${project.title}`}
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span className="text-xs uppercase tracking-wider text-[#858187]/60 cursor-not-allowed">
                  Demo Staging
                </span>
              )}
            </div>
          </div>
        </div>
      </article>

      {/* Accessible Case Study Dialog */}
      <ProjectDetailModal
        project={modalOpen ? project : null}
        onClose={() => setModalOpen(false)}
      />
    </>
  )
}
