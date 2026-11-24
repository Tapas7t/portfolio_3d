import React, { useState } from 'react'
import { motion } from 'framer-motion'
import type { ProjectItem } from '../../types'
import { ArrowUpRight, Info } from 'lucide-react'
import { ProjectDetailModal } from './ProjectDetailModal'
import { TiltCard } from './TiltCard'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface ProjectCardProps {
  project: ProjectItem
  index: number
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const [modalOpen, setModalOpen] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  return (
    <>
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: index * 0.12 }}
        className="h-full"
      >
        <TiltCard
          maxTilt={5}
          scaleOnHover={1.015}
          spotlightColor="rgba(226, 74, 111, 0.08)"
          data-animate="project-card"
          className="group relative border border-[#350D19]/60 bg-gradient-to-b from-[#100E10] via-[#120B0F] to-[#100E10] p-6 sm:p-10 hover:border-[#581526] hover:shadow-2xl hover:shadow-[#350D19]/20 flex flex-col justify-between h-full transition-colors"
        >
          <div>
            {/* Visual Cover Slot - Clickable to open modal with gentle zoom */}
            <div 
              data-animate="project-visual"
              onClick={() => setModalOpen(true)}
              className="relative w-full aspect-[16/9] mb-8 bg-gradient-to-br from-[#1A0A10] via-[#100E10] to-[#250B15] border border-[#350D19]/60 flex flex-col items-center justify-center p-6 text-center overflow-hidden will-change-transform cursor-pointer group-hover:border-[#581526]/80"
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
                <div className="w-72 h-72 border border-[#E8E6E4] rotate-12 rounded-lg transition-transform duration-700 ease-out group-hover:rotate-18 group-hover:scale-105" />
                <div className="w-56 h-56 border border-[#E24A6F] -rotate-45 absolute transition-transform duration-700 ease-out group-hover:-rotate-30 group-hover:scale-105" />
              </div>

              <div className="relative z-10 space-y-2 pointer-events-none transition-transform duration-500 ease-out group-hover:-translate-y-0.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#E24A6F] font-semibold px-2.5 py-1 bg-[#100E10]/90 border border-[#350D19]/80 shadow-sm">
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

              {/* Inspect Details Trigger Button with Directional Feedback */}
              <div className="mb-6">
                <button
                  onClick={() => setModalOpen(true)}
                  className="group/btn inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#E8E6E4] hover:text-[#FFFFFF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E24A6F] py-1 rounded cursor-pointer"
                  aria-haspopup="dialog"
                >
                  <Info className="w-3.5 h-3.5 text-[#E24A6F] transition-transform duration-300 group-hover/btn:scale-110 group-hover/btn:rotate-6" />
                  <span className="underline decoration-[#E24A6F] underline-offset-4 group-hover/btn:text-[#FFFFFF] transition-colors">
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
                  className="px-2.5 py-1 text-[11px] font-mono tracking-tight text-[#E8E6E4] bg-[#350D19]/30 border border-[#350D19]/60 hover:border-[#E24A6F]/60 transition-colors"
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
                    className="group/link text-xs uppercase tracking-wider text-[#E8E6E4] hover:text-[#FFFFFF] inline-flex items-center gap-1 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#581526]"
                    aria-label={`View ${project.title} on GitHub`}
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                  </a>
                ) : (
                  <span className="text-xs uppercase tracking-wider text-[#9E98A3]/50 cursor-not-allowed">
                    Repo Private
                  </span>
                )}

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link text-xs uppercase tracking-wider text-[#FFFFFF] hover:text-[#F7F5F2] inline-flex items-center gap-1 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FFFFFF]"
                    aria-label={`Live Demo of ${project.title}`}
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                  </a>
                ) : (
                  <span className="text-xs uppercase tracking-wider text-[#9E98A3]/50 cursor-not-allowed">
                    Demo Staging
                  </span>
                )}
              </div>
            </div>
          </div>
        </TiltCard>
      </motion.div>

      {/* Accessible Case Study Dialog */}
      <ProjectDetailModal
        project={modalOpen ? project : null}
        onClose={() => setModalOpen(false)}
      />
    </>
  )
}
