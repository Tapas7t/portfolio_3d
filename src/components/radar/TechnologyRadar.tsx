import React, { useState, useEffect, useRef, useCallback } from 'react'
import {
  radarCategories,
  CONSTELLATION_LAYOUT,
  ENCLOSED_BACKGROUND_EXPERIMENT,
} from './radarConfig'
import { RadarCharacterCanvas } from './RadarCharacterCanvas'
import { RadarCategoryNode } from './RadarCategoryNode'
import { RadarLaserOverlay, type LaserCoordinates } from './RadarLaserOverlay'
import { FullViewportAtmosphere } from './FullViewportAtmosphere'
import { FloatingTechnologyCards } from './FloatingTechnologyCards'
import { useTechnologyRadar } from './useTechnologyRadar'
import { setRadarDarkState, useRadarDarkState } from './radarState'
import type { EyeNDC } from './ProceduralRobotCharacter'

/**
 * ConstellationReticleGraphics (Stage 7.3.4 Full-Screen Celestial Layout)
 * 
 * Delicate vector guidelines framing the central robotic companion:
 * - Concentric celestial rings framing the central stator
 * - Vector rays connecting the center to each of the 6 primary category constellation positions
 * - Precision tick marks and architectural corner brackets
 * - Transitions smoothly between Light Editorial and Laser-Impact Dark themes
 */
const ConstellationReticleGraphics: React.FC<{
  width: number
  height: number
  isMobile?: boolean
  isActive?: boolean
  isDarkTheme?: boolean
}> = ({ width, height, isMobile = false, isActive = false, isDarkTheme = false }) => {
  const primaryStroke = isDarkTheme
    ? isActive
      ? '#FF4A5A'
      : '#8A5240'
    : isActive
      ? '#8A2E3D'
      : '#73503B'
  const tickStroke = isDarkTheme
    ? isActive
      ? '#FF808C'
      : '#C88A58'
    : isActive
      ? '#DDA066'
      : '#C88A58'
  const ringOpacity1 = isDarkTheme ? (isActive ? 0.28 : 0.18) : isActive ? 0.16 : 0.08
  const ringOpacity2 = isDarkTheme ? (isActive ? 0.38 : 0.24) : isActive ? 0.22 : 0.12

  const cx = width / 2
  const cy = height / 2

  if (isMobile) {
    return (
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none select-none transition-colors duration-500"
        viewBox="0 0 320 240"
        fill="none"
        aria-hidden="true"
      >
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

  const baseRadius = Math.min(width, height)

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none select-none transition-colors duration-500"
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      aria-hidden="true"
    >
      {/* 1. Large Outer Celestial Horizon Guide Ring */}
      <circle
        cx={cx}
        cy={cy}
        r={baseRadius * 0.44}
        stroke={primaryStroke}
        strokeOpacity={ringOpacity1}
        strokeWidth="0.65"
        strokeDasharray="4 8"
      />

      {/* 2. Middle Constellation Orbital Ring */}
      <circle
        cx={cx}
        cy={cy}
        r={baseRadius * 0.28}
        stroke={primaryStroke}
        strokeOpacity={ringOpacity2}
        strokeWidth="0.75"
      />

      {/* 3. Central Stator Framing Ring (Directly beneath Cute Robot Companion) */}
      <circle
        cx={cx}
        cy={cy}
        r="80"
        stroke={tickStroke}
        strokeOpacity={isActive ? 0.45 : 0.20}
        strokeWidth="0.8"
      />
      <circle
        cx={cx}
        cy={cy}
        r="110"
        stroke={primaryStroke}
        strokeOpacity={ringOpacity1}
        strokeWidth="0.5"
        strokeDasharray="2 4"
      />

      {/* 4. Cardinal Axis Hairlines */}
      <line
        x1={cx}
        y1={cy - baseRadius * 0.44}
        x2={cx}
        y2={cy + baseRadius * 0.44}
        stroke={primaryStroke}
        strokeOpacity={ringOpacity1}
        strokeWidth="0.65"
      />
      <line
        x1={cx - baseRadius * 0.44}
        y1={cy}
        x2={cx + baseRadius * 0.44}
        y2={cy}
        stroke={primaryStroke}
        strokeOpacity={ringOpacity1}
        strokeWidth="0.65"
      />

      {/* 5. Delicate Constellation Vector Rays Extending toward 6 Primary Nodes */}
      {Object.values(CONSTELLATION_LAYOUT).map((node) => {
        const targetX = (node.posXPercent / 100) * width
        const targetY = (node.posYPercent / 100) * height
        return (
          <line
            key={node.id}
            x1={cx}
            y1={cy}
            x2={targetX}
            y2={targetY}
            stroke={primaryStroke}
            strokeOpacity={ringOpacity1 * 0.75}
            strokeWidth="0.6"
            strokeDasharray="3 6"
          />
        )
      })}

      {/* 6. Corner Architectural Registration Marks */}
      <g stroke={primaryStroke} strokeOpacity={ringOpacity1} strokeWidth="0.65">
        <path d="M 40 40 L 58 40 M 40 40 L 40 58" />
        <path d={`M ${width - 40} 40 L ${width - 58} 40 M ${width - 40} 40 L ${width - 40} 58`} />
        <path d={`M 40 ${height - 40} L 58 ${height - 40} M 40 ${height - 40} L 40 ${height - 58}`} />
        <path
          d={`M ${width - 40} ${height - 40} L ${width - 58} ${height - 40} M ${width - 40} ${height - 40
            } L ${width - 40} ${height - 58}`}
        />
      </g>
    </svg>
  )
}

/**
 * TechnologyRadar (Stage 7.3.4 Full-Screen Interactive Technology Constellation)
 */
export interface TechnologyRadarProps {
  isEnclosed?: boolean
}

export const TechnologyRadar: React.FC<TechnologyRadarProps> = ({
  isEnclosed: _isEnclosed = ENCLOSED_BACKGROUND_EXPERIMENT,
}) => {
  const [viewportTier, setViewportTier] = useState<'desktop' | 'tablet' | 'mobile'>('desktop')
  const { isDark } = useRadarDarkState()

  const {
    targetedCategory,
    hoveredCategory,
    hoveredTechnology,
    activeCategory,
    lockedCategory,
    isLocked,
    setTargetedCategory,
    setHoveredCategory,
    setHoveredTechnology,
    handleCategoryHover,
    handleCategoryClick,
    handleCategoryFocus,
    clearSelection,
  } = useTechnologyRadar()

  // Dev & Automated Test Bridge
  useEffect(() => {
    if (typeof window !== 'undefined') {
      ; (window as unknown as { __radarTest?: object }).__radarTest = {
        targetedCategory,
        hoveredCategory,
        hoveredTechnology,
        activeCategory,
        lockedCategory,
        isLocked,
        setTargetedCategory,
        setHoveredCategory,
        setHoveredTechnology,
        clearSelection,
      }
    }
  }, [
    targetedCategory,
    hoveredCategory,
    hoveredTechnology,
    activeCategory,
    lockedCategory,
    isLocked,
    setTargetedCategory,
    setHoveredCategory,
    setHoveredTechnology,
    clearSelection,
  ])

  const containerRef = useRef<HTMLDivElement>(null)
  const constellationCanvasRef = useRef<HTMLDivElement>(null)
  const canvasWrapperRef = useRef<HTMLDivElement>(null)
  const latestNDC = useRef<EyeNDC>({ ndcX: 0, ndcY: 0.10 })

  // Dynamic canvas pixel dimensions for SVG and branch calculations
  const [constellationDims, setConstellationDims] = useState<{ width: number; height: number }>({
    width: 1200,
    height: 720,
  })

  useEffect(() => {
    const el = constellationCanvasRef.current
    if (!el) return
    const updateDims = () => {
      const rect = el.getBoundingClientRect()
      if (rect.width > 0 && rect.height > 0) {
        setConstellationDims({ width: Math.round(rect.width), height: Math.round(rect.height) })
      }
    }
    updateDims()
    const ro = new ResizeObserver(updateDims)
    ro.observe(el)
    return () => ro.disconnect()
  }, [viewportTier])

  // Combined hover zone tracking: category node + floating cards
  const hoverLeaveTimerRef = useRef<number | null>(null)
  const isCardsHoveredRef = useRef(false)
  const isNodeHoveredRef = useRef(false)

  const handleCategoryHoverWithGrace = useCallback(
    (id: string) => {
      if (viewportTier === 'mobile') return
      isNodeHoveredRef.current = true
      if (hoverLeaveTimerRef.current) {
        window.clearTimeout(hoverLeaveTimerRef.current)
        hoverLeaveTimerRef.current = null
      }
      handleCategoryHover(id)
    },
    [handleCategoryHover, viewportTier]
  )

  const handleCategoryLeaveWithGrace = useCallback(() => {
    if (viewportTier === 'mobile') return
    isNodeHoveredRef.current = false
    if (hoverLeaveTimerRef.current) {
      window.clearTimeout(hoverLeaveTimerRef.current)
    }
    hoverLeaveTimerRef.current = window.setTimeout(() => {
      if (!isCardsHoveredRef.current && !isNodeHoveredRef.current) {
        clearSelection()
      }
    }, 320)
  }, [clearSelection, viewportTier])

  const handleCategoryFocusWithGrace = useCallback(
    (id: string) => {
      if (viewportTier === 'mobile') return
      isNodeHoveredRef.current = true
      if (hoverLeaveTimerRef.current) {
        window.clearTimeout(hoverLeaveTimerRef.current)
        hoverLeaveTimerRef.current = null
      }
      handleCategoryFocus(id)
    },
    [handleCategoryFocus, viewportTier]
  )

  const handleCategoryBlurWithGrace = useCallback(() => {
    if (viewportTier === 'mobile') return
    isNodeHoveredRef.current = false
    if (hoverLeaveTimerRef.current) {
      window.clearTimeout(hoverLeaveTimerRef.current)
    }
    hoverLeaveTimerRef.current = window.setTimeout(() => {
      if (!isCardsHoveredRef.current && !isNodeHoveredRef.current) {
        clearSelection()
      }
    }, 320)
  }, [clearSelection, viewportTier])

  const handleCardsHoverEnter = useCallback(() => {
    if (viewportTier === 'mobile') return
    isCardsHoveredRef.current = true
    isNodeHoveredRef.current = false
    if (hoverLeaveTimerRef.current) {
      window.clearTimeout(hoverLeaveTimerRef.current)
      hoverLeaveTimerRef.current = null
    }
  }, [viewportTier])

  const handleCardsHoverLeave = useCallback(() => {
    if (viewportTier === 'mobile') return
    isCardsHoveredRef.current = false
    if (hoverLeaveTimerRef.current) {
      window.clearTimeout(hoverLeaveTimerRef.current)
    }
    hoverLeaveTimerRef.current = window.setTimeout(() => {
      if (!isCardsHoveredRef.current && !isNodeHoveredRef.current) {
        clearSelection()
      }
    }, 320)
  }, [clearSelection, viewportTier])

  // Keyboard accessibility: Escape key releases targeting lock
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeCategory) {
        clearSelection()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeCategory, clearSelection])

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

  // 1. Traveling Laser Animation Lifecycle & Laser-Triggered Dark Mode
  useEffect(() => {
    if (!activeCategory) {
      setRadarDarkState(false, null)
      setTravelProgress(0)
      setBurnProgress(0)
      return
    }

    // On mobile, keep the page theme stable (no full-viewport dark flicker) and engage targeting immediately
    if (viewportTier === 'mobile') {
      setRadarDarkState(false, null)
      setTravelProgress(1.0)
      setBurnProgress(1.0)
      return
    }

    const wasAlreadyDark = document.documentElement.getAttribute('data-radar-dark') === 'true'
    if (wasAlreadyDark) {
      setRadarDarkState(true, activeCategory)
    }

    const startTime = performance.now()
    const DURATION = 280
    let rafId: number

    const animateSequence = (now: number) => {
      const elapsed = now - startTime
      const linear = Math.min(1, elapsed / DURATION)
      const eased = 1 - Math.pow(1 - linear, 3)
      setTravelProgress(eased)

      if (linear < 1) {
        setBurnProgress(0)
        rafId = requestAnimationFrame(animateSequence)
      } else {
        setTravelProgress(1.0)
        setBurnProgress(1.0)
        setRadarDarkState(true, activeCategory)
      }
    }

    rafId = requestAnimationFrame(animateSequence)
    return () => cancelAnimationFrame(rafId)
  }, [activeCategory, viewportTier])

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

      const eyeClientX = canvasRect.left + (ndc.ndcX + 1) * 0.5 * canvasRect.width
      const eyeClientY = canvasRect.top + (1 - ndc.ndcY) * 0.5 * canvasRect.height
      const eyeX = eyeClientX - containerRect.left
      const eyeY = eyeClientY - containerRect.top

      // Mode B: Category Targeting Calculation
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

      // Mode A: Cursor Tracking & Free Scan Calculation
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

  const handleContainerMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (viewportTier === 'mobile' || !containerRef.current) return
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
    if (viewportTier === 'mobile') return
    setIsCursorOver(true)
  }

  const handleContainerMouseLeave = () => {
    if (viewportTier === 'mobile') return
    setIsCursorOver(false)
    setIsCursorMoving(false)
    setCursorPos(null)
    if (cursorMotionTimerRef.current) {
      window.clearTimeout(cursorMotionTimerRef.current)
    }
    isCardsHoveredRef.current = false
    isNodeHoveredRef.current = false
    if (hoverLeaveTimerRef.current) {
      window.clearTimeout(hoverLeaveTimerRef.current)
    }
    hoverLeaveTimerRef.current = window.setTimeout(() => {
      if (!isCardsHoveredRef.current && !isNodeHoveredRef.current) {
        clearSelection()
      }
    }, 220)
  }

  const isMobile = viewportTier === 'mobile'
  const isTablet = viewportTier === 'tablet'

  // Prominent scale for the cute robot creature companion
  const characterScale = isMobile ? 0.68 : isTablet ? 1.05 : 1.20

  const mobileLayoutPositions: Record<string, { x: string; y: string; pip: 'left' | 'right' }> = {
    frontend: { x: '19%', y: '11%', pip: 'right' },
    backend: { x: '81%', y: '11%', pip: 'left' },
    'tools-infrastructure': { x: '19%', y: '50%', pip: 'right' },
    database: { x: '81%', y: '50%', pip: 'left' },
    'ai-ml': { x: '19%', y: '89%', pip: 'right' },
    programming: { x: '81%', y: '89%', pip: 'left' },
  }

  const renderCategoryNode = (
    cat: (typeof radarCategories)[number],
    isMobileLayout = false,
    pipOnLeft = false
  ) => (
    <RadarCategoryNode
      key={cat.id}
      category={cat}
      isMobileLayout={isMobileLayout}
      isActive={activeCategory === cat.id}
      isLocked={lockedCategory === cat.id}
      isMuted={activeCategory !== null && activeCategory !== cat.id}
      isDarkTheme={isDark}
      burnProgress={activeCategory === cat.id ? burnProgress : 0}
      pipOnLeft={pipOnLeft}
      onClick={() => handleCategoryClick(cat.id)}
      onMouseEnter={isMobileLayout ? undefined : () => handleCategoryHoverWithGrace(cat.id)}
      onMouseLeave={isMobileLayout ? undefined : handleCategoryLeaveWithGrace}
      onFocus={isMobileLayout ? undefined : () => handleCategoryFocusWithGrace(cat.id)}
      onBlur={isMobileLayout ? undefined : handleCategoryBlurWithGrace}
    />
  )

  return (
    <div
      ref={containerRef}
      onMouseMove={isMobile ? undefined : handleContainerMouseMove}
      onMouseEnter={isMobile ? undefined : handleContainerMouseEnter}
      onMouseLeave={isMobile ? undefined : handleContainerMouseLeave}
      className="relative w-full max-w-[1440px] mx-auto py-2 sm:py-4 select-none"
      aria-label="Interactive 3D Technology Radar"
    >
      {/* 0. Full Viewport Targeting Atmosphere */}
      <FullViewportAtmosphere isActive={isDark} />

      {/* Precision Dual-Core SVG Laser Beam Overlay */}
      <RadarLaserOverlay
        coords={laserCoords}
        isActive={activeCategory !== null}
        travelProgress={travelProgress}
        burnProgress={burnProgress}
        cursorBeam={cursorBeamCoords}
        isCursorScanning={!activeCategory && isCursorOver && isCursorMoving}
      />

      {/* Editorial Header Status Strip */}
      <div
        className={`relative z-10 flex items-center justify-between pb-3 sm:pb-4 border-b mb-4 sm:mb-6 text-[10px] sm:text-xs font-mono uppercase tracking-widest transition-colors duration-700 ${isDark ? 'border-[#73503B]/35 text-[#E0D5C1]/75' : 'border-[#73503B]/20 text-[#73503B]'
          }`}
      >
        <div className="flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full transition-colors duration-300 ${isDark
                ? 'bg-[#FF2638] shadow-[0_0_8px_#FF2638]'
                : isCursorMoving
                  ? 'bg-[#DDA066] animate-pulse'
                  : 'bg-[#C88A58]'
              }`}
            aria-hidden="true"
          />
          <span
            className={`font-semibold transition-colors duration-300 ${isDark ? 'text-[#FF4A5A]' : activeCategory ? 'text-[#461B22]' : 'text-[#461B22]'
              }`}
          >
            {activeCategory && isDark
              ? `TARGET ACQUIRED: ${activeCategory.toUpperCase()}`
              : activeCategory
                ? `TARGETING: ${activeCategory.toUpperCase()}`
                : isCursorMoving
                  ? 'AUTONOMOUS SCANNING: TRACKING CURSOR'
                  : 'CONSTELLATION TELEMETRY'}
          </span>
          <span
            className={`hidden sm:inline ${isDark ? 'text-[#C88A58]/70' : 'text-[#73503B]/60'
              }`}
          >
            {activeCategory && isDark ? '| TARGET LOCKED' : '| FULL-SCREEN ACTIVE OBSERVABILITY'}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[#C88A58] font-semibold">[06 PRIMARY NODES]</span>
          <span
            className={`hidden sm:inline ${isDark ? 'text-[#E0D5C1]/60' : 'text-[#523828]'
              }`}
          >
            360° CONSTELLATION
          </span>
        </div>
      </div>

      {/* ================================================================= */}
      {/* 1. DESKTOP & TABLET VIEWPORT: FULL-SCREEN CONSTELLATION LAYOUT    */}
      {/* ================================================================= */}
      {!isMobile ? (
        <div
          ref={constellationCanvasRef}
          className="relative w-full h-[680px] sm:h-[720px] lg:h-[760px] xl:h-[800px] flex items-center justify-center overflow-visible"
        >
          {/* Subtle Background Celestial Vector Constellation Graphics */}
          <ConstellationReticleGraphics
            width={constellationDims.width}
            height={constellationDims.height}
            isActive={isDark}
            isDarkTheme={isDark}
          />

          {/* Central 3D Cute Robot Companion Canvas (Prominent & Centered) */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
            <div
              ref={canvasWrapperRef}
              className="w-[360px] h-[360px] sm:w-[420px] sm:h-[420px] lg:w-[480px] lg:h-[480px] xl:w-[520px] xl:h-[520px]"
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

          {/* 6 Primary Category Constellation Nodes Positioned Spatially */}
          <div className="absolute inset-0 pointer-events-auto z-20">
            {radarCategories.map((cat) => {
              const layout = CONSTELLATION_LAYOUT[cat.id]
              const posX = layout ? `${layout.posXPercent}%` : '50%'
              const posY = layout ? `${layout.posYPercent}%` : '50%'
              const pipOnLeft = layout?.pipDirection === 'left'

              return (
                <div
                  key={cat.id}
                  className="absolute"
                  style={{
                    left: posX,
                    top: posY,
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  {renderCategoryNode(cat, false, pipOnLeft)}
                </div>
              )
            })}
          </div>

          {/* Branching Technology Nodes & Connected Curved Paths */}
          <FloatingTechnologyCards
            categoryId={hoveredCategory}
            hoveredTechnology={hoveredTechnology}
            isDarkTheme={isDark}
            isMobile={false}
            scale={isTablet ? 0.85 : 1.0}
            isLocked={isLocked}
            containerWidth={constellationDims.width}
            containerHeight={constellationDims.height}
            onUnlock={clearSelection}
            onHoverTechnology={setHoveredTechnology}
            onCardHoverEnter={handleCardsHoverEnter}
            onCardHoverLeave={handleCardsHoverLeave}
          />
        </div>
      ) : (
        /* =============================================================== */
        /* 2. MOBILE VIEWPORT: CONSTELLATION WITH ROBOT IN MIDDLE          */
        /* =============================================================== */
        <div
          ref={constellationCanvasRef}
          onClick={(e) => {
            if (e.target === e.currentTarget && activeCategory) {
              clearSelection()
            }
          }}
          className="relative w-full h-[540px] flex items-center justify-center overflow-visible"
        >
          {/* Background Celestial Vector Constellation Graphics */}
          <ConstellationReticleGraphics
            width={constellationDims.width}
            height={constellationDims.height}
            isMobile
            isActive={activeCategory !== null}
            isDarkTheme={isDark}
          />

          {/* Central 3D Cute Robot Companion Canvas */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
            <div
              ref={canvasWrapperRef}
              className="w-[150px] h-[150px]"
            >
              <RadarCharacterCanvas
                scale={characterScale}
                activeCategory={activeCategory}
                targetNormalized={targetNormalized}
                cursorNormalized={cursorNormalized}
                isCursorActive={false}
                onEyeNDC={handleEyeNDC}
              />
            </div>
          </div>

          {/* 6 Sector Constellation Nodes Positioned Around Central Robot */}
          <div
            className="absolute inset-0 pointer-events-auto z-20"
            onClick={(e) => {
              if (e.target === e.currentTarget && activeCategory) {
                clearSelection()
              }
            }}
          >
            {radarCategories.map((cat) => {
              const pos = mobileLayoutPositions[cat.id] || { x: '50%', y: '50%', pip: 'right' as const }
              return (
                <div
                  key={cat.id}
                  className="absolute"
                  style={{
                    left: pos.x,
                    top: pos.y,
                    transform: 'translate(-50%, -50%)',
                  }}
                >
                  {renderCategoryNode(cat, true, pos.pip === 'left')}
                </div>
              )
            })}
          </div>

          {/* Branching Technology Nodes (Names Only) */}
          <FloatingTechnologyCards
            categoryId={hoveredCategory}
            hoveredTechnology={hoveredTechnology}
            isDarkTheme={isDark}
            isMobile={true}
            isLocked={isLocked}
            containerWidth={constellationDims.width}
            containerHeight={constellationDims.height}
            onUnlock={clearSelection}
            onHoverTechnology={setHoveredTechnology}
          />
        </div>
      )}

      {/* Editorial Footer Legend */}
      <div
        className={`relative z-10 mt-5 sm:mt-6 pt-3 sm:pt-4 border-t flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left font-mono text-[10px] sm:text-xs transition-colors duration-700 ${isDark
            ? 'border-[#73503B]/30 text-[#E0D5C1]/60'
            : 'border-[#73503B]/15 text-[#73503B]'
          }`}
      >
        <span>CENTRAL SYSTEM: CYBERNETIC COMPANION GUIDANCE</span>
        <span className={isDark ? 'text-[#DDA066]' : 'text-[#8A5240]'}>
          FULL-SCREEN TECHNOLOGY CONSTELLATION
        </span>
      </div>
    </div>
  )
}

export default TechnologyRadar
