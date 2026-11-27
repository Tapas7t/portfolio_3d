import React, { useMemo, useState } from 'react'
import { radarCategories, type TechnologyItem, type TechnologyStatus } from './radarConfig'

export interface FloatingTechnologyCardsProps {
  categoryId: string | null
  hoveredTechnology: string | null
  isDarkTheme: boolean
  isMobile?: boolean
  scale?: number
  isLocked?: boolean
  onUnlock?: () => void
  onHoverTechnology?: (name: string | null) => void
  onCardHoverEnter?: () => void
  onCardHoverLeave?: () => void
}

interface CardPlacement {
  techName: string
  // Cartesian offsets in px relative to container center (50%, 50%) on desktop
  offsetX: number
  offsetY: number
}

/**
 * Radial Sector Card Placement Map (Desktop Baseline)
 * Fanned out into available quadrant space, keeping central robot (r < 110px) 100% visible.
 */
const SECTOR_CARD_LAYOUTS: Record<string, CardPlacement[]> = {
  frontend: [
    { techName: 'React', offsetX: 140, offsetY: -205 },
    { techName: 'TypeScript', offsetX: 260, offsetY: -145 },
    { techName: 'Next.js', offsetX: 255, offsetY: -50 },
    { techName: 'Tailwind CSS', offsetX: 155, offsetY: -75 },
    { techName: 'JavaScript (ES6+)', offsetX: 35, offsetY: -200 },
  ],
  backend: [
    { techName: 'Node.js', offsetX: 260, offsetY: -95 },
    { techName: 'Express.js', offsetX: 275, offsetY: 10 },
    { techName: 'REST APIs', offsetX: 250, offsetY: 115 },
  ],
  database: [
    { techName: 'MongoDB', offsetX: 245, offsetY: 85 },
    { techName: 'Mongoose', offsetX: 255, offsetY: 175 },
    { techName: 'SQLite', offsetX: 115, offsetY: 215 },
  ],
  programming: [
    { techName: 'Python', offsetX: -245, offsetY: 85 },
    { techName: 'JavaScript', offsetX: -255, offsetY: 175 },
    { techName: 'TypeScript', offsetX: -115, offsetY: 215 },
  ],
  'ai-ml': [
    { techName: 'Prompt Engineering', offsetX: -260, offsetY: -100 },
    { techName: 'AI Integration', offsetX: -275, offsetY: 0 },
    { techName: 'LLM APIs', offsetX: -260, offsetY: 95 },
    { techName: 'AI-Assisted Development', offsetX: -150, offsetY: -170 },
    { techName: 'Machine Learning Fundamentals', offsetX: -150, offsetY: 175 },
  ],
  'tools-infrastructure': [
    { techName: 'Git', offsetX: -140, offsetY: -205 },
    { techName: 'GitHub', offsetX: -260, offsetY: -145 },
    { techName: 'Vite', offsetX: -255, offsetY: -50 },
    { techName: 'Postman', offsetX: -155, offsetY: -75 },
    { techName: 'Docker', offsetX: -35, offsetY: -200 },
  ],
}

/**
 * Compact Status Dot Indicator
 */
const StatusDot: React.FC<{ status: TechnologyStatus }> = ({ status }) => {
  switch (status) {
    case 'CORE':
      return (
        <span
          className="w-1.5 h-1.5 rounded-full bg-[#FF9D42] shadow-[0_0_5px_#FF9D42] shrink-0"
          title="Core Stack"
        />
      )
    case 'BUILDING':
      return (
        <span
          className="w-1.5 h-1.5 rounded-full bg-[#FF2638] shadow-[0_0_5px_#FF2638] animate-pulse shrink-0"
          title="Building Experience"
        />
      )
    case 'EXPLORING':
      return (
        <span
          className="w-1.5 h-1.5 rounded-full bg-[#8A5240] shrink-0"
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
        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded border border-[#C88A58]/70 bg-[#2E1A14]/90 text-[#FFC488] font-mono text-[9px] font-semibold tracking-wider uppercase">
          <span className="w-1 h-1 rounded-full bg-[#FF9D42] shadow-[0_0_4px_#FF9D42] shrink-0" />
          <span>CORE</span>
        </span>
      )
    case 'BUILDING':
      return (
        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded border border-[#FF2638]/70 bg-[#2E0E16]/90 text-[#FF808C] font-mono text-[9px] font-semibold tracking-wider uppercase">
          <span className="w-1 h-1 rounded-full bg-[#FF2638] shadow-[0_0_4px_#FF2638] animate-pulse shrink-0" />
          <span>BUILDING</span>
        </span>
      )
    case 'EXPLORING':
      return (
        <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded border border-[#73503B]/60 bg-[#1D1217]/90 text-[#CBB8AE] font-mono text-[9px] font-semibold tracking-wider uppercase">
          <span className="w-1 h-1 rounded-full bg-[#8A5240] shrink-0" />
          <span>EXPLORING</span>
        </span>
      )
  }
}

/**
 * Interactive Technology Card
 * - Compact State: Name + status dot (clean, no text overload)
 * - Hovered State: Expands to reveal status badge, concise context, and connected project
 */
interface TechnologyCardProps {
  tech: TechnologyItem
  isHovered: boolean
  isAnyHovered: boolean
  onMouseEnter: () => void
  onMouseLeave: () => void
  onClick?: () => void
  animationDelayMs?: number
}

const TechnologyCard: React.FC<TechnologyCardProps> = ({
  tech,
  isHovered,
  isAnyHovered,
  onMouseEnter,
  onMouseLeave,
  onClick,
  animationDelayMs = 0,
}) => {
  return (
    <article
      data-floating-card={tech.name}
      data-card-expanded={isHovered ? 'true' : 'false'}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
      style={{
        animationDelay: `${animationDelayMs}ms`,
      }}
      className={`group relative rounded-md border transition-all duration-300 pointer-events-auto select-none overflow-hidden cursor-pointer ${
        isHovered
          ? 'z-50 w-[240px] sm:w-[255px] p-3 border-[#FF2638] bg-[#220E15]/95 shadow-[0_10px_28px_rgba(0,0,0,0.85),0_0_20px_rgba(255,38,56,0.30)] ring-1 ring-[#FF808C]/40 -translate-y-1'
          : isAnyHovered
          ? 'w-[150px] sm:w-[165px] p-2 sm:p-2.5 border-[#73503B]/30 bg-[#160A0D]/80 opacity-55 shadow-md hover:opacity-90'
          : 'w-[150px] sm:w-[165px] p-2 sm:p-2.5 border-[#73503B]/40 bg-[#1A0B10]/95 shadow-[0_4px_16px_rgba(0,0,0,0.60)] hover:border-[#FF2638]/70 hover:opacity-100 hover:-translate-y-0.5'
      }`}
    >
      {/* Hairline Crimson Accent Gradient on Hover */}
      <div
        className={`absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#FF2638]/70 to-transparent pointer-events-none transition-opacity duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden="true"
      />

      {/* Header: Tech Name & Status Indicator */}
      <div className="flex items-center justify-between gap-1.5">
        <h4
          className={`font-serif tracking-tight truncate transition-colors duration-200 ${
            isHovered
              ? 'text-sm font-bold text-[#FFFDF8]'
              : 'text-xs font-semibold text-[#E0D5C1] group-hover:text-[#FFFDF8]'
          }`}
        >
          {tech.name}
        </h4>
        {isHovered ? <StatusBadge status={tech.status} /> : <StatusDot status={tech.status} />}
      </div>

      {/* Expanded Details: Revealed ONLY when this individual card is hovered */}
      {isHovered && (
        <div className="mt-2 pt-2 border-t border-[#73503B]/30 space-y-2 animate-fadeIn">
          {/* Concise Practical Context Line */}
          <p className="text-[10px] sm:text-[11px] text-[#E0D5C1]/90 leading-relaxed font-sans">
            {tech.context}
          </p>

          {/* Connected Portfolio Project (when applicable) */}
          {tech.relatedProject && (
            <a
              href="#projects"
              onClick={(e) => e.stopPropagation()}
              className="pt-1.5 border-t border-[#73503B]/20 flex items-center justify-between gap-1 text-[9px] font-mono text-[#FFC488] hover:text-[#FFFDF8] transition-colors"
            >
              <span className="flex items-center gap-1 truncate">
                <span className="w-1 h-1 rounded-full bg-[#FF2638] shrink-0" />
                <span className="font-semibold underline decoration-[#FF2638]/50 underline-offset-2 truncate">
                  {tech.relatedProject.title}
                </span>
              </span>
              <span className="text-[#A89084] text-[8px] shrink-0">[PROJECT ↗]</span>
            </a>
          )}
        </div>
      )}
    </article>
  )
}

/**
 * FloatingTechnologyCards
 * 
 * Stage 7.3.3 Implementation:
 * - Outer container is POINTER-EVENTS-NONE (does not block underlying canvas or category nodes)
 * - Individual cards are POINTER-EVENTS-AUTO with continuous interaction zone tracking
 * - Initially renders compact cards (name + subtle status dot)
 * - Hovering an individual card expands its specific details while keeping others compact
 */
export const FloatingTechnologyCards: React.FC<FloatingTechnologyCardsProps> = ({
  categoryId,
  hoveredTechnology,
  isDarkTheme,
  isMobile = false,
  scale = 1.0,
  isLocked = false,
  onUnlock,
  onHoverTechnology,
  onCardHoverEnter,
  onCardHoverLeave,
}) => {
  // Mobile active tech state for touch selection
  const [mobileActiveTech, setMobileActiveTech] = useState<string | null>(null)

  const currentCategory = useMemo(() => {
    if (!categoryId) return null
    return radarCategories.find((c) => c.id === categoryId) || null
  }, [categoryId])

  const placements = useMemo(() => {
    if (!categoryId) return []
    return SECTOR_CARD_LAYOUTS[categoryId] || []
  }, [categoryId])

  if (!currentCategory || !isDarkTheme) {
    return null
  }

  // 1. MOBILE VIEWPORT: Floating Deck Modal with Touch Expansion
  if (isMobile) {
    return (
      <div
        data-testid="floating-cards-mobile"
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-3 sm:p-4 bg-[#100609]/75 backdrop-blur-xs animate-fadeIn pointer-events-auto"
        onClick={onUnlock}
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${currentCategory.label} technology cards`}
          className="relative w-full max-w-md max-h-[80vh] flex flex-col rounded-lg border border-[#FF2638]/50 bg-[#180C10]/95 backdrop-blur-md p-4 shadow-[0_12px_40px_rgba(0,0,0,0.85),0_0_24px_rgba(255,38,56,0.25)] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 pb-2.5 mb-3 border-b border-[#73503B]/40">
            <div className="flex items-center gap-2 font-mono text-xs">
              <span className="w-2 h-2 rounded-full bg-[#FF2638] shadow-[0_0_6px_#FF2638] animate-pulse" />
              <span className="text-[#FFC488] font-bold">
                [{currentCategory.number}] {currentCategory.label}
              </span>
              <span className="text-[#73503B]">|</span>
              <span className="text-[#A89084] text-[10px]">
                {placements.length} TECHNOLOGIES
              </span>
            </div>

            <button
              type="button"
              onClick={onUnlock}
              aria-label="Close technology cards"
              className="p-1 rounded text-[#E0D5C1] hover:text-[#FFFDF8] hover:bg-[#2E0E16] text-xs font-mono transition-colors cursor-pointer"
            >
              CLOSE [×]
            </button>
          </div>

          {/* Cards Stack */}
          <div className="overflow-y-auto space-y-2 pr-1 max-h-[60vh]">
            {placements.map((placement, idx) => {
              const tech = currentCategory.technologies.find(
                (t) => t.name.toLowerCase() === placement.techName.toLowerCase()
              ) || currentCategory.technologies[idx]

              if (!tech) return null
              const isSelected = mobileActiveTech === tech.name

              return (
                <TechnologyCard
                  key={tech.name}
                  tech={tech}
                  isHovered={isSelected}
                  isAnyHovered={mobileActiveTech !== null}
                  onMouseEnter={() => {}}
                  onMouseLeave={() => {}}
                  onClick={() => setMobileActiveTech(isSelected ? null : tech.name)}
                  animationDelayMs={idx * 50}
                />
              )
            })}
          </div>

          <div className="mt-3 pt-2 border-t border-[#73503B]/20 text-center font-mono text-[9px] text-[#A89084]">
            TAP CARD TO REVEAL DETAILS • TAP OUTSIDE TO DISMISS
          </div>
        </div>
      </div>
    )
  }

  // 2. DESKTOP & TABLET VIEWPORT: Orbitally Anchored Floating Cards
  // IMPORTANT: Container is pointer-events-none so it NEVER intercepts clicks on underlying elements!
  return (
    <div
      data-testid="floating-cards-desktop"
      className="absolute inset-0 pointer-events-none z-30 select-none animate-fadeIn"
    >
      {/* Category Sector Header Tag Floating Near Cluster */}
      {isLocked && onUnlock && (
        <div
          className="absolute z-40 pointer-events-auto"
          style={{
            left: '50%',
            top: '88%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          <button
            type="button"
            onClick={onUnlock}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#73503B]/50 bg-[#180C10]/90 text-[#FFC488] hover:text-[#FFFDF8] hover:border-[#FF2638] font-mono text-[10px] tracking-wider transition-all duration-200 shadow-md cursor-pointer group"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF2638] group-hover:animate-ping" />
            <span>RELEASE TARGET LOCK [ESC]</span>
          </button>
        </div>
      )}

      {/* Floating Cards Array */}
      {placements.map((placement, idx) => {
        const tech = currentCategory.technologies.find(
          (t) => t.name.toLowerCase() === placement.techName.toLowerCase()
        ) || currentCategory.technologies[idx]

        if (!tech) return null

        const posX = Math.round(placement.offsetX * scale)
        const posY = Math.round(placement.offsetY * scale)

        const isHovered = hoveredTechnology === tech.name
        const isAnyHovered = hoveredTechnology !== null

        // Varied restrained floating keyframe animation offsets
        const floatDuration = 3.2 + (idx % 3) * 0.6
        const floatDelay = idx * 0.2

        return (
          <div
            key={tech.name}
            className="absolute pointer-events-auto"
            style={{
              left: `calc(50% + ${posX}px)`,
              top: `calc(50% + ${posY}px)`,
              transform: 'translate(-50%, -50%)',
              zIndex: isHovered ? 40 : 30,
            }}
          >
            <div
              style={{
                animation: isHovered
                  ? 'none'
                  : `cardGentleFloat ${floatDuration}s ease-in-out ${floatDelay}s infinite alternate`,
              }}
            >
              <TechnologyCard
                tech={tech}
                isHovered={isHovered}
                isAnyHovered={isAnyHovered}
                onMouseEnter={() => {
                  onCardHoverEnter?.()
                  onHoverTechnology?.(tech.name)
                }}
                onMouseLeave={() => {
                  onCardHoverLeave?.()
                  onHoverTechnology?.(null)
                }}
                animationDelayMs={idx * 40}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}
export default FloatingTechnologyCards
