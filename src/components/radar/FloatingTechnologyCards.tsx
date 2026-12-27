import React, { useEffect, useMemo } from 'react'
import { createPortal } from 'react-dom'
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
          className="w-2.5 h-2.5 rounded-full bg-[#FFB366] shadow-[0_0_8px_#FFB366] shrink-0"
          title="Core Stack"
        />
      )
    case 'BUILDING':
      return (
        <span
          className="w-2.5 h-2.5 rounded-full bg-[#FF4A5A] shadow-[0_0_8px_#FF4A5A] animate-pulse shrink-0"
          title="Building Experience"
        />
      )
    case 'EXPLORING':
      return (
        <span
          className="w-2.5 h-2.5 rounded-full bg-[#E0A868] shadow-[0_0_6px_#E0A868] shrink-0"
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
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-[#C88A58] bg-[#481F28] text-[#FFDFB8] font-mono text-[10px] font-semibold tracking-wider uppercase">
          <span className="w-2 h-2 rounded-full bg-[#FFB366] shadow-[0_0_6px_#FFB366] shrink-0" />
          <span>CORE STACK</span>
        </span>
      )
    case 'BUILDING':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-[#FF4A5A] bg-[#481422] text-[#FFB3BC] font-mono text-[10px] font-semibold tracking-wider uppercase">
          <span className="w-2 h-2 rounded-full bg-[#FF4A5A] shadow-[0_0_6px_#FF4A5A] animate-pulse shrink-0" />
          <span>BUILDING</span>
        </span>
      )
    case 'EXPLORING':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-[#C88A58]/70 bg-[#381A22] text-[#E0D5C1] font-mono text-[10px] font-semibold tracking-wider uppercase">
          <span className="w-2 h-2 rounded-full bg-[#E0A868] shadow-[0_0_4px_#E0A868] shrink-0" />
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
        className="relative rounded-lg border transition-all duration-300 flex items-center justify-between gap-3 px-4 py-2.5 sm:px-4.5 sm:py-3 w-[168px] sm:w-[185px] bg-[#3A1825]/95 border-[#C88A58]/70 shadow-[0_6px_22px_rgba(0,0,0,0.55),0_0_12px_rgba(200,138,88,0.22)] hover:border-[#FF4A5A] hover:bg-[#481E2E] hover:shadow-[0_0_20px_rgba(255,74,90,0.40)] hover:-translate-y-0.5 cursor-default backdrop-blur-md"
      >
        {/* Subtle Accent Glow Bar on Hover */}
        <div
          className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#FFC488]/80 to-transparent pointer-events-none opacity-80 group-hover:opacity-100 group-hover:via-[#FF4A5A] transition-all duration-300"
          aria-hidden="true"
        />

        {/* Technology Name - Warm light cream, crisp contrast, immediately legible */}
        <h4 className="font-sans text-xs sm:text-[13px] font-semibold text-[#FFF8EB] group-hover:text-[#FFFFFF] tracking-normal truncate transition-colors duration-200">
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
  isLocked: _isLocked = false,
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

  // Lock background scroll & pause Lenis while mobile detail panel is open
  const isMobileModalOpen = isMobile && currentCategory !== null
  useEffect(() => {
    if (!isMobileModalOpen || typeof document === 'undefined') return
    document.body.style.overflow = 'hidden'
    const lenis = (window as unknown as { lenis?: { stop?: () => void; start?: () => void } }).lenis
    lenis?.stop?.()
    return () => {
      document.body.style.overflow = ''
      lenis?.start?.()
    }
  }, [isMobileModalOpen])

  if (!currentCategory || !categoryLayout || (!isMobile && !isDarkTheme)) {
    return null
  }

  // 1. MOBILE VIEWPORT: Ergonomic Touch Deck Modal
  if (isMobile) {
    if (typeof document === 'undefined') {
      return null
    }

    const mobileModal = (
      <div
        key="mobile-radar-modal"
        data-testid="floating-cards-mobile"
        data-lenis-prevent
        role="dialog"
        aria-modal="true"
        aria-label={`${currentCategory.label} technologies`}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#191615]/80 backdrop-blur-sm touch-manipulation"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            onUnlock?.()
          }
        }}
      >
        <div
          className="relative w-full max-w-sm rounded-xl border border-[#C88A58]/60 bg-[#2D121D] p-5 shadow-[0_12px_40px_rgba(0,0,0,0.95),0_0_24px_rgba(200,138,88,0.25)] select-none"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-[#C88A58]/40 mb-4">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF4A5A] shadow-[0_0_8px_#FF4A5A]" />
              <h3 className="font-serif text-base font-bold text-[#FFF8EB] tracking-wide uppercase">
                {currentCategory.label}
              </h3>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onUnlock?.()
              }}
              className="font-mono text-xs text-[#E0D5C1] hover:text-[#FFF8EB] px-2.5 py-1.5 rounded border border-[#C88A58]/50 bg-[#3A1825] cursor-pointer touch-manipulation"
            >
              [✕ CLOSE]
            </button>
          </div>

          {/* Cards Deck (Level 2: Final Level) */}
          <div
            data-lenis-prevent
            className="space-y-2.5 max-h-[60vh] overflow-y-auto no-scrollbar pr-1"
          >
            {currentCategory.technologies.map((tech) => (
              <div
                key={tech.name}
                data-floating-card={tech.name}
                data-card-expanded="false"
                className="p-3.5 rounded-lg border border-[#C88A58]/60 bg-[#3A1825]/95 shadow-md flex items-center justify-between"
              >
                <span className="font-sans font-semibold text-sm text-[#FFF8EB]">
                  {tech.name}
                </span>
                <StatusBadge status={tech.status} />
              </div>
            ))}
          </div>

          <div className="mt-4 pt-2.5 border-t border-[#C88A58]/30 text-center font-mono text-[9px] text-[#E0D5C1]">
            [TAP OUTSIDE TO CLOSE]
          </div>
        </div>
      </div>
    )

    return createPortal(mobileModal, document.body)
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
