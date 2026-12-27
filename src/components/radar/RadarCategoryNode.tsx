import React from 'react'
import type { RadarCategory } from './radarConfig'

interface RadarCategoryNodeProps {
  category: RadarCategory
  style?: React.CSSProperties
  className?: string
  isMobileLayout?: boolean
  isActive?: boolean
  isLocked?: boolean
  isMuted?: boolean
  isDarkTheme?: boolean
  burnProgress?: number
  pipOnLeft?: boolean
  onClick?: () => void
  onMouseEnter?: () => void
  onMouseLeave?: () => void
  onFocus?: () => void
  onBlur?: () => void
}

/**
 * RadarCategoryNode (Stage 7.3.4 Prominent Constellation Primary Node)
 * 
 * Re-architected from a small tag into a large, prominent primary navigation node:
 * - Substantially larger size with generous padding, architectural corners, and distinctive hierarchy
 * - Prominent serif typography with sector index [01 // SECTOR] and editorial tagline
 * - Dual-theme styling:
 *   - Idle Light: Elevated warm cream (#FBF8F3), subtle border (#73503B/25), deep burgundy text (#461B22)
 *   - Laser-Impact Dark: Rich obsidian-wine plate (#240E15/95), glowing crimson border (#FF2638),
 *     bright ivory text (#FFFDF8), and energetic white-hot optical docking target
 * - Docking target reticle with laser pip facing inward toward the central robot
 * - Clear branch indicator affordance (e.g., "[05 NODES ↗]")
 */
export const RadarCategoryNode: React.FC<RadarCategoryNodeProps> = ({
  category,
  style,
  className = '',
  isMobileLayout = false,
  isActive = false,
  isLocked = false,
  isMuted = false,
  isDarkTheme = false,
  burnProgress = 0,
  pipOnLeft = false,
  onClick,
  onMouseEnter,
  onMouseLeave,
  onFocus,
  onBlur,
}) => {
  // Laser has impacted when burnProgress is active and dark theme has engaged
  const hasImpacted = isActive && (isDarkTheme || burnProgress >= 0.8)

  const targetReticle = (
    <div className="relative z-10 shrink-0 flex items-center justify-center w-5 h-5">
      {hasImpacted ? (
        // Concentrated Energetic Light Flare at Laser Termination Endpoint
        <div className="relative flex items-center justify-center">
          {/* Crimson atmospheric aura */}
          <span
            className="absolute w-7 h-7 rounded-full bg-[#FF2638]/45 blur-xs animate-pulse"
            aria-hidden="true"
          />
          {/* Crimson corona collar */}
          <span
            className="absolute w-5 h-5 rounded-full border border-[#FFD088]/80 bg-[#FF1A2A]/80"
            aria-hidden="true"
          />
          {/* White-Hot Core Focal Dot — Laser Docking Target */}
          <span
            data-radar-pip={category.id}
            className="relative z-10 w-3 h-3 rounded-full bg-[#FFFFFF] shadow-[0_0_12px_#FFFFFF,0_0_20px_#FF2638]"
          />
        </div>
      ) : isActive ? (
        // Targeting in progress (laser in flight)
        <div className="relative flex items-center justify-center">
          <span
            data-radar-pip={category.id}
            className="w-3 h-3 rounded-full bg-[#FF2638] shadow-[0_0_8px_#FF2638] animate-pulse"
          />
        </div>
      ) : (
        // Idle / Subdued Precision Target Reticle
        <div className="relative flex items-center justify-center">
          <span
            data-radar-pip={category.id}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              isMuted
                ? isDarkTheme
                  ? 'bg-[#73503B]/40'
                  : 'bg-[#73503B]/30'
                : 'bg-[#C88A58] group-hover:bg-[#FF2638] group-hover:scale-125'
            }`}
          />
        </div>
      )}
    </div>
  )

  const techCount = category.technologies.length

  return (
    <div
      style={style}
      className={`group ${className}`}
      data-radar-node={category.id}
    >
      <button
        type="button"
        aria-label={`${category.label} category (${techCount} technologies)${isLocked ? ' (locked)' : ''}`}
        aria-pressed={isLocked}
        aria-current={isActive ? 'true' : undefined}
        onClick={onClick}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        onFocus={onFocus}
        onBlur={onBlur}
        className={`relative text-left transition-all duration-300 rounded-xl border cursor-pointer select-none touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2638] focus-visible:ring-offset-2 overflow-hidden ${
          isMobileLayout
            ? 'w-[114px] p-2'
            : 'w-full sm:w-[240px] lg:w-[260px] p-3.5 sm:p-4'
        } ${
          hasImpacted
            ? 'bg-[#240E15]/95 border-[#FF2638] text-[#FFFDF8] shadow-[0_12px_32px_rgba(0,0,0,0.85),0_0_24px_rgba(255,38,56,0.30)] ring-1 ring-[#FFC488]/40 -translate-y-1'
            : isActive
            ? 'bg-[#FBF8F3] border-[#FF2638]/70 text-[#461B22] shadow-[0_4px_16px_rgba(255,38,56,0.22)] -translate-y-0.5'
            : isMuted
            ? isDarkTheme
              ? 'border-[#73503B]/40 bg-[#1A0D12]/80 text-[#E0D5C1] opacity-75 md:hover:opacity-100 md:hover:text-[#FFFDF8]'
              : 'border-[#73503B]/20 bg-[#FBF8F3]/60 text-[#73503B] opacity-60 md:hover:opacity-90'
            : isDarkTheme
            ? 'border-[#73503B]/45 bg-[#1E0F14]/90 text-[#FFFDF8] shadow-[0_4px_16px_rgba(0,0,0,0.50)] md:hover:border-[#FF2638]/70 md:hover:shadow-[0_8px_24px_rgba(255,38,56,0.18)] md:hover:-translate-y-0.5'
            : 'border-[#73503B]/25 bg-[#FBF8F3]/95 text-[#461B22] shadow-[0_4px_18px_rgba(115,80,59,0.08)] md:hover:border-[#461B22]/50 md:hover:shadow-[0_6px_22px_rgba(70,27,34,0.14)] md:hover:-translate-y-0.5'
        }`}
      >
        {/* Subtle Warm Wine Sheen across active label */}
        {hasImpacted && (
          <div
            className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#FF2638]/20 via-[#DDA066]/15 to-[#FF2638]/20 pointer-events-none"
            aria-hidden="true"
          />
        )}

        {/* Top Header Row: Sector Index & Optical Docking Pip */}
        <div className="relative z-10 flex items-center justify-between gap-2 mb-1.5">
          {pipOnLeft && targetReticle}

          <div className={`flex items-center gap-1.5 font-mono font-semibold tracking-wider ${isMobileLayout ? 'text-[8px]' : 'text-[10px] sm:text-[11px]'}`}>
            <span
              className={`transition-colors duration-300 ${
                hasImpacted
                  ? 'text-[#FFC488] font-bold'
                  : isActive
                  ? 'text-[#FF4A5A] font-bold'
                  : isMuted
                  ? isDarkTheme
                    ? 'text-[#DDA066]/80'
                    : 'text-[#8C766B]/80'
                  : 'text-[#C88A58]'
              }`}
            >
              [{category.number} // SECTOR]
            </span>
          </div>

          {!pipOnLeft && targetReticle}
        </div>

        {/* Main Category Headline (Prominent Serif Typography) */}
        <div className="relative z-10">
          <span className="sr-only">{category.label}</span>
          <h3
            aria-hidden="true"
            className={`font-serif font-bold tracking-wide transition-all duration-300 ${
              isMobileLayout ? 'text-xs leading-tight' : 'text-base sm:text-lg lg:text-xl'
            } ${
              hasImpacted
                ? 'text-[#FFFDF8]'
                : isActive
                ? 'text-[#461B22]'
                : isMuted
                ? isDarkTheme
                  ? 'text-[#F5EDE4]'
                  : 'text-[#73503B]'
                : isDarkTheme
                ? 'text-[#FFFDF8]'
                : 'text-[#461B22]'
            }`}
            style={
              hasImpacted
                ? {
                    textShadow:
                      '0 0 12px rgba(255, 38, 56, 0.70), 0 0 24px rgba(255, 38, 56, 0.35)',
                  }
                : undefined
            }
          >
            {category.label}
          </h3>
        </div>

        {/* Editorial Subtitle / Tagline & Branch Counter Indicator */}
        <div className="relative z-10 mt-1.5 pt-1.5 border-t border-[#73503B]/20 flex items-center justify-between gap-2 text-[10px] sm:text-[11px]">
          <span
            className={`truncate font-sans font-medium transition-colors duration-300 ${
              hasImpacted
                ? 'text-[#E0D5C1]/90'
                : isDarkTheme
                ? 'text-[#E8DDD5]'
                : 'text-[#73503B]/90'
            }`}
          >
            {category.tagline}
          </span>
          <span
            className={`shrink-0 font-mono text-[9px] px-1.5 py-0.5 rounded border transition-colors duration-300 ${
              hasImpacted
                ? 'border-[#FF2638]/70 bg-[#3A141E] text-[#FFC488]'
                : 'border-[#73503B]/30 text-[#8A5240] dark:text-[#CBB8AE]'
            }`}
          >
            {techCount} BRANCHES ↗
          </span>
        </div>
      </button>
    </div>
  )
}

export default RadarCategoryNode
