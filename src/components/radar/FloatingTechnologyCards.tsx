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

const MOBILE_CONSTELLATION_POSITIONS: Record<string, { x: number; y: number; pip: 'left' | 'right' }> = {
  frontend: { x: 19, y: 11, pip: 'right' },
  backend: { x: 81, y: 11, pip: 'left' },
  'tools-infrastructure': { x: 19, y: 50, pip: 'right' },
  database: { x: 81, y: 50, pip: 'left' },
  'ai-ml': { x: 19, y: 89, pip: 'right' },
  programming: { x: 81, y: 89, pip: 'left' },
}

const MOBILE_BRANCH_OFFSETS: Record<string, Array<{ dx: number; dy: number; curveDx: number; curveDy: number }>> = {
  frontend: [
    { dx: 65, dy: 44, curveDx: 35, curveDy: 12 },
    { dx: 115, dy: 86, curveDx: 65, curveDy: 35 },
    { dx: 85, dy: 128, curveDx: 48, curveDy: 78 },
    { dx: 45, dy: 170, curveDx: 24, curveDy: 118 },
    { dx: 130, dy: 170, curveDx: 72, curveDy: 118 },
    { dx: 35, dy: 212, curveDx: 18, curveDy: 150 },
    { dx: 120, dy: 212, curveDx: 68, curveDy: 150 },
  ],
  backend: [
    { dx: -65, dy: 46, curveDx: -35, curveDy: 12 },
    { dx: -105, dy: 94, curveDx: -60, curveDy: 45 },
    { dx: -65, dy: 142, curveDx: -38, curveDy: 92 },
  ],
  database: [
    { dx: -85, dy: -66, curveDx: -48, curveDy: -32 },
    { dx: -105, dy: 0, curveDx: -60, curveDy: 0 },
    { dx: -85, dy: 66, curveDx: -48, curveDy: 32 },
  ],
  programming: [
    { dx: -65, dy: -46, curveDx: -35, curveDy: -12 },
    { dx: -105, dy: -94, curveDx: -60, curveDy: -45 },
    { dx: -65, dy: -142, curveDx: -38, curveDy: -92 },
  ],
  'ai-ml': [
    { dx: 65, dy: -44, curveDx: 35, curveDy: -12 },
    { dx: 115, dy: -88, curveDx: 65, curveDy: -40 },
    { dx: 85, dy: -132, curveDx: 48, curveDy: -80 },
    { dx: 60, dy: -176, curveDx: 34, curveDy: -120 },
    { dx: 95, dy: -220, curveDx: 55, curveDy: -155 },
  ],
  'tools-infrastructure': [
    { dx: 85, dy: -84, curveDx: 48, curveDy: -42 },
    { dx: 110, dy: -42, curveDx: 62, curveDy: -20 },
    { dx: 105, dy: 0, curveDx: 60, curveDy: 0 },
    { dx: 85, dy: 44, curveDx: 48, curveDy: 22 },
    { dx: 45, dy: 88, curveDx: 24, curveDy: 52 },
  ],
}

/**
 * FloatingTechnologyCards (Stage 7.3.4 Full-Screen Technology Constellation Branches)
 * 
 * - Desktop: Renders organic curved SVG branches extending from the active category to its child technology nodes.
 * - Mobile: Renders compact SVG branches extending from the tapped category node with names-only pills.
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

  if (!currentCategory || !categoryLayout || (!isMobile && !isDarkTheme)) {
    return null
  }

  // 1. MOBILE VIEWPORT: Constellation Branches (Names Only, No Status Text)
  if (isMobile) {
    const mobilePos = MOBILE_CONSTELLATION_POSITIONS[currentCategory.id] || { x: 50, y: 50, pip: 'right' as const }
    const originX = (mobilePos.x / 100) * containerWidth
    const originY = (mobilePos.y / 100) * containerHeight
    const branchOriginXMobile = mobilePos.pip === 'right' ? originX + 46 : originX - 46
    const mobileOffsets = MOBILE_BRANCH_OFFSETS[currentCategory.id] || []

    return (
      <div
        data-testid="floating-cards-mobile"
        className="absolute inset-0 pointer-events-none z-30 select-none"
      >
        {/* SVG Branching Lines Overlay */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox={`0 0 ${containerWidth} ${containerHeight}`}
          fill="none"
          aria-hidden="true"
        >
          {currentCategory.technologies.map((tech, idx) => {
            const offset = mobileOffsets[idx]
            if (!offset) return null
            const targetX = branchOriginXMobile + offset.dx
            const targetY = originY + offset.dy
            const cp1x = branchOriginXMobile + offset.curveDx
            const cp1y = originY + offset.curveDy * 0.4
            const cp2x = branchOriginXMobile + (offset.dx + offset.curveDx) * 0.5
            const cp2y = originY + (offset.dy + offset.curveDy) * 0.6
            const d = `M ${branchOriginXMobile} ${originY} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${targetX} ${targetY}`

            return (
              <path
                key={tech.name}
                d={d}
                stroke="#FF2638"
                strokeWidth="1.35"
                strokeOpacity={0.75}
                strokeDasharray="4 3"
              />
            )
          })}
        </svg>

        {/* Names-Only Technology Branch Pills */}
        {currentCategory.technologies.map((tech, idx) => {
          const offset = mobileOffsets[idx]
          if (!offset) return null
          const nodeX = Math.max(58, Math.min(containerWidth - 58, branchOriginXMobile + offset.dx))
          const nodeY = Math.max(24, Math.min(containerHeight - 24, originY + offset.dy))

          return (
            <div
              key={tech.name}
              data-floating-card={tech.name}
              className="absolute pointer-events-auto"
              style={{
                left: `${nodeX}px`,
                top: `${nodeY}px`,
                transform: 'translate(-50%, -50%)',
              }}
              onClick={(e) => {
                e.stopPropagation()
                onUnlock?.()
              }}
            >
              <div className="rounded-lg border border-[#C88A58]/75 bg-[#3A1825]/95 px-2.5 py-1.5 shadow-[0_6px_18px_rgba(0,0,0,0.45)] backdrop-blur-md">
                <span className="font-sans text-[11px] font-semibold text-[#FFF8EB] whitespace-nowrap">
                  {tech.name}
                </span>
              </div>
            </div>
          )
        })}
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
