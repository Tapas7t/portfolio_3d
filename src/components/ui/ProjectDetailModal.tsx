import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { ProjectItem } from '../../types'
import { X, ArrowUpRight, Layers, CheckCircle2, AlertCircle, FileText } from 'lucide-react'

export interface ProjectDetailModalProps {
  project: ProjectItem | null
  initialTab?: 'architecture' | 'details'
  onClose: () => void
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  initialTab = 'details',
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'architecture' | 'details'>(initialTab)
  const modalRef = useRef<HTMLDivElement>(null)
  const closeBtnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setActiveTab(initialTab)
  }, [initialTab, project])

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

  if (!project || typeof document === 'undefined') return null

  const modalContent = (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-[#191615]/80 backdrop-blur-xl animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        ref={modalRef}
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#FBF8F3] border border-[#E0D5C1] p-6 sm:p-10 shadow-2xl flex flex-col justify-between text-[#191615]"
      >
        {/* Top Header */}
        <div>
          <div className="flex items-center justify-between pb-5 border-b border-[#E0D5C1] mb-6">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-[#C88A58] font-semibold tracking-wide">[CASE STUDY]</span>
              <span className="font-sans text-xs uppercase tracking-widest text-[#73503B]">
                {project.category}
              </span>
            </div>

            <button
              ref={closeBtnRef}
              onClick={onClose}
              className="p-2 rounded-full border border-[#E0D5C1] text-[#73503B] hover:text-[#461B22] hover:border-[#461B22] hover:bg-[#F0E6D6] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#461B22] cursor-pointer"
              aria-label="Close project modal (Escape)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Title & Status */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-3">
            <h3 id="modal-project-title" className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#461B22]">
              {project.title}
            </h3>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-sans tracking-wide uppercase border border-[#E0D5C1] bg-[#F0E6D6] text-[#523828] self-start sm:self-auto">
              <span className="w-2 h-2 rounded-full bg-[#C88A58]" />
              {project.status}
            </span>
          </div>

          <p className="font-sans text-base sm:text-lg text-[#523828] font-normal mb-6 leading-relaxed">
            {project.subtitle}
          </p>

          {/* Dedicated View Switcher Tabs (View Architecture vs View Details) */}
          <div className="flex items-center gap-2 mb-6 p-1 bg-[#F0E6D6]/60 border border-[#E0D5C1] rounded-lg">
            <button
              type="button"
              onClick={() => setActiveTab('architecture')}
              className={`flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-md text-xs font-sans uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                activeTab === 'architecture'
                  ? 'bg-[#461B22] text-[#FBF8F3] shadow-sm'
                  : 'text-[#73503B] hover:text-[#461B22] hover:bg-[#FBF8F3]/60'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>System Architecture</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('details')}
              className={`flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-md text-xs font-sans uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                activeTab === 'details'
                  ? 'bg-[#461B22] text-[#FBF8F3] shadow-sm'
                  : 'text-[#73503B] hover:text-[#461B22] hover:bg-[#FBF8F3]/60'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Project Overview & Scope</span>
            </button>
          </div>

          {/* TAB 1: ARCHITECTURE FOCUS */}
          {activeTab === 'architecture' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Architecture & Engineering Focus */}
              <div className="space-y-3">
                <p className="font-sans text-xs uppercase tracking-wider text-[#461B22] font-semibold flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#C88A58]" />
                  Architectural Highlights & Engineering Solutions:
                </p>
                <div className="space-y-2.5">
                  {project.architectureHighlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3.5 bg-[#FFFFFF] border border-[#E0D5C1] shadow-xs">
                      <CheckCircle2 className="w-4 h-4 text-[#C88A58] mt-0.5 shrink-0" />
                      <p className="font-sans text-xs sm:text-sm text-[#523828] leading-relaxed font-normal">
                        {highlight}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Full Tech Stack Tags */}
              <div className="pt-2">
                <p className="font-sans text-xs uppercase tracking-wider text-[#73503B] mb-2.5 font-medium">
                  Modular Stack & Architecture Dependencies
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-mono tracking-tight text-[#523828] bg-[#F0E6D6] border border-[#E0D5C1]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PROJECT DETAILS FOCUS */}
          {activeTab === 'details' && (
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Problem Statement Box */}
              <div className="p-5 bg-[#F0E6D6]/70 border border-[#E0D5C1] space-y-2">
                <p className="font-sans text-xs uppercase tracking-wider text-[#461B22] font-semibold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-[#C88A58]" />
                  Problem Statement & Operational Need:
                </p>
                <p className="font-sans text-sm text-[#523828] leading-relaxed font-normal">
                  {project.problemStatement}
                </p>
              </div>

              {/* Full Summary */}
              <div className="p-5 bg-[#FFFFFF] border border-[#E0D5C1] space-y-2">
                <p className="font-sans text-xs uppercase tracking-wider text-[#73503B] font-semibold">
                  Detailed Solution & Capabilities:
                </p>
                <p className="font-sans text-sm text-[#523828] leading-relaxed font-normal">
                  {project.summary}
                </p>
              </div>

              {/* Technologies */}
              <div>
                <p className="font-sans text-xs uppercase tracking-wider text-[#73503B] mb-2.5 font-medium">
                  Technologies Applied
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-mono tracking-tight text-[#523828] bg-[#F0E6D6] border border-[#E0D5C1]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="pt-6 mt-6 border-t border-[#E0D5C1] flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-xs text-[#73503B]">
            Production Slot / {project.year}
          </span>

          <div className="flex items-center gap-3">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#E0D5C1] bg-[#FFFFFF] text-xs font-sans uppercase tracking-wider text-[#461B22] hover:text-[#5A232C] hover:border-[#461B22] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#461B22]"
              >
                <span>GitHub Repository</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C88A58]" />
              </a>
            ) : (
              <span className="px-3 py-1.5 border border-[#E0D5C1] text-xs font-mono text-[#73503B]">
                Repo Private
              </span>
            )}

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#461B22] hover:bg-[#5A232C] text-xs font-sans uppercase tracking-wider text-[#FBF8F3] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#461B22]"
              >
                <span>Launch Live System</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C88A58]" />
              </a>
            ) : (
              <span className="px-3 py-1.5 border border-[#E0D5C1] text-xs font-mono text-[#73503B]">
                Demo Staging
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )

  return createPortal(modalContent, document.body)
}

export default ProjectDetailModal
