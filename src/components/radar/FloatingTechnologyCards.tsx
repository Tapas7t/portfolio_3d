import React, { useMemo, useState } from 'react'
import {
  radarCategories,
  CONSTELLATION_LAYOUT,
  CONSTELLATION_BRANCHES,
  type TechnologyItem,
  type TechnologyStatus,
} from './radarConfig'

export interface FloatingTechnologyCardsProps {
  categoryId: string | null
  hoveredTechnology: string | null
  isDarkTheme: boolean
  isMobile?: boolean
  scale?: number
  isLocked?: boolean
  containerWidth?: number
  containerHeight?: number
  onUnlock?: () => void
  onHoverTechnology?: (name: string | null) => void
  onCardHoverEnter?: () => void
  onCardHoverLeave?: () => void
}

/**
 * Compact Status Dot Indicator
 */
const StatusDot: React.FC<{ status: TechnologyStatus }> = ({ status }) => {
  switch (status) {
    case 'CORE':
      return (
        <span
          className="w-2 h-2 rounded-full bg-[#FF9D42] shadow-[0_0_6px_#FF9D42] shrink-0"
          title="Core Stack"
        />
      )
    case 'BUILDING':
      return (
        <span
          className="w-2 h-2 rounded-full bg-[#FF2638] shadow-[0_0_6px_#FF2638] animate-pulse shrink-0"
          title="Building Experience"
        />
      )
    case 'EXPLORING':
      return (
        <span
          className="w-2 h-2 rounded-full bg-[#8A5240] shrink-0"
          title="Active Exploration"
        />
      )
  }
}

/**
 * Expanded Status Badge
 */
const StatusBadge: React.FC<{ status: TechnologyStatus }> = ({ status }) => {
  switch (status) {
    case 'CORE':
      return (
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded border border-[#C88A58]/80 bg-[#2E1A14]/95 text-[#FFC488] font-mono text-[9px] font-semibold tracking-wider uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF9D42] shadow-[0_0_4px_#FF9D42] shrink-0" />
          <span>CORE STACK</span>
        </span>
      )
    case 'BUILDING':
      return (
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded border border-[#FF2638]/80 bg-[#2E0E16]/95 text-[#FF808C] font-mono text-[9px] font-semibold tracking-wider uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-[#FF2638] shadow-[0_0_4px_#FF2638] animate-pulse shrink-0" />
          <span>BUILDING</span>
        </span>
      )
    case 'EXPLORING':
      return (
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded border border-[#73503B]/70 bg-[#1D1217]/95 text-[#CBB8AE] font-mono text-[9px] font-semibold tracking-wider uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-[#8A5240] shrink-0" />
          <span>EXPLORING</span>
        </span>
      )
  }
}

/**
 * TechnologyBranchNode
 * 
 * Prominent branch node placed along the constellation tree:
 * - Substantially larger than before (clearly readable at viewing distance)
 * - Clean initial state: Technology name + status dot
 * - Hover state: Node highlights with crimson border and reveals adjacent detail telemetry card
 */
interface TechnologyBranchNodeProps {
  tech: TechnologyItem
  isHovered: boolean
  isAnyHovered: boolean
  pipOnLeft?: boolean
  animationDelayMs?: number
  onMouseEnter: () => void
  onMouseLeave: () => void
  onClick?: () => void
}

const TechnologyBranchNode: React.FC<TechnologyBranchNodeProps> = ({
  tech,
  isHovered,
  isAnyHovered,
  pipOnLeft = false,
  animationDelayMs = 0,
  onMouseEnter,
  onMouseLeave,
  onClick,
}) => {
  return (
    <div
      data-floating-card={tech.name}
      data-card-expanded={isHovered ? 'true' : 'false'}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
      style={{ animationDelay: `${animationDelayMs}ms` }}
      className={`group relative select-none cursor-pointer transition-all duration-300 pointer-events-auto ${
        isHovered ? 'z-50' : 'z-30'
      }`}
    >
      {/* 1. Main Readable Branch Node Pill */}
      <div
        className={`relative rounded-lg border transition-all duration-300 flex items-center justify-between gap-2.5 px-3.5 py-2 sm:px-4 sm:py-2.5 ${
          isHovered
            ? 'w-[180px] sm:w-[200px] bg-[#2A0E16]/95 border-[#FF2638] shadow-[0_0_24px_rgba(255,38,56,0.45),0_8px_24px_rgba(0,0,0,0.85)] ring-1 ring-[#FF808C]/50 -translate-y-1'
            : isAnyHovered
            ? 'w-[160px] sm:w-[175px] bg-[#160A0D]/75 border-[#73503B]/30 opacity-50 shadow-md hover:opacity-90'
            : 'w-[160px] sm:w-[175px] bg-[#1A0B10]/90 border-[#73503B]/45 shadow-[0_4px_16px_rgba(0,0,0,0.60)] hover:border-[#FF2638]/70 hover:opacity-100 hover:-translate-y-0.5'
        }`}
      >
        {/* Subtle Accent Glow Bar on Hover */}
        <div
          className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#FF2638] to-transparent pointer-events-none transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden="true"
        />

        {/* Technology Name */}
        <h4
          className={`font-sans tracking-tight truncate transition-colors duration-200 ${
            isHovered
              ? 'text-xs sm:text-sm font-bold text-[#FFFDF8]'
              : 'text-xs sm:text-sm font-semibold text-[#E0D5C1] group-hover:text-[#FFFDF8]'
          }`}
        >
          {tech.name}
        </h4>

        {/* Status Indicator Dot */}
        <StatusDot status={tech.status} />
      </div>

      {/* 2. Intelligent Adjacent Telemetry Detail Card (Appears ONLY when this node is hovered) */}
      {isHovered && (
        <div
          className={`absolute z-50 w-[240px] sm:w-[260px] p-3 rounded-lg border border-[#FF2638]/80 bg-[#1D0911]/98 shadow-[0_12px_36px_rgba(0,0,0,0.92),0_0_20px_rgba(255,38,56,0.25)] pointer-events-auto animate-fadeIn ${
            pipOnLeft
              ? 'right-full mr-3 top-0 sm:top-1/2 sm:-translate-y-1/2'
              : 'left-full ml-3 top-0 sm:top-1/2 sm:-translate-y-1/2'
          }`}
        >
          {/* Header: Title & Status Badge */}
          <div className="flex items-center justify-between gap-1.5 pb-2 border-b border-[#73503B]/30">
            <span className="font-serif text-sm font-bold text-[#FFFDF8] truncate">
              {tech.name}
            </span>
            <StatusBadge status={tech.status} />
          </div>

          {/* Practical Context Line */}
          <p className="mt-2 text-[11px] leading-relaxed text-[#E0D5C1]/95 font-sans">
            {tech.context}
          </p>

          {/* Connected Portfolio Project Cross-Reference */}
          {tech.relatedProject && (
            <div className="mt-2.5 pt-2 border-t border-[#73503B]/25">
              <a
                href="#projects"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center justify-between gap-1 text-[10px] font-mono text-[#FFC488] hover:text-[#FFFDF8] transition-colors group/link"
              >
                <span className="flex items-center gap-1.5 truncate">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF2638] shrink-0" />
                  <span className="font-semibold underline decoration-[#FF2638]/50 underline-offset-2 truncate">
                    {tech.relatedProject.title}
                  </span>
                </span>
                <span className="text-[#A89084] text-[9px] shrink-0 group-hover/link:text-[#FFC488]">
                  [PROJECT ↗]
                </span>
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

/**
 * FloatingTechnologyCards (Stage 7.3.4 Full-Screen Technology Constellation Branches)
 * 
 * - Desktop: Renders organic curved SVG branches extending from the active category to its child technology nodes.
 * - Mobile: Renders an ergonomic touch deck modal with tap-to-expand details and tap-outside dismissal.
 */
export const FloatingTechnologyCards: React.FC<FloatingTechnologyCardsProps> = ({
  categoryId,
  hoveredTechnology,
  isDarkTheme,
  isMobile = false,
  scale = 1.0,
  isLocked = false,
  containerWidth = 1200,
  containerHeight = 700,
  onUnlock,
  onHoverTechnology,
  onCardHoverEnter,
  onCardHoverLeave,
}) => {
  const [mobileActiveTech, setMobileActiveTech] = useState<string | null>(null)

  const currentCategory = useMemo(() => {
    if (!categoryId) return null
    return radarCategories.find((c) => c.id === categoryId) || null
  }, [categoryId])

  const categoryLayout = useMemo(() => {
    if (!categoryId) return null
    return CONSTELLATION_LAYOUT[categoryId] || null
  }, [categoryId])

  const branches = useMemo(() => {
    if (!categoryId) return []
    return CONSTELLATION_BRANCHES[categoryId] || []
  }, [categoryId])

  if (!currentCategory || !isDarkTheme || !categoryLayout) {
    return null
  }

  // 1. MOBILE VIEWPORT: Ergonomic Touch Deck Modal
  if (isMobile) {
    return (
      <div
        data-testid="floating-cards-mobile"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn"
        onClick={() => onUnlock?.()}
      >
        <div
          className="relative w-full max-w-sm rounded-xl border border-[#FF2638]/60 bg-[#1A0A0F]/95 p-5 shadow-[0_12px_40px_rgba(0,0,0,0.95),0_0_24px_rgba(255,38,56,0.25)] select-none"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-[#73503B]/30 mb-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#FF2638] shadow-[0_0_8px_#FF2638] animate-pulse" />
              <h3 className="font-serif text-base font-bold text-[#FFFDF8] tracking-wide uppercase">
                {currentCategory.label}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onUnlock?.()}
              className="font-mono text-xs text-[#A89084] hover:text-[#FFFDF8] px-2 py-1 rounded border border-[#73503B]/40"
            >
              [✕ CLOSE]
            </button>
          </div>

          {/* Cards Deck */}
          <div className="space-y-2.5 max-h-[60vh] overflow-y-auto pr-1">
            {currentCategory.technologies.map((tech) => {
              const isSelected = (hoveredTechnology || mobileActiveTech) === tech.name
              return (
                <div
                  key={tech.name}
                  data-floating-card={tech.name}
                  data-card-expanded={isSelected ? 'true' : 'false'}
                  onClick={() => {
                    const next = isSelected ? null : tech.name
                    setMobileActiveTech(next)
                    onHoverTechnology?.(next)
                  }}
                  className={`p-3 rounded-lg border transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'border-[#FF2638] bg-[#2A0E16] shadow-[0_0_16px_rgba(255,38,56,0.35)]'
                      : 'border-[#73503B]/30 bg-[#16080D]/80 hover:border-[#FF2638]/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-sans font-semibold text-sm text-[#FFFDF8]">
                      {tech.name}
                    </span>
                    {isSelected ? <StatusBadge status={tech.status} /> : <StatusDot status={tech.status} />}
                  </div>

                  {isSelected && (
                    <div className="mt-2.5 pt-2 border-t border-[#73503B]/30 space-y-2 animate-fadeIn">
                      <p className="text-xs text-[#E0D5C1]/95 leading-relaxed font-sans">
                        {tech.context}
                      </p>
                      {tech.relatedProject && (
                        <a
                          href="#projects"
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center gap-1.5 text-[10px] font-mono text-[#FFC488] hover:underline"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#FF2638]" />
                          <span>PROJECT: {tech.relatedProject.title} [↗]</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <div className="mt-4 pt-2.5 border-t border-[#73503B]/20 text-center font-mono text-[9px] text-[#A89084]">
            TAP CARD TO REVEAL DETAILS • TAP OUTSIDE TO DISMISS
          </div>
        </div>
      </div>
    )
  }

  // 2. DESKTOP & TABLET VIEWPORT: Full-Screen Constellation Branches
  // Calculate category node origin in container pixel space
  const catPixelX = (categoryLayout.posXPercent / 100) * containerWidth
  const catPixelY = (categoryLayout.posYPercent / 100) * containerHeight
  const pipDirection = categoryLayout.pipDirection

  // Origin point of branches at the category node edge
  const branchOriginX = pipDirection === 'right' ? catPixelX + 115 * scale : catPixelX - 115 * scale
  const branchOriginY = catPixelY

  return (
    <div
      data-testid="floating-cards-desktop"
      className="absolute inset-0 pointer-events-none z-30 select-none animate-fadeIn"
    >
      {/* SVG Branching Lines Overlay */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox={`0 0 ${containerWidth} ${containerHeight}`}
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <filter id="branchGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#FF2638" floodOpacity="0.75" />
          </filter>
        </defs>

        {branches.map((b) => {
          const targetX = branchOriginX + b.dx * scale
          const targetY = branchOriginY + b.dy * scale
          const isThisHovered = hoveredTechnology === b.techName

          // Organic cubic bezier branch path
          const cp1x = branchOriginX + b.curveDx * scale
          const cp1y = branchOriginY + b.curveDy * 0.4 * scale
          const cp2x = branchOriginX + (b.dx + b.curveDx) * 0.5 * scale
          const cp2y = branchOriginY + (b.dy + b.curveDy) * 0.6 * scale

          const d = `M ${branchOriginX} ${branchOriginY} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${targetX} ${targetY}`

          return (
            <g key={b.techName}>
              {/* Outer Glow Line on Hover */}
              {isThisHovered && (
                <path
                  d={d}
                  stroke="#FF2638"
                  strokeWidth="3.5"
                  strokeOpacity="0.8"
                  filter="url(#branchGlow)"
                />
              )}
              {/* Main Connecting Branch Line */}
              <path
                d={d}
                stroke={isThisHovered ? '#FFFFFF' : '#FF2638'}
                strokeWidth={isThisHovered ? '2.0' : '1.35'}
                strokeOpacity={isThisHovered ? 1.0 : 0.45}
                strokeDasharray={isThisHovered ? undefined : '4 3'}
                className="transition-all duration-300"
              />
            </g>
          )
        })}
      </svg>

      {/* Target Lock Release Floating Tag */}
      {isLocked && onUnlock && (
        <div
          className="absolute z-40 pointer-events-auto"
          style={{
            left: '50%',
            top: '92%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          <button
            type="button"
            onClick={onUnlock}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#73503B]/60 bg-[#1A0B10]/95 text-[#FFC488] hover:text-[#FFFDF8] hover:border-[#FF2638] font-mono text-xs tracking-wider transition-all duration-200 shadow-lg cursor-pointer group"
          >
            <span className="w-2 h-2 rounded-full bg-[#FF2638] group-hover:animate-ping" />
            <span>RELEASE TARGET LOCK [ESC]</span>
          </button>
        </div>
      )}

      {/* Prominent Technology Nodes Positioned Along Branches */}
      {branches.map((b, idx) => {
        const tech = currentCategory.technologies.find(
          (t) => t.name.toLowerCase() === b.techName.toLowerCase()
        ) || currentCategory.technologies[idx]

        if (!tech) return null

        const nodeX = branchOriginX + b.dx * scale
        const nodeY = branchOriginY + b.dy * scale

        const isHovered = hoveredTechnology === tech.name
        const isAnyHovered = hoveredTechnology !== null

        return (
          <div
            key={tech.name}
            className="absolute pointer-events-auto"
            style={{
              left: `${nodeX}px`,
              top: `${nodeY}px`,
              transform: 'translate(-50%, -50%)',
            }}
            onMouseEnter={onCardHoverEnter}
            onMouseLeave={onCardHoverLeave}
          >
            <TechnologyBranchNode
              tech={tech}
              isHovered={isHovered}
              isAnyHovered={isAnyHovered}
              pipOnLeft={pipDirection === 'left'}
              animationDelayMs={idx * 30}
              onMouseEnter={() => onHoverTechnology?.(tech.name)}
              onMouseLeave={() => onHoverTechnology?.(null)}
            />
          </div>
        )
      })}
    </div>
  )
}

export default FloatingTechnologyCards
