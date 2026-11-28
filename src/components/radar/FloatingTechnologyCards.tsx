import React, { useMemo } from 'react'
import {
  radarCategories,
  CONSTELLATION_LAYOUT,
  CONSTELLATION_BRANCHES,
  type TechnologyItem,
  type TechnologyStatus,
} from './radarConfig'

export interface FloatingTechnologyCardsProps {
  categoryId: string | null
  hoveredTechnology?: string | null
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
 * TechnologyBranchNode (Level 2: Final Level)
 * 
 * Prominent branch node placed along the constellation tree:
 * - Substantially larger than before (clearly readable at viewing distance)
 * - Level 2 is the final level: displays Technology Name + Status Dot
 * - No 3rd-level popups, definition cards, explanatory panels, or modals
 */
interface TechnologyBranchNodeProps {
  tech: TechnologyItem
  animationDelayMs?: number
}

const TechnologyBranchNode: React.FC<TechnologyBranchNodeProps> = ({
  tech,
  animationDelayMs = 0,
}) => {
  return (
    <div
      data-floating-card={tech.name}
      data-card-expanded="false"
      style={{ animationDelay: `${animationDelayMs}ms` }}
      className="group relative select-none transition-all duration-300 pointer-events-auto z-30"
    >
      {/* 1. Main Readable Branch Node Pill (Final Level) */}
      <div
        className="relative rounded-lg border transition-all duration-300 flex items-center justify-between gap-2.5 px-3.5 py-2 sm:px-4 sm:py-2.5 w-[160px] sm:w-[175px] bg-[#241018]/95 border-[#8A5240]/60 shadow-[0_4px_16px_rgba(0,0,0,0.60)] hover:border-[#FF2638] hover:bg-[#2F121E] hover:shadow-[0_0_16px_rgba(255,38,56,0.35)] hover:-translate-y-0.5 cursor-default"
      >
        {/* Subtle Accent Glow Bar on Hover */}
        <div
          className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#FF2638] to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          aria-hidden="true"
        />

        {/* Technology Name */}
        <h4 className="font-sans text-xs sm:text-sm font-semibold text-[#FFFDF8] group-hover:text-[#FFFFFF] tracking-tight truncate transition-colors duration-200">
          {tech.name}
        </h4>

        {/* Status Indicator Dot */}
        <StatusDot status={tech.status} />
      </div>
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
  isDarkTheme,
  isMobile = false,
  scale = 1.0,
  isLocked = false,
  containerWidth = 1200,
  containerHeight = 700,
  onUnlock,
  onCardHoverEnter,
  onCardHoverLeave,
}) => {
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

          {/* Cards Deck (Level 2: Final Level) */}
          <div className="space-y-2.5 max-h-[60vh] overflow-y-auto pr-1">
            {currentCategory.technologies.map((tech) => (
              <div
                key={tech.name}
                data-floating-card={tech.name}
                data-card-expanded="false"
                className="p-3 rounded-lg border border-[#73503B]/30 bg-[#16080D]/90 flex items-center justify-between"
              >
                <span className="font-sans font-semibold text-sm text-[#FFFDF8]">
                  {tech.name}
                </span>
                <StatusBadge status={tech.status} />
              </div>
            ))}
          </div>

          <div className="mt-4 pt-2.5 border-t border-[#73503B]/20 text-center font-mono text-[9px] text-[#A89084]">
            [TAP OUTSIDE TO CLOSE]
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

          // Organic cubic bezier branch path
          const cp1x = branchOriginX + b.curveDx * scale
          const cp1y = branchOriginY + b.curveDy * 0.4 * scale
          const cp2x = branchOriginX + (b.dx + b.curveDx) * 0.5 * scale
          const cp2y = branchOriginY + (b.dy + b.curveDy) * 0.6 * scale

          const d = `M ${branchOriginX} ${branchOriginY} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${targetX} ${targetY}`

          return (
            <g key={b.techName}>
              {/* Main Connecting Branch Line */}
              <path
                d={d}
                stroke="#FF2638"
                strokeWidth="1.5"
                strokeOpacity={0.65}
                strokeDasharray="4 3"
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

      {/* Prominent Technology Nodes Positioned Along Branches (Level 2: Final Level) */}
      {branches.map((b, idx) => {
        const tech = currentCategory.technologies.find(
          (t) => t.name.toLowerCase() === b.techName.toLowerCase()
        ) || currentCategory.technologies[idx]

        if (!tech) return null

        const nodeX = branchOriginX + b.dx * scale
        const nodeY = branchOriginY + b.dy * scale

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
              animationDelayMs={idx * 30}
            />
          </div>
        )
      })}
    </div>
  )
}

export default FloatingTechnologyCards
