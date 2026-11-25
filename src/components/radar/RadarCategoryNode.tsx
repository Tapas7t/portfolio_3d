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
  onClick?: () => void
  onMouseEnter?: () => void
  onMouseLeave?: () => void
  onFocus?: () => void
  onBlur?: () => void
}

/**
 * RadarCategoryNode
 * 
 * Cinematic editorial category pill:
 * - Default Light Theme: Warm elevated cream surface (#FBF8F3/90), subtle border (#73503B/25), deep burgundy text (#461B22)
 * - Active Impact Dark Theme: Rich wine/crimson plate (#2E0E16/95), glowing crimson border (#FF2638),
 *   bright ivory/white text (#FFFDF8) with controlled optical glow, and white-hot docking pip at laser impact
 * - Muted State: Subdued opacity into the respective theme background, keeping focus on targeted category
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
  onClick,
  onMouseEnter,
  onMouseLeave,
  onFocus,
  onBlur,
}) => {
  // Determine whether the label is positioned on the right side of the radar
  // On desktop: angles -60, 0, 60 are on the right; 120, 180, 240 are on the left.
  // On mobile: right column is on the right; left column is on the left.
  const isRightSide = isMobileLayout
    ? ['frontend', 'backend', 'database'].includes(category.id)
    : category.angleDeg >= -90 && category.angleDeg <= 90

  // The optical target docking reticle faces toward the central robot:
  // - Right-side labels face the robot on their left -> pip on LEFT
  // - Left-side labels face the robot on their right -> pip on RIGHT
  const pipOnLeft = isRightSide

  // Laser has impacted when burnProgress is active and dark theme has engaged
  const hasImpacted = isActive && (isDarkTheme || burnProgress >= 0.8)

  const targetReticle = (
    <div className="relative z-10 shrink-0 flex items-center justify-center w-4 h-4">
      {hasImpacted ? (
        // Concentrated Energetic Light Flare at Laser Termination Endpoint
        <div className="relative flex items-center justify-center">
          {/* Crimson atmospheric aura */}
          <span
            className="absolute w-6 h-6 rounded-full bg-[#FF2638]/45 blur-xs animate-pulse"
            aria-hidden="true"
          />
          {/* Crimson corona collar */}
          <span
            className="absolute w-4 h-4 rounded-full border border-[#FFD088]/80 bg-[#FF1A2A]/80"
            aria-hidden="true"
          />
          {/* White-Hot Core Focal Dot — Laser Docking Target */}
          <span
            data-radar-pip={category.id}
            className="relative z-10 w-2.5 h-2.5 rounded-full bg-[#FFFFFF] shadow-[0_0_10px_#FFFFFF,0_0_18px_#FF2638]"
          />
        </div>
      ) : isActive ? (
        // Targeting in progress (laser in flight)
        <div className="relative flex items-center justify-center">
          <span
            data-radar-pip={category.id}
            className="w-2.5 h-2.5 rounded-full bg-[#FF2638] shadow-[0_0_6px_#FF2638] animate-pulse"
          />
        </div>
      ) : (
        // Idle / Subdued Precision Target Reticle
        <div className="relative flex items-center justify-center">
          <span
            data-radar-pip={category.id}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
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

  return (
    <div
      style={style}
      className={`group ${className}`}
      data-radar-node={category.id}
    >
      <button
        type="button"
        aria-label={`${category.label} category${isLocked ? ' (locked)' : ''}`}
        aria-pressed={isLocked}
        aria-current={isActive ? 'true' : undefined}
        onClick={onClick}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        onFocus={onFocus}
        onBlur={onBlur}
        className={`relative w-full text-left transition-all duration-500 flex items-center gap-2.5 sm:gap-3 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-md border cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2638] focus-visible:ring-offset-2 overflow-hidden ${
          hasImpacted
            ? 'bg-[#2E0E16]/95 border-[#FF2638] text-[#FFFDF8] shadow-[0_0_24px_rgba(255,38,56,0.50),0_4px_16px_rgba(0,0,0,0.65)] ring-1 ring-[#FFC488]/40 -translate-y-0.5'
            : isActive
            ? 'bg-[#FBF8F3] border-[#FF2638]/70 text-[#461B22] shadow-[0_2px_12px_rgba(255,38,56,0.20)] -translate-y-0.5'
            : isMuted
            ? isDarkTheme
              ? 'border-[#73503B]/20 bg-[#160B0E]/60 text-[#8E7870] opacity-35 hover:opacity-75 hover:text-[#E0D5C1]'
              : 'border-[#73503B]/20 bg-[#FBF8F3]/60 text-[#73503B] opacity-55 hover:opacity-85'
            : 'border-[#73503B]/25 bg-[#FBF8F3]/90 text-[#461B22] shadow-[0_2px_8px_rgba(115,80,59,0.06)] hover:bg-[#461B22] hover:border-[#461B22] hover:text-[#FBF8F3] hover:-translate-y-0.5'
        } ${isMobileLayout ? 'py-2.5 sm:py-3' : ''}`}
      >
        {/* Subtle Warm Wine Sheen across active label */}
        {hasImpacted && (
          <div
            className="absolute inset-0 rounded-md bg-gradient-to-r from-[#FF2638]/20 via-[#DDA066]/15 to-[#FF2638]/20 pointer-events-none"
            aria-hidden="true"
          />
        )}

        {/* Render Reticle on Left if approaching from left */}
        {pipOnLeft && targetReticle}

        {/* Number and Title with Controlled Optical Illumination */}
        <div className="relative z-10 flex items-center gap-2 min-w-0 flex-1">
          <span
            className={`font-mono text-[10px] sm:text-xs font-semibold tracking-wider transition-colors duration-300 shrink-0 ${
              hasImpacted
                ? 'text-[#FFC488] font-bold'
                : isActive
                ? 'text-[#FF4A5A] font-bold'
                : isMuted
                ? 'text-[#8C766B]/60'
                : 'text-[#C88A58] group-hover:text-[#E0D5C1]'
            }`}
          >
            [{category.number}]
          </span>

          {/* Accessible Category Title */}
          <span className="sr-only">{category.label}</span>

          {/* Clean Editorial Title with Subtle Crimson Optical Glow */}
          <span
            aria-hidden="true"
            className={`font-mono text-[11px] sm:text-xs tracking-wider uppercase transition-all duration-300 select-none ${
              hasImpacted
                ? 'text-[#FFFDF8] font-bold tracking-widest'
                : isActive
                ? 'text-[#461B22] font-bold'
                : isMuted
                ? isDarkTheme
                  ? 'text-[#A89084] font-medium'
                  : 'text-[#73503B] font-medium'
                : 'text-[#461B22] font-semibold group-hover:text-[#FBF8F3]'
            }`}
            style={
              hasImpacted
                ? {
                    textShadow:
                      '0 0 10px rgba(255, 38, 56, 0.70), 0 0 20px rgba(255, 38, 56, 0.35)',
                  }
                : undefined
            }
          >
            {category.label}
          </span>
        </div>

        {/* Render Reticle on Right if approaching from right */}
        {!pipOnLeft && targetReticle}
      </button>
    </div>
  )
}
export default RadarCategoryNode
