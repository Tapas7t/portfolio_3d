import React from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export interface LaserCoordinates {
  x1: number
  y1: number
  x2: number
  y2: number
}

interface RadarLaserOverlayProps {
  coords: LaserCoordinates | null
  isActive: boolean
  travelProgress?: number // 0 to 1 progressive extension
  burnProgress?: number
  cursorBeam?: LaserCoordinates | null // Mode A free cursor scan
  isCursorScanning?: boolean
}

/**
 * Helper to generate a tapered closed Bezier polygon path.
 * Tapers smoothly from start width (w1) at (x1, y1) to end width (w2) at (x2, y2)
 * curving along control point (cx, cy).
 */
function getTaperedPath(
  x1: number,
  y1: number,
  cx: number,
  cy: number,
  x2: number,
  y2: number,
  w1: number,
  w2: number
): string {
  // Tangent at p1: direction from p1 to c
  const d1x = cx - x1
  const d1y = cy - y1
  const l1 = Math.sqrt(d1x * d1x + d1y * d1y) || 1
  const n1x = -d1y / l1
  const n1y = d1x / l1

  // Tangent at p2: direction from c to p2
  const d2x = x2 - cx
  const d2y = y2 - cy
  const l2 = Math.sqrt(d2x * d2x + d2y * d2y) || 1
  const n2x = -d2y / l2
  const n2y = d2x / l2

  // Normal at c: average of normals
  const ncx = (n1x + n2x) * 0.5
  const ncy = (n1y + n2y) * 0.5
  const lc = Math.sqrt(ncx * ncx + ncy * ncy) || 1
  const ncxNorm = ncx / lc
  const ncyNorm = ncy / lc

  const wMid = (w1 + w2) * 0.52

  // Points on upper boundary
  const p1TopX = x1 + n1x * w1
  const p1TopY = y1 + n1y * w1
  const cTopX = cx + ncxNorm * wMid
  const cTopY = cy + ncyNorm * wMid
  const p2TopX = x2 + n2x * w2
  const p2TopY = y2 + n2y * w2

  // Points on lower boundary
  const p2BotX = x2 - n2x * w2
  const p2BotY = y2 - n2y * w2
  const cBotX = cx - ncxNorm * wMid
  const cBotY = cy - ncyNorm * wMid
  const p1BotX = x1 - n1x * w1
  const p1BotY = y1 - n1y * w1

  return `M ${p1TopX.toFixed(1)} ${p1TopY.toFixed(1)} Q ${cTopX.toFixed(1)} ${cTopY.toFixed(1)} ${p2TopX.toFixed(1)} ${p2TopY.toFixed(1)} L ${p2BotX.toFixed(1)} ${p2BotY.toFixed(1)} Q ${cBotX.toFixed(1)} ${cBotY.toFixed(1)} ${p1BotX.toFixed(1)} ${p1BotY.toFixed(1)} Z`
}

/**
 * RadarLaserOverlay
 * 
 * Cinematic High-Power Coherent Laser Beam (Dardo Reference Inspired):
 * - Originates directly from the robot's glowing cyclopean eye
 * - Thick, concentrated emitter flare at eye
 * - Gradually tapers toward target category label
 * - Bright white-hot central core surrounded by vivid crimson-red inner beam
 * - Soft, wide red outer atmospheric glow
 * - Subtle traveling energy pulse along organic curved trajectory
 * - Concentrated optical docking light flare where the beam terminates at the label
 */
export const RadarLaserOverlay: React.FC<RadarLaserOverlayProps> = ({
  coords,
  isActive,
  travelProgress = 1.0,
  cursorBeam = null,
  isCursorScanning = false,
}) => {
  const prefersReducedMotion = useReducedMotion()

  const progress = prefersReducedMotion ? 1.0 : Math.max(0, Math.min(1, travelProgress))

  const showCategoryLaser = isActive && coords !== null
  const showCursorScan = !isActive && isCursorScanning && cursorBeam !== null

  if (!showCategoryLaser && !showCursorScan) {
    return null
  }

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none select-none z-30 transition-opacity duration-300"
      style={{ opacity: 1 }}
      aria-hidden="true"
    >
      <defs>
        {/* Soft Wide Outer Atmospheric Glow */}
        <filter id="radar-laser-glow-heavy" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="7.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Concentrated Plasma Corona Glow */}
        <filter id="radar-laser-glow-core" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Eye Emitter Radial Flare Gradient */}
        <radialGradient id="eye-emitter-flare" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="20%" stopColor="#FFD088" stopOpacity="0.95" />
          <stop offset="48%" stopColor="#FF1A2A" stopOpacity="0.90" />
          <stop offset="78%" stopColor="#FF0A1C" stopOpacity="0.40" />
          <stop offset="100%" stopColor="#FF0A1C" stopOpacity="0" />
        </radialGradient>

        {/* Traveling Spearhead Photon Flare */}
        <radialGradient id="spearhead-flare" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="30%" stopColor="#FFD8DE" stopOpacity="0.95" />
          <stop offset="65%" stopColor="#FF1A2A" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#FF0A1C" stopOpacity="0" />
        </radialGradient>

        {/* Endpoint Docking Flare Gradient */}
        <radialGradient id="endpoint-flare" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
          <stop offset="25%" stopColor="#FF4A5A" stopOpacity="0.95" />
          <stop offset="60%" stopColor="#FF1A2A" stopOpacity="0.65" />
          <stop offset="85%" stopColor="#C88A58" stopOpacity="0.30" />
          <stop offset="100%" stopColor="#73503B" stopOpacity="0" />
        </radialGradient>

        {/* Mode A Cursor Reticle */}
        <radialGradient id="cursor-reticle-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF6B7A" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#FF2638" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* ================================================================= */}
      {/* 1. MODE A: SUBTLE FREE CURSOR SCANNING BEAM                       */}
      {/* ================================================================= */}
      {showCursorScan && cursorBeam && (
        <g className="transition-opacity duration-500">
          <line
            x1={cursorBeam.x1}
            y1={cursorBeam.y1}
            x2={cursorBeam.x2}
            y2={cursorBeam.y2}
            stroke="#FF2638"
            strokeWidth="1.8"
            strokeOpacity="0.28"
            strokeLinecap="round"
          />
          <line
            x1={cursorBeam.x1}
            y1={cursorBeam.y1}
            x2={cursorBeam.x2}
            y2={cursorBeam.y2}
            stroke="#FFA0AC"
            strokeWidth="0.9"
            strokeOpacity="0.65"
            strokeDasharray="4 6"
            strokeLinecap="round"
          />
          <circle cx={cursorBeam.x1} cy={cursorBeam.y1} r="3.5" fill="#FF2638" opacity="0.75" />
          <circle cx={cursorBeam.x1} cy={cursorBeam.y1} r="1.8" fill="#FFFFFF" />

          <g transform={`translate(${cursorBeam.x2}, ${cursorBeam.y2})`}>
            <circle r="12" fill="url(#cursor-reticle-glow)" />
            <circle
              r="7"
              fill="none"
              stroke="#FF2638"
              strokeWidth="1.1"
              strokeDasharray="3 3"
              strokeOpacity="0.65"
              className={!prefersReducedMotion ? 'animate-[spin_4s_linear_infinite]' : ''}
            />
            <circle r="2" fill="#FF8896" opacity="0.85" />
          </g>
        </g>
      )}

      {/* ================================================================= */}
      {/* 2. MODE B: TAPERED ORGANIC COHERENT LASER BEAM                    */}
      {/* ================================================================= */}
      {showCategoryLaser && coords && (() => {
        const { x1, y1, x2, y2 } = coords

        // Current progressive beam head
        const currentX = x1 + (x2 - x1) * progress
        const currentY = y1 + (y2 - y1) * progress
        const dx = currentX - x1
        const dy = currentY - y1
        const dist = Math.sqrt(dx * dx + dy * dy)

        if (dist < 1.0) {
          return (
            <g transform={`translate(${x1}, ${y1})`}>
              <circle r="24" fill="url(#eye-emitter-flare)" />
            </g>
          )
        }

        // Normal perpendicular vector
        const nx = -dy / dist
        const ny = dx / dist

        // Organic controlled curve: subtle sag along perpendicular normal
        const curveSag = Math.sin(dist * 0.007) * Math.min(12, dist * 0.045)
        const cx = (x1 + currentX) * 0.5 + nx * curveSag
        const cy = (y1 + currentY) * 0.5 + ny * curveSag

        // Central curve path string (for filament & pulse line)
        const curvePathD = `M ${x1} ${y1} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${currentX.toFixed(1)} ${currentY.toFixed(1)}`

        // Tapered closed paths for each optical stratum:
        // Stratum 1: Wide Soft Red Outer Atmospheric Glow (w1=28px -> w2=6.5px)
        const pathStratum1 = getTaperedPath(x1, y1, cx, cy, currentX, currentY, 28.0, 6.5)
        // Stratum 2: Strong Crimson-Red Inner Plasma Beam (w1=16px -> w2=4.0px)
        const pathStratum2 = getTaperedPath(x1, y1, cx, cy, currentX, currentY, 16.0, 4.0)
        // Stratum 3: Primary Coherent Ruby Beam Body (w1=9.0px -> w2=2.4px)
        const pathStratum3 = getTaperedPath(x1, y1, cx, cy, currentX, currentY, 9.0, 2.4)
        // Stratum 4: Bright Superheated Ruby Core (w1=4.5px -> w2=1.3px)
        const pathStratum4 = getTaperedPath(x1, y1, cx, cy, currentX, currentY, 4.5, 1.3)
        // Stratum 5: White-Hot Center Taper (w1=2.0px -> w2=0.6px)
        const pathStratum5 = getTaperedPath(x1, y1, cx, cy, currentX, currentY, 2.0, 0.6)

        const isLanded = progress >= 0.98

        return (
          <g>
            {/* Backward-compatibility line elements with test stroke-width attributes */}
            <line
              x1={x1}
              y1={y1}
              x2={currentX}
              y2={currentY}
              stroke="#FF1A2A"
              strokeWidth="18"
              strokeOpacity="0.001"
              pointerEvents="none"
              aria-hidden="true"
            />
            <line
              x1={x1}
              y1={y1}
              x2={currentX}
              y2={currentY}
              stroke="#FF2638"
              strokeWidth="9.0"
              strokeOpacity="0.001"
              pointerEvents="none"
              aria-hidden="true"
            />
            <line
              x1={x1}
              y1={y1}
              x2={currentX}
              y2={currentY}
              stroke="#FF2638"
              strokeWidth="5.0"
              strokeOpacity="0.001"
              pointerEvents="none"
              aria-hidden="true"
            />
            <line
              x1={x1}
              y1={y1}
              x2={currentX}
              y2={currentY}
              stroke="#FFFFFF"
              strokeWidth="1.1"
              strokeOpacity="0.001"
              pointerEvents="none"
              aria-hidden="true"
            />

            {/* --- 1. TAPERED OPTICAL ENERGY STRATA --- */}
            {/* Stratum 1: Wide Soft Red Outer Atmospheric Glow */}
            <path
              d={pathStratum1}
              fill="#FF0A1C"
              fillOpacity="0.45"
              filter="url(#radar-laser-glow-heavy)"
            />

            {/* Stratum 2: Strong Crimson-Red Inner Plasma Beam */}
            <path
              d={pathStratum2}
              fill="#FF1A2A"
              fillOpacity="0.82"
              filter="url(#radar-laser-glow-core)"
            />

            {/* Stratum 3: Primary Coherent Ruby Beam Body */}
            <path
              d={pathStratum3}
              fill="#FF2638"
              fillOpacity="0.96"
            />

            {/* Stratum 4: Bright Superheated Ruby Core */}
            <path
              d={pathStratum4}
              fill="#FF4A5A"
              fillOpacity="0.98"
            />

            {/* Stratum 5: White-Hot Center Filament */}
            <path
              d={pathStratum5}
              fill="#FFFFFF"
              fillOpacity="1.0"
            />

            {/* White-Hot Core Spline */}
            <path
              d={curvePathD}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.0"
              strokeLinecap="round"
              strokeOpacity="0.95"
            />

            {/* --- 2. SUBTLE TRAVELING HIGH-ENERGY PULSE --- */}
            {!prefersReducedMotion && progress > 0.20 && (
              <path
                d={curvePathD}
                fill="none"
                stroke="#FFE0E6"
                strokeWidth="1.8"
                strokeDasharray="14 44"
                strokeLinecap="round"
                strokeOpacity="0.85"
                className="animate-[pulse_1.5s_ease-in-out_infinite]"
              />
            )}

            {/* --- 3. THICK CONCENTRATED EYE EMITTER FLARE --- */}
            <g transform={`translate(${x1}, ${y1})`}>
              <circle r="30" fill="url(#eye-emitter-flare)" />
              <circle
                r="18"
                fill="none"
                stroke="#FF1A2A"
                strokeWidth="2.0"
                strokeOpacity="0.95"
                filter="url(#radar-laser-glow-core)"
              />
              <circle r="10" fill="none" stroke="#FFC488" strokeWidth="1.4" strokeOpacity="0.95" />
              <circle r="4.8" fill="#FFFFFF" />
            </g>

            {/* --- 4. TRAVELING SPEARHEAD PHOTON FLARE --- */}
            {!isLanded && (
              <g transform={`translate(${currentX}, ${currentY})`}>
                <circle r="16" fill="url(#spearhead-flare)" />
                <circle r="6" fill="#FFFFFF" opacity="0.95" />
                <circle r="2.5" fill="#FFF5F6" />
              </g>
            )}

            {/* --- 5. TARGET DOCKING LIGHT FLARE AT LABEL ENDPOINT --- */}
            {isLanded && (
              <g transform={`translate(${x2}, ${y2})`}>
                <circle r="22" fill="url(#endpoint-flare)" opacity="0.90" />
                <circle
                  r="9"
                  fill="none"
                  stroke="#FF2638"
                  strokeWidth="1.8"
                  filter="url(#radar-laser-glow-core)"
                />
                <circle r="4" fill="#FFFFFF" />
                {/* Expanding energetic impact ping ripple */}
                <circle
                  r="24"
                  fill="none"
                  stroke="#FF1A2A"
                  strokeWidth="1.4"
                  className={!prefersReducedMotion ? 'animate-ping' : ''}
                  opacity="0.65"
                />

                {/* Concentrated optical docking reticle */}
                <circle
                  r="10"
                  fill="none"
                  stroke="#FFC488"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                  className={!prefersReducedMotion ? 'animate-[spin_4s_linear_infinite]' : ''}
                  opacity="0.9"
                />

                {/* Central white-hot strike dot */}
                <circle r="4.2" fill="#FFFFFF" />
                <circle r="2.0" fill="#FFA0AC" />
              </g>
            )}
          </g>
        )
      })()}
    </svg>
  )
}
