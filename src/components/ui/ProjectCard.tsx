import React from 'react'
import type { ProjectItem } from '../../types'
import { ArrowUpRight, Layers } from 'lucide-react'

interface ProjectCardProps {
  project: ProjectItem
  index: number
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  return (
    <article 
      className="group relative border border-[#350D19]/40 bg-gradient-to-b from-[#100E10] to-[#160B11]/50 p-6 sm:p-10 rounded-none transition-all duration-500 hover:border-[#581526]/80 flex flex-col justify-between"
    >
      {/* Top Metadata */}
      <div>
        <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-[#350D19]/30">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-[#581526]">
              [0{index + 1}]
            </span>
            <span className="font-sans text-xs uppercase tracking-[0.2em] text-[#858187]">
              {project.category}
            </span>
          </div>
          
          {/* Status Badge */}
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-sans tracking-wide uppercase border border-[#350D19] bg-[#100E10] text-[#E8E6E4]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#581526]" />
            {project.status}
          </span>
        </div>

        {/* Project Header */}
        <h3 className="font-serif text-3xl sm:text-4xl text-[#F7F5F2] group-hover:text-[#FFFFFF] transition-colors mb-3">
          {project.title}
        </h3>
        <p className="font-sans text-sm sm:text-base text-[#E8E6E4] font-normal leading-relaxed mb-6">
          {project.subtitle}
        </p>

        {/* Summary Description */}
        <p className="font-sans text-xs sm:text-sm text-[#858187] leading-relaxed mb-6">
          {project.summary}
        </p>

        {/* Architecture Highlights */}
        <div className="mb-8 space-y-2.5 bg-[#100E10]/80 border border-[#350D19]/30 p-4">
          <p className="font-sans text-[11px] uppercase tracking-wider text-[#E8E6E4] flex items-center gap-1.5 font-medium">
            <Layers className="w-3.5 h-3.5 text-[#581526]" />
            Architecture & Engineering Focus:
          </p>
          <ul className="space-y-1.5 text-xs text-[#858187] pl-4 list-disc marker:text-[#581526]">
            {project.architectureHighlights.map((highlight, idx) => (
              <li key={idx} className="leading-normal">{highlight}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Tech Pills & Actions */}
      <div>
        <div className="flex flex-wrap gap-2 mb-6">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-[11px] font-mono tracking-tight text-[#858187] bg-[#350D19]/20 border border-[#350D19]/40"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="pt-4 border-t border-[#350D19]/30 flex items-center justify-between">
          <span className="font-mono text-xs text-[#858187]">
            Year / {project.year}
          </span>
          <div className="flex items-center gap-4">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs uppercase tracking-wider text-[#E8E6E4] hover:text-[#FFFFFF] inline-flex items-center gap-1.5 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#581526]"
                aria-label={`View ${project.title} on GitHub`}
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                <span>Code Repository</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs uppercase tracking-wider text-[#FFFFFF] hover:text-[#F7F5F2] inline-flex items-center gap-1.5 transition-colors"
                aria-label={`Live Demo of ${project.title}`}
              >
                <span>Live Demo</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
