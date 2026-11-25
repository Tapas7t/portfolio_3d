import React, { useState, useEffect } from 'react'
import type { RadarCategory, TechnologyItem, TechnologyStatus } from './radarConfig'

export interface TechnologyDetailPanelProps {
  category: RadarCategory | null
  isDarkTheme: boolean
  isLocked?: boolean
  onUnlock?: () => void
  onHoverEnter?: () => void
  onHoverLeave?: () => void
}

/**
 * StatusBadge
 * 
 * Distinctive, authentic status badges without inflated percentage bars:
 * - CORE: Actively used in production / portfolio projects (Amber/Gold highlight)
 * - BUILDING: Actively developing practical engineering experience (Crimson/Coral highlight)
 * - EXPLORING: Active research, emerging concepts & experimentation (Subtle Bronze/Slate highlight)
 */
const StatusBadge: React.FC<{ status: TechnologyStatus }> = ({ status }) => {
  switch (status) {
    case 'CORE':
      return (
        <span
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-[#C88A58]/70 bg-[#2E1A14]/90 text-[#FFC488] font-mono text-[10px] sm:text-xs font-semibold tracking-wider uppercase shadow-[0_0_10px_rgba(200,138,88,0.25)]"
          title="Core Technology: Actively utilized across production codebases"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF9D42] shadow-[0_0_6px_#FF9D42] shrink-0" />
          <span>CORE STACK</span>
        </span>
      )
    case 'BUILDING':
      return (
        <span
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-[#FF2638]/70 bg-[#2E0E16]/90 text-[#FF808C] font-mono text-[10px] sm:text-xs font-semibold tracking-wider uppercase shadow-[0_0_10px_rgba(255,38,56,0.25)]"
          title="Building: Actively developing practical engineering depth"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF2638] shadow-[0_0_6px_#FF2638] animate-pulse shrink-0" />
          <span>BUILDING</span>
        </span>
      )
    case 'EXPLORING':
      return (
        <span
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-[#73503B]/60 bg-[#1D1217]/90 text-[#CBB8AE] font-mono text-[10px] sm:text-xs font-semibold tracking-wider uppercase"
          title="Exploring: Investigating emerging architectural frontiers"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#8A5240] shrink-0" />
          <span>EXPLORING</span>
        </span>
      )
  }
}

/**
 * TechnologyDetailPanel
 * 
 * Interactive editorial skill intelligence showcase:
 * - Appears dynamically when the laser impacts a category node and dark state engages.
 * - Displays authentic engineering status (CORE, BUILDING, EXPLORING).
 * - Provides non-exaggerated practical context descriptions.
 * - Links directly to real portfolio projects (MedConsults, LeadFlow, NavGenie AI).
 * - Outlines verified technical capabilities and architectural patterns.
 */
export const TechnologyDetailPanel: React.FC<TechnologyDetailPanelProps> = ({
  category,
  isDarkTheme,
  isLocked = false,
  onUnlock,
  onHoverEnter,
  onHoverLeave,
}) => {
  const [selectedTechIndex, setSelectedTechIndex] = useState(0)

  // Reset selected sub-technology to first item when category changes
  useEffect(() => {
    setSelectedTechIndex(0)
  }, [category?.id])

  if (!category || !isDarkTheme) {
    return null
  }

  const activeTech: TechnologyItem | undefined = category.technologies[selectedTechIndex] || category.technologies[0]

  return (
    <aside
      aria-label={`${category.label} Technology Intelligence`}
      data-testid="technology-detail-panel"
      onMouseEnter={onHoverEnter}
      onMouseLeave={onHoverLeave}
      className="relative z-30 w-full mt-4 sm:mt-6 rounded-lg border border-[#73503B]/40 bg-[#180C10]/95 backdrop-blur-md p-4 sm:p-6 lg:p-7 shadow-[0_8px_32px_rgba(0,0,0,0.65),0_0_24px_rgba(255,38,56,0.12)] transition-all duration-500 animate-fadeIn"
    >
      {/* Top Hairline Crimson Accent Gradient */}
      <div
        className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#FF2638] to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* 1. Header Bar: Sector Indicator & Telemetry Status */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-4 sm:mb-5 border-b border-[#73503B]/30 font-mono text-[10px] sm:text-xs">
        <div className="flex items-center gap-2.5">
          <span className="text-[#FFC488] font-bold">
            [{category.number}] SECTOR // {category.label}
          </span>
          <span className="text-[#73503B]/80 hidden sm:inline">|</span>
          <span className="text-[#CBB8AE] hidden sm:inline italic">
            {category.tagline}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-[#E0D5C1]/75">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isLocked
                  ? 'bg-[#FF2638] shadow-[0_0_6px_#FF2638]'
                  : 'bg-[#FF9D42] animate-pulse'
              }`}
            />
            <span className="uppercase tracking-wider">
              {isLocked ? 'TARGET LOCKED' : 'LIVE SCANNING'}
            </span>
          </div>

          {isLocked && onUnlock && (
            <button
              type="button"
              onClick={onUnlock}
              aria-label="Release target lock"
              className="px-2 py-0.5 rounded border border-[#73503B]/40 hover:border-[#FF2638] bg-[#220E15] hover:bg-[#32141D] text-[#E0D5C1] hover:text-[#FFFDF8] transition-colors cursor-pointer"
            >
              RELEASE [ESC]
            </button>
          )}
        </div>
      </div>

      {/* 2. Sub-Technology Selector Chips */}
      <div className="mb-5 sm:mb-6">
        <span className="block font-mono text-[10px] uppercase tracking-wider text-[#C88A58] mb-2">
          SELECT TECHNOLOGY:
        </span>
        <div
          role="tablist"
          aria-label={`${category.label} technologies`}
          className="flex flex-wrap gap-1.5 sm:gap-2"
        >
          {category.technologies.map((tech, idx) => {
            const isSelected = idx === selectedTechIndex
            return (
              <button
                key={tech.name}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedTechIndex(idx)}
                className={`relative px-3 py-1.5 rounded text-xs font-mono transition-all duration-200 cursor-pointer flex items-center gap-2 border select-none ${
                  isSelected
                    ? 'bg-[#2E0E16] border-[#FF2638] text-[#FFFDF8] shadow-[0_0_12px_rgba(255,38,56,0.35)] ring-1 ring-[#FF808C]/40 -translate-y-0.5'
                    : 'bg-[#1D1015]/80 border-[#73503B]/30 text-[#A89084] hover:bg-[#25131A] hover:border-[#C88A58]/50 hover:text-[#E0D5C1]'
                }`}
              >
                <span>{tech.name}</span>
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    tech.status === 'CORE'
                      ? 'bg-[#FF9D42]'
                      : tech.status === 'BUILDING'
                      ? 'bg-[#FF2638]'
                      : 'bg-[#73503B]'
                  }`}
                  aria-hidden="true"
                />
              </button>
            )
          })}
        </div>
      </div>

      {/* 3. Selected Technology Editorial Card */}
      {activeTech && (
        <div className="space-y-4 sm:space-y-5 rounded-md border border-[#73503B]/30 bg-[#140A0D]/70 p-4 sm:p-5">
          {/* Tech Name & Status */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h4 className="font-serif text-lg sm:text-xl font-bold text-[#FFFDF8] tracking-tight">
              {activeTech.name}
            </h4>
            <StatusBadge status={activeTech.status} />
          </div>

          {/* Practical Context Paragraph */}
          <p className="text-xs sm:text-sm text-[#E0D5C1] leading-relaxed font-sans">
            {activeTech.context}
          </p>

          {/* Connected Portfolio Project (if applicable) */}
          {activeTech.relatedProject && (
            <a
              href="#projects"
              className="group flex flex-wrap items-center justify-between gap-3 p-3 rounded-md bg-[#251016]/90 hover:bg-[#33151E] border border-[#FF2638]/40 hover:border-[#FF2638] transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-2 h-2 rounded-full bg-[#FF2638] shadow-[0_0_6px_#FF2638] shrink-0" />
                <div className="text-xs">
                  <span className="font-mono text-[#C88A58] uppercase tracking-wider block text-[10px]">
                    Connected Portfolio Project
                  </span>
                  <span className="font-semibold text-[#FFFDF8] group-hover:text-[#FFC488] transition-colors">
                    {activeTech.relatedProject.title}
                  </span>
                  <span className="text-[#A89084] ml-2 hidden sm:inline">
                    — {activeTech.relatedProject.role}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#FFC488] shrink-0 group-hover:translate-x-0.5 transition-transform">
                <span>INSPECT PROJECT</span>
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </a>
          )}

          {/* Technical Capabilities List */}
          {activeTech.capabilities && activeTech.capabilities.length > 0 && (
            <div className="pt-2">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#C88A58] mb-2">
                VERIFIED ARCHITECTURAL CAPABILITIES:
              </span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs font-mono text-[#E0D5C1]/90">
                {activeTech.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-start gap-2 p-2 rounded bg-[#1C0F14]/60 border border-[#73503B]/20"
                  >
                    <span className="text-[#FF2638] text-[10px] shrink-0 mt-0.5">◆</span>
                    <span className="leading-snug">{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Footer Instructions */}
      <div className="mt-4 pt-3 border-t border-[#73503B]/20 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-[#A89084]">
        <span>CLICK ANY TECHNOLOGY TO INSPECT ARCHITECTURAL CONTEXT</span>
        <span className="text-[#C88A58]">RADAR TELEMETRY // STAGE 7.3.1</span>
      </div>
    </aside>
  )
}
export default TechnologyDetailPanel
