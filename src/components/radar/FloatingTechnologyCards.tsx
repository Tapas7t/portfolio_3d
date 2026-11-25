import React, { useMemo } from 'react'
import { radarCategories, type TechnologyItem, type TechnologyStatus } from './radarConfig'

export interface FloatingTechnologyCardsProps {
  categoryId: string | null
  isDarkTheme: boolean
  isMobile?: boolean
  scale?: number
  isLocked?: boolean
  onUnlock?: () => void
  onCardHoverEnter?: () => void
  onCardHoverLeave?: () => void
}

interface CardPlacement {
  techName: string
  // Offsets in px relative to container center (50%, 50%) on desktop
  offsetX: number
  offsetY: number
  isFeatured?: boolean
}

/**
 * Sector Card Placement Map (Desktop Baseline at 215px Orbit Radius)
 * Carefully calibrated to:
 * 1. Emerge directly from the active sector's radial coordinates
 * 2. Leave the central robot mascot (r < 110px) 100% visible
 * 3. Never clip outside the 1040px x 580px container bounds
 * 4. Form an adjacent, natural interaction zone bridging the category pill and cards
 */
const SECTOR_CARD_LAYOUTS: Record<string, CardPlacement[]> = {
  frontend: [
    { techName: 'React', offsetX: 130, offsetY: -215, isFeatured: true },
    { techName: 'TypeScript', offsetX: 255, offsetY: -150 },
    { techName: 'Next.js', offsetX: 250, offsetY: -50 },
    { techName: 'Tailwind CSS', offsetX: 145, offsetY: -75 },
    { techName: 'JavaScript (ES6+)', offsetX: 30, offsetY: -205 },
  ],
  backend: [
    { techName: 'Node.js', offsetX: 260, offsetY: -95, isFeatured: true },
    { techName: 'Express.js', offsetX: 275, offsetY: 10 },
    { techName: 'REST APIs', offsetX: 245, offsetY: 115 },
  ],
  database: [
    { techName: 'MongoDB', offsetX: 245, offsetY: 85, isFeatured: true },
    { techName: 'Mongoose', offsetX: 255, offsetY: 175 },
    { techName: 'SQLite', offsetX: 115, offsetY: 215 },
  ],
  programming: [
    { techName: 'Python', offsetX: -245, offsetY: 85, isFeatured: true },
    { techName: 'JavaScript', offsetX: -255, offsetY: 175 },
    { techName: 'TypeScript', offsetX: -115, offsetY: 215 },
  ],
  'ai-ml': [
    { techName: 'Prompt Engineering', offsetX: -260, offsetY: -100, isFeatured: true },
    { techName: 'AI Integration', offsetX: -275, offsetY: 0 },
    { techName: 'LLM APIs', offsetX: -260, offsetY: 95 },
    { techName: 'AI-Assisted Development', offsetX: -150, offsetY: -170 },
    { techName: 'Machine Learning Fundamentals', offsetX: -150, offsetY: 175 },
  ],
  'tools-infrastructure': [
    { techName: 'Git', offsetX: -130, offsetY: -215, isFeatured: true },
    { techName: 'GitHub', offsetX: -255, offsetY: -150 },
    { techName: 'Vite', offsetX: -250, offsetY: -50 },
    { techName: 'Postman', offsetX: -145, offsetY: -75 },
    { techName: 'Docker', offsetX: -30, offsetY: -205 },
  ],
}

/**
 * StatusBadge Component
 * Clean, compact editorial status badges without fabricated percentage bars
 */
const StatusBadge: React.FC<{ status: TechnologyStatus }> = ({ status }) => {
  switch (status) {
    case 'CORE':
      return (
        <span
          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded border border-[#C88A58]/70 bg-[#2E1A14]/90 text-[#FFC488] font-mono text-[9px] font-semibold tracking-wider uppercase"
          title="Core: Actively utilized in production projects"
        >
          <span className="w-1 h-1 rounded-full bg-[#FF9D42] shadow-[0_0_4px_#FF9D42] shrink-0" />
          <span>CORE</span>
        </span>
      )
    case 'BUILDING':
      return (
        <span
          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded border border-[#FF2638]/70 bg-[#2E0E16]/90 text-[#FF808C] font-mono text-[9px] font-semibold tracking-wider uppercase"
          title="Building: Practical experience actively in development"
        >
          <span className="w-1 h-1 rounded-full bg-[#FF2638] shadow-[0_0_4px_#FF2638] animate-pulse shrink-0" />
          <span>BUILDING</span>
        </span>
      )
    case 'EXPLORING':
      return (
        <span
          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded border border-[#73503B]/60 bg-[#1D1217]/90 text-[#CBB8AE] font-mono text-[9px] font-semibold tracking-wider uppercase"
          title="Exploring: Investigating emerging architectural frontiers"
        >
          <span className="w-1 h-1 rounded-full bg-[#8A5240] shrink-0" />
          <span>EXPLORING</span>
        </span>
      )
  }
}

/**
 * Single Floating Card
 */
interface SingleFloatingCardProps {
  tech: TechnologyItem
  isFeatured?: boolean
  style?: React.CSSProperties
  className?: string
  animationDelayMs?: number
}

const SingleFloatingCard: React.FC<SingleFloatingCardProps> = ({
  tech,
  isFeatured = false,
  style,
  className = '',
  animationDelayMs = 0,
}) => {
  return (
    <article
      data-floating-card={tech.name}
      style={{
        ...style,
        animationDelay: `${animationDelayMs}ms`,
      }}
      className={`group relative rounded-md border border-[#73503B]/40 bg-[#1A0B10]/95 backdrop-blur-md p-2.5 sm:p-3 shadow-[0_6px_20px_rgba(0,0,0,0.65),0_0_12px_rgba(255,38,56,0.12)] hover:border-[#FF2638]/80 hover:shadow-[0_8px_24px_rgba(255,38,56,0.25)] hover:scale-[1.02] transition-all duration-300 pointer-events-auto select-none overflow-hidden ${
        isFeatured ? 'ring-1 ring-[#FFC488]/30' : ''
      } ${className}`}
    >
      {/* Top Hairline Crimson Accent Gradient */}
      <div
        className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#FF2638]/70 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Header: Tech Name & Status */}
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <h4 className="font-serif text-xs sm:text-sm font-bold text-[#FFFDF8] tracking-tight group-hover:text-[#FFC488] transition-colors">
          {tech.name}
        </h4>
        <StatusBadge status={tech.status} />
      </div>

      {/* Concise Practical Context Line */}
      <p className="text-[10px] sm:text-[11px] text-[#E0D5C1]/90 leading-relaxed font-sans line-clamp-2">
        {tech.context}
      </p>

      {/* Connected Project Link (when applicable) */}
      {tech.relatedProject && (
        <a
          href="#projects"
          className="mt-2 pt-1.5 border-t border-[#73503B]/25 flex items-center justify-between gap-1 text-[9px] sm:text-[10px] font-mono text-[#FFC488] hover:text-[#FFFDF8] transition-colors"
        >
          <span className="flex items-center gap-1 truncate">
            <span className="w-1 h-1 rounded-full bg-[#FF2638] shrink-0" />
            <span className="font-semibold">{tech.relatedProject.title}</span>
          </span>
          <span className="text-[#A89084] text-[8px] sm:text-[9px] shrink-0">
            [PROJECT ↗]
          </span>
        </a>
      )}
    </article>
  )
}

/**
 * FloatingTechnologyCards
 * 
 * Interactive floating technology cards:
 * - Emerges immediately around the active category node upon laser impact
 * - Forms a continuous hover interaction zone with the category trigger
 * - Supports keyboard and mobile tap-to-open and tap-outside-to-close behavior
 */
export const FloatingTechnologyCards: React.FC<FloatingTechnologyCardsProps> = ({
  categoryId,
  isDarkTheme,
  isMobile = false,
  scale = 1.0,
  isLocked = false,
  onUnlock,
  onCardHoverEnter,
  onCardHoverLeave,
}) => {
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

  // 1. MOBILE VIEWPORT: Ergonomic floating deck anchored over the category area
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
          onClick={(e) => e.stopPropagation()} // Prevent backdrop dismissal when tapping cards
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
          <div className="overflow-y-auto space-y-2.5 pr-1 max-h-[60vh]">
            {placements.map((placement, idx) => {
              const tech = currentCategory.technologies.find(
                (t) => t.name.toLowerCase() === placement.techName.toLowerCase()
              ) || currentCategory.technologies[idx]

              if (!tech) return null

              return (
                <SingleFloatingCard
                  key={tech.name}
                  tech={tech}
                  isFeatured={placement.isFeatured}
                  animationDelayMs={idx * 60}
                />
              )
            })}
          </div>

          {/* Dismiss instruction */}
          <div className="mt-3 pt-2 border-t border-[#73503B]/20 text-center font-mono text-[9px] text-[#A89084]">
            TAP OUTSIDE OR CLOSE BUTTON TO DISMISS
          </div>
        </div>
      </div>
    )
  }

  // 2. DESKTOP & TABLET VIEWPORT: Orbitally anchored floating cards
  return (
    <div
      data-testid="floating-cards-desktop"
      onMouseEnter={onCardHoverEnter}
      onMouseLeave={onCardHoverLeave}
      className="absolute inset-0 pointer-events-auto z-30 select-none animate-fadeIn"
      style={{
        // Bridge padding to ensure seamless pointer transition
        contain: 'layout style',
      }}
    >
      {/* Category Sector Header Tag Floating Near Cluster */}
      {isLocked && onUnlock && (
        <div
          className="absolute z-40"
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
              width: placement.isFeatured ? '240px' : '215px',
            }}
          >
            <div
              style={{
                animation: `cardGentleFloat ${floatDuration}s ease-in-out ${floatDelay}s infinite alternate`,
              }}
            >
              <SingleFloatingCard
                tech={tech}
                isFeatured={placement.isFeatured}
                animationDelayMs={idx * 45}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}
export default FloatingTechnologyCards
