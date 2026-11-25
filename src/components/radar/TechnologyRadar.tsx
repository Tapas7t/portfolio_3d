import React, { useState, useEffect, useRef, useCallback } from 'react'
import { radarCategories, RADAR_RADIUS } from './radarConfig'
import { RadarCharacterCanvas } from './RadarCharacterCanvas'
import { RadarCategoryNode } from './RadarCategoryNode'
import { RadarLaserOverlay, type LaserCoordinates } from './RadarLaserOverlay'
import { FullViewportAtmosphere } from './FullViewportAtmosphere'
import { useTechnologyRadar } from './useTechnologyRadar'
import { setRadarDarkState } from './radarState'
import type { EyeNDC } from './ProceduralRobotCharacter'

/**
 * RadarReticleGraphics
 * 
 * Delicate, translucent editorial vector radar system:
 * - Subtle concentric orbital guide rings that do not obscure the background arrow
 * - Hairline crosshair axes with precision measurement tick marks
 * - Transitions to illuminated wine & warm amber in dark targeting mode
 */
const RadarReticleGraphics: React.FC<{
  radius: number
  isMobile?: boolean
  isActive?: boolean
}> = ({ radius, isMobile = false, isActive = false }) => {
  const primaryStroke = isActive ? '#8A2E3D' : '#523B2F'
  const tickStroke = isActive ? '#DDA066' : '#C88A58'
  const ringOpacity1 = isActive ? 0.18 : 0.08
  const ringOpacity2 = isActive ? 0.28 : 0.14
  const tickOpacity = isActive ? 0.45 : 0.22

  if (isMobile) {
    return (
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none select-none transition-colors duration-500"
        viewBox="0 0 320 240"
        fill="none"
        aria-hidden="true"
      >
        {/* Subtle upper center orbital arc */}
        <circle
          cx="160"
          cy="120"
          r="92"
          stroke={primaryStroke}
          strokeOpacity={ringOpacity1}
          strokeWidth="0.65"
          strokeDasharray="3 6"
        />
        <circle
          cx="160"
          cy="120"
          r="60"
          stroke={primaryStroke}
          strokeOpacity={ringOpacity2}
          strokeWidth="0.75"
        />
        {/* Crosshair guidelines */}
        <line
          x1="160"
          y1="30"
          x2="160"
          y2="210"
          stroke={primaryStroke}
          strokeOpacity={ringOpacity1}
          strokeWidth="0.65"
        />
        <line
          x1="70"
          y1="120"
          x2="250"
          y2="120"
          stroke={primaryStroke}
          strokeOpacity={ringOpacity1}
          strokeWidth="0.65"
        />
      </svg>
    )
  }

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none select-none transition-colors duration-500"
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      aria-hidden="true"
    >
      {/* 1. Outer Orbital Guide Ring (Subtle hairline dash) */}
      <circle
        cx="400"
        cy="300"
        r={radius * 1.12}
        stroke={primaryStroke}
        strokeOpacity={ringOpacity1}
        strokeWidth="0.65"
        strokeDasharray="3 6"
      />

      {/* 2. Primary Category Orbital Ring (Thin translucent hairline) */}
      <circle
        cx="400"
        cy="300"
        r={radius}
        stroke={primaryStroke}
        strokeOpacity={ringOpacity2}
        strokeWidth="0.75"
      />

      {/* 3. Inner Proximate Ring */}
      <circle
        cx="400"
        cy="300"
        r={radius * 0.55}
        stroke={primaryStroke}
        strokeOpacity={ringOpacity1}
        strokeWidth="0.65"
        strokeDasharray="2 4"
      />

      {/* 4. Central Stator Frame Pedestal (Aligned directly beneath robotic base) */}
      <circle
        cx="400"
        cy="300"
        r="56"
        stroke={tickStroke}
        strokeOpacity={isActive ? 0.45 : 0.22}
        strokeWidth="0.8"
      />

      {/* 5. Cardinal Axis Hairlines (Contained within orbital bounds) */}
      <line
        x1="400"
        y1={300 - radius * 1.12}
        x2="400"
        y2={300 + radius * 1.12}
        stroke={primaryStroke}
        strokeOpacity={ringOpacity1}
        strokeWidth="0.65"
      />
      <line
        x1={400 - radius * 1.12}
        y1="300"
        x2={400 + radius * 1.12}
        y2="300"
        stroke={primaryStroke}
        strokeOpacity={ringOpacity1}
        strokeWidth="0.65"
      />

      {/* 6. Precision Radial Ticks at 60-degree increments aligned with categories */}
      {[-60, 0, 60, 120, 180, 240].map((deg) => {
        const rad = (deg * Math.PI) / 180
        const x1 = 400 + Math.cos(rad) * (radius - 6)
        const y1 = 300 + Math.sin(rad) * (radius - 6)
        const x2 = 400 + Math.cos(rad) * (radius + 6)
        const y2 = 300 + Math.sin(rad) * (radius + 6)
        return (
          <line
            key={deg}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={tickStroke}
            strokeOpacity={tickOpacity}
            strokeWidth="0.8"
          />
        )
      })}

      {/* 7. Corner Technical Registration Marks */}
      <g stroke={primaryStroke} strokeOpacity={ringOpacity1} strokeWidth="0.65">
        <path d="M 50 50 L 65 50 M 50 50 L 50 65" />
        <path d="M 750 50 L 735 50 M 750 50 L 750 65" />
        <path d="M 50 550 L 65 550 M 50 550 L 50 535" />
        <path d="M 750 550 L 735 550 M 750 550 L 750 535" />
      </g>
    </svg>
  )
}

/**
 * TechnologyRadar
 * 
 * Interactive 3D Technology Radar centerpiece:
 * - Bright, highly visible procedural robot mascot with obsidian lacquer and warm bronze highlights
 * - Real-time smooth cursor tracking when exploring the radar area
 * - Traveling coherent laser beam that visibly extends from ocular lens to target category
 * - Dark cinematic targeting atmosphere (translucent radial darkening) preserving background arrow
 * - Active category burn and impact energy ripple styling
 */
export const TechnologyRadar: React.FC = () => {
  const [viewportTier, setViewportTier] = useState<'desktop' | 'tablet' | 'mobile'>('desktop')

  const {
    activeCategory,
    lockedCategory,
    handleCategoryHover,
    handleCategoryLeave,
    handleCategoryClick,
    handleCategoryFocus,
    handleCategoryBlur,
  } = useTechnologyRadar()

  const containerRef = useRef<HTMLDivElement>(null)
  const canvasWrapperRef = useRef<HTMLDivElement>(null)
  const latestNDC = useRef<EyeNDC>({ ndcX: 0, ndcY: 0.10 })

  // Cursor tracking state
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number } | null>(null)
  const [isCursorOver, setIsCursorOver] = useState(false)
  const [isCursorMoving, setIsCursorMoving] = useState(false)
  const cursorMotionTimerRef = useRef<number | null>(null)

  // Robot orientation and laser states
  const [targetNormalized, setTargetNormalized] = useState<{ dx: number; dy: number } | null>(null)
  const [cursorNormalized, setCursorNormalized] = useState<{ dx: number; dy: number } | null>(null)
  const [laserCoords, setLaserCoords] = useState<LaserCoordinates | null>(null)
  const [cursorBeamCoords, setCursorBeamCoords] = useState<LaserCoordinates | null>(null)
  const [travelProgress, setTravelProgress] = useState(1.0)
  const [burnProgress, setBurnProgress] = useState(0.0)

  const handleEyeNDC = useCallback((ndc: EyeNDC) => {
    latestNDC.current = ndc
  }, [])

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth
      if (width < 768) {
        setViewportTier('mobile')
      } else if (width < 1024) {
        setViewportTier('tablet')
      } else {
        setViewportTier('desktop')
      }
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // 1. Traveling Laser Animation Lifecycle
  useEffect(() => {
    if (!activeCategory) {
      setRadarDarkState(false, null)
      setTravelProgress(0)
      setBurnProgress(0)
      return
    }

    // Set full-viewport darkness across navigation and sections
    setRadarDarkState(true, activeCategory)

    // Smooth laser extension over ~260ms with cubic ease-out
    const startTime = performance.now()
    const DURATION = 260
    let rafId: number

    const animateSequence = (now: number) => {
      const elapsed = now - startTime
      const linear = Math.min(1, elapsed / DURATION)
      const eased = 1 - Math.pow(1 - linear, 3)
      setTravelProgress(eased)
      setBurnProgress(eased)

      if (linear < 1) {
        rafId = requestAnimationFrame(animateSequence)
      } else {
        setTravelProgress(1.0)
        setBurnProgress(1.0)
      }
    }

    rafId = requestAnimationFrame(animateSequence)
    return () => cancelAnimationFrame(rafId)
  }, [activeCategory])

  // Clean reset on unmount
  useEffect(() => {
    return () => {
      setRadarDarkState(false, null)
    }
  }, [])

  // 2. Real-time Eye-to-Target & Cursor Laser Alignment Engine
  useEffect(() => {
    let rafId: number

    const updateFrame = () => {
      if (!containerRef.current) return

      const containerRect = containerRef.current.getBoundingClientRect()
      const canvasEl = canvasWrapperRef.current

      if (!canvasEl) {
        rafId = requestAnimationFrame(updateFrame)
        return
      }

      const canvasRect = canvasEl.getBoundingClientRect()
      const ndc = latestNDC.current

      // Three.js NDC mapping to container space:
      const eyeClientX = canvasRect.left + (ndc.ndcX + 1) * 0.5 * canvasRect.width
      const eyeClientY = canvasRect.top + (1 - ndc.ndcY) * 0.5 * canvasRect.height
      const eyeX = eyeClientX - containerRect.left
      const eyeY = eyeClientY - containerRect.top

      // --- A. Mode B: Category Targeting Calculation ---
      if (activeCategory) {
        const pipEl = containerRef.current.querySelector(`[data-radar-pip="${activeCategory}"]`)
        if (pipEl) {
          const pipRect = pipEl.getBoundingClientRect()
          const targetX = pipRect.left + pipRect.width / 2 - containerRect.left
          const targetY = pipRect.top + pipRect.height / 2 - containerRect.top

          const dx = targetX - eyeX
          const dy = targetY - eyeY
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist > 0.001) {
            setTargetNormalized({ dx: dx / dist, dy: dy / dist })
          }

          setLaserCoords({
            x1: eyeX,
            y1: eyeY,
            x2: targetX,
            y2: targetY,
          })
        }
      } else {
        setLaserCoords(null)
        setTargetNormalized(null)
      }

      // --- B. Mode A: Cursor Tracking & Free Scan Calculation ---
      if (cursorPos && isCursorOver) {
        const dxCursor = cursorPos.x - eyeX
        const dyCursor = cursorPos.y - eyeY
        const distCursor = Math.sqrt(dxCursor * dxCursor + dyCursor * dyCursor)
        if (distCursor > 10) {
          setCursorNormalized({ dx: dxCursor / distCursor, dy: dyCursor / distCursor })
        }

        if (isCursorMoving && !activeCategory) {
          setCursorBeamCoords({
            x1: eyeX,
            y1: eyeY,
            x2: cursorPos.x,
            y2: cursorPos.y,
          })
        } else {
          setCursorBeamCoords(null)
        }
      } else {
        setCursorNormalized(null)
        setCursorBeamCoords(null)
      }

      rafId = requestAnimationFrame(updateFrame)
    }

    rafId = requestAnimationFrame(updateFrame)
    return () => cancelAnimationFrame(rafId)
  }, [activeCategory, cursorPos, isCursorOver, isCursorMoving])

  // Mouse event handlers for container cursor following
  const handleContainerMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    setCursorPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
    setIsCursorOver(true)
    setIsCursorMoving(true)

    if (cursorMotionTimerRef.current) {
      window.clearTimeout(cursorMotionTimerRef.current)
    }
    cursorMotionTimerRef.current = window.setTimeout(() => {
      setIsCursorMoving(false)
    }, 1400)
  }

  const handleContainerMouseEnter = () => {
    setIsCursorOver(true)
  }

  const handleContainerMouseLeave = () => {
    setIsCursorOver(false)
    setIsCursorMoving(false)
    setCursorPos(null)
    if (cursorMotionTimerRef.current) {
      window.clearTimeout(cursorMotionTimerRef.current)
    }
  }

  const isMobile = viewportTier === 'mobile'
  const isTablet = viewportTier === 'tablet'

  const activeRadius = isTablet ? RADAR_RADIUS.tablet : RADAR_RADIUS.desktop
  const characterScale = isMobile ? 0.82 : isTablet ? 0.92 : 1.02

  // Mobile split: Col 1 (left side) and Col 2 (right side)
  const mobileLeftCol = [radarCategories[5], radarCategories[4], radarCategories[3]] // DEVOPS, TOOLS, AI/ML
  const mobileRightCol = [radarCategories[0], radarCategories[1], radarCategories[2]] // FRONTEND, BACKEND, DATABASE

  const renderCategoryNode = (cat: (typeof radarCategories)[number], isMobileLayout = false) => (
    <RadarCategoryNode
      key={cat.id}
      category={cat}
      isMobileLayout={isMobileLayout}
      isActive={activeCategory === cat.id}
      isLocked={lockedCategory === cat.id}
      isMuted={activeCategory !== null && activeCategory !== cat.id}
      burnProgress={activeCategory === cat.id ? burnProgress : 0}
      onClick={() => handleCategoryClick(cat.id)}
      onMouseEnter={() => handleCategoryHover(cat.id)}
      onMouseLeave={handleCategoryLeave}
      onFocus={() => handleCategoryFocus(cat.id)}
      onBlur={handleCategoryBlur}
    />
  )

  return (
    <div
      ref={containerRef}
      onMouseMove={handleContainerMouseMove}
      onMouseEnter={handleContainerMouseEnter}
      onMouseLeave={handleContainerMouseLeave}
      className="relative w-full max-w-[1040px] mx-auto py-2 sm:py-4 select-none"
      aria-label="Interactive 3D Technology Radar"
    >
      {/* ================================================================= */}
      {/* 0. FULL-VIEWPORT CINEMATIC TARGETING ATMOSPHERE                   */}
      {/* ================================================================= */}
      <FullViewportAtmosphere isActive={activeCategory !== null} />

      {/* Precision Dual-Core SVG Laser Beam Overlay */}
      <RadarLaserOverlay
        coords={laserCoords}
        isActive={activeCategory !== null}
        travelProgress={travelProgress}
        burnProgress={burnProgress}
        cursorBeam={cursorBeamCoords}
        isCursorScanning={!activeCategory && isCursorOver && isCursorMoving}
      />

      {/* Editorial Header Status Strip (Transparent with subtle hairlines) */}
      <div className="relative z-10 flex items-center justify-between pb-3 sm:pb-4 border-b border-[#73503B]/20 mb-4 sm:mb-6 text-[10px] sm:text-xs font-mono uppercase tracking-widest text-[#73503B]">
        <div className="flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full transition-colors duration-300 ${
              activeCategory
                ? 'bg-[#FF2638] shadow-[0_0_8px_#FF2638]'
                : isCursorMoving
                ? 'bg-[#DDA066] animate-pulse'
                : 'bg-[#C88A58]'
            }`}
            aria-hidden="true"
          />
          <span
            className={`font-semibold transition-colors duration-300 ${
              activeCategory ? 'text-[#FF4A5A]' : 'text-[#461B22]'
            }`}
          >
            {activeCategory
              ? `TARGET ACQUIRED: ${activeCategory.toUpperCase()}`
              : isCursorMoving
              ? 'AUTONOMOUS SCANNING: TRACKING CURSOR'
              : 'RADAR TELEMETRY'}
          </span>
          <span className="hidden sm:inline text-[#73503B]/60">
            {activeCategory ? '| TARGET LOCKED' : '| ACTIVE OBSERVABILITY'}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[#C88A58] font-semibold">[06 SECTORS]</span>
          <span className="hidden sm:inline text-[#523828]">360° COVERAGE</span>
        </div>
      </div>

      {/* ================================================================= */}
      {/* 1. DESKTOP & TABLET VIEWPORT: CIRCULAR 360° ORBITAL COMPOSITION   */}
      {/* ================================================================= */}
      {!isMobile ? (
        <div className="relative w-full h-[520px] lg:h-[580px] flex items-center justify-center">
          {/* Subtle Background Vector Radar Reticle */}
          <RadarReticleGraphics radius={activeRadius} isActive={activeCategory !== null} />

          {/* Central 3D Robotic Character Canvas (Transparent background) */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
            <div
              ref={canvasWrapperRef}
              className="w-[300px] h-[300px] sm:w-[340px] sm:h-[340px] lg:w-[380px] lg:h-[380px]"
            >
              <RadarCharacterCanvas
                scale={characterScale}
                activeCategory={activeCategory}
                targetNormalized={targetNormalized}
                cursorNormalized={cursorNormalized}
                isCursorActive={!activeCategory && isCursorOver}
                onEyeNDC={handleEyeNDC}
              />
            </div>
          </div>

          {/* 6 Category Floating Pills Positioned Trigonometrically on the Orbit */}
          <div className="absolute inset-0 pointer-events-auto z-20">
            {radarCategories.map((cat) => {
              const rad = (cat.angleDeg * Math.PI) / 180
              const x = Math.round(Math.cos(rad) * activeRadius)
              const y = Math.round(Math.sin(rad) * activeRadius)

              return (
                <div
                  key={cat.id}
                  className="absolute"
                  style={{
                    left: `calc(50% + ${x}px)`,
                    top: `calc(50% + ${y}px)`,
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  {renderCategoryNode(cat)}
                </div>
              )
            })}
          </div>
        </div>
      ) : (
        /* =============================================================== */
        /* 2. MOBILE VIEWPORT: ERGONOMIC VERTICAL RADAR COMPOSITION        */
        /* =============================================================== */
        <div className="relative z-10 flex flex-col items-center gap-5">
          {/* Prominent Central Robot Canvas with Compact Orbital Backing */}
          <div className="relative w-full h-[230px] flex items-center justify-center">
            <RadarReticleGraphics radius={100} isMobile isActive={activeCategory !== null} />
            <div
              ref={canvasWrapperRef}
              className="w-[240px] h-[240px] pointer-events-none z-10"
            >
              <RadarCharacterCanvas
                scale={characterScale}
                activeCategory={activeCategory}
                targetNormalized={targetNormalized}
                cursorNormalized={cursorNormalized}
                isCursorActive={!activeCategory && isCursorOver}
                onEyeNDC={handleEyeNDC}
              />
            </div>
          </div>

          {/* Ergonomic 2-Column Symmetrical Category Grid */}
          <div className="w-full grid grid-cols-2 gap-2.5 z-20">
            <div className="space-y-2.5">
              {mobileLeftCol.map((cat) => renderCategoryNode(cat, true))}
            </div>
            <div className="space-y-2.5">
              {mobileRightCol.map((cat) => renderCategoryNode(cat, true))}
            </div>
          </div>
        </div>
      )}

      {/* Editorial Footer Legend (Transparent with subtle hairline) */}
      <div className="relative z-10 mt-5 sm:mt-6 pt-3 sm:pt-4 border-t border-[#73503B]/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left font-mono text-[10px] sm:text-xs text-[#73503B]">
        <span>CENTRAL SYSTEM: AUTONOMOUS OCULAR GUIDANCE</span>
        <span className="text-[#C88A58] font-semibold">VERIFIED STACK ARCHITECTURE</span>
      </div>
    </div>
  )
}
