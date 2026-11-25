import React, { useEffect, useRef } from 'react'
import type { ProjectItem } from '../../types'
import { X, ArrowUpRight, Layers, CheckCircle2, AlertCircle } from 'lucide-react'

interface ProjectDetailModalProps {
  project: ProjectItem | null
  onClose: () => void
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden'
      setTimeout(() => closeBtnRef.current?.focus(), 50)

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          e.preventDefault()
          onClose()
        }
      }

      window.addEventListener('keydown', handleKeyDown)
      return () => {
        document.body.style.overflow = ''
        window.removeEventListener('keydown', handleKeyDown)
      }
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-[#100E10]/90 backdrop-blur-xl animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        ref={modalRef}
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#100E10] border border-[#581526] p-6 sm:p-10 shadow-2xl flex flex-col justify-between"
      >
        {/* Top Header */}
        <div>
          <div className="flex items-center justify-between pb-6 border-b border-[#350D19]/40 mb-6">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-[#D98A9D] font-medium tracking-wide">[CASE STUDY]</span>
              <span className="font-sans text-xs uppercase tracking-widest text-[#B9B2B2]">
                {project.category}
              </span>
            </div>

            <button
              ref={closeBtnRef}
              onClick={onClose}
              className="p-2 rounded-full border border-[#350D19] text-[#B9B2B2] hover:text-[#FFFFFF] hover:border-[#581526] hover:bg-[#350D19]/30 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#581526]"
              aria-label="Close project modal (Escape)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Title & Status */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <h3 id="modal-project-title" className="font-serif text-3xl sm:text-5xl text-[#F7F5F2]">
              {project.title}
            </h3>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-sans tracking-wide uppercase border border-[#350D19] bg-[#160A10] text-[#E8E6E4] self-start sm:self-auto">
              <span className="w-2 h-2 rounded-full bg-[#D98A9D]" />
              {project.status}
            </span>
          </div>

          <p className="font-sans text-base sm:text-lg text-[#E8E6E4] font-normal mb-8 leading-relaxed">
            {project.subtitle}
          </p>

          {/* Problem Statement Box */}
          <div className="p-5 bg-[#160B11]/50 border border-[#350D19]/50 mb-8 space-y-2">
            <p className="font-sans text-xs uppercase tracking-wider text-[#E8E6E4] font-medium flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-[#D98A9D]" />
              The Problem & Operational Need:
            </p>
            <p className="font-sans text-sm text-[#B9B2B2] leading-relaxed font-light">
              {project.problemStatement}
            </p>
          </div>

          {/* Architecture & Engineering Focus */}
          <div className="mb-8 space-y-3">
            <p className="font-sans text-xs uppercase tracking-wider text-[#E8E6E4] font-medium flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#D98A9D]" />
              Architectural Highlights & Engineering Solutions:
            </p>
            <div className="space-y-2.5">
              {project.architectureHighlights.map((highlight, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 bg-[#100E10] border border-[#350D19]/30">
                  <CheckCircle2 className="w-4 h-4 text-[#D98A9D] mt-0.5 flex-shrink-0" />
                  <p className="font-sans text-xs sm:text-sm text-[#E8E6E4] leading-relaxed">
                    {highlight}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Full Tech Stack Tags */}
          <div className="mb-8">
            <p className="font-sans text-xs uppercase tracking-wider text-[#B9B2B2] mb-3">
              Technologies & Frameworks
            </p>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-xs font-mono tracking-tight text-[#E8E6E4] bg-[#350D19]/25 border border-[#350D19]/50"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-6 border-t border-[#350D19]/40 flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-xs text-[#B9B2B2]">
            Production Slot / {project.year}
          </span>

          <div className="flex items-center gap-4">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#350D19] bg-[#100E10] text-xs font-sans uppercase tracking-wider text-[#E8E6E4] hover:text-[#FFFFFF] hover:border-[#581526] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#581526]"
              >
                <span>GitHub Repository</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            ) : (
              <span className="px-3 py-1.5 border border-[#350D19]/30 text-xs font-mono text-[#B9B2B2]/80">
                Code Private (Configurable in projects.ts)
              </span>
            )}

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#581526] hover:bg-[#350D19] text-xs font-sans uppercase tracking-wider text-[#FFFFFF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
              >
                <span>Launch Live System</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            ) : (
              <span className="px-3 py-1.5 border border-[#350D19]/30 text-xs font-mono text-[#B9B2B2]/80">
                Demo Staging (Configurable in projects.ts)
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
