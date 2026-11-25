import React, { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { useRadarDarkState } from './radarState'

interface FullViewportAtmosphereProps {
  isActive?: boolean
}

/**
 * FullViewportAtmosphere
 * 
 * Cinematic Full-Screen Targeting Atmosphere:
 * - Mounted via React Portal directly into document.body (bypasses any parent overflow / CSS transforms)
 * - Transitions the entire browser viewport from warm cream into deep atmospheric burgundy & near-black
 * - Layered at z-[15]: sits directly between the background 3D arrow scene (z-0) and Technology Radar (z-20)
 * - Rich, translucent radial vignette so the moving 3D arrow and target remain faintly visible beneath it
 * - Strictly pointer-events-none so it never intercepts clicks, scrolling, or gestures
 */
export const FullViewportAtmosphere: React.FC<FullViewportAtmosphereProps> = ({ isActive: propIsActive }) => {
  const [mounted, setMounted] = useState(false)
  const { isDark } = useRadarDarkState()

  const active = propIsActive !== undefined ? propIsActive : isDark

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted || typeof document === 'undefined') {
    return null
  }

  return createPortal(
    <div
      data-radar-atmosphere="full-viewport"
      className="fixed inset-0 pointer-events-none transition-all duration-700 ease-out z-[15]"
      style={{
        opacity: active ? 0.92 : 0,
        background:
          'radial-gradient(circle at 50% 50%, rgba(42, 17, 23, 0.92) 0%, rgba(25, 22, 21, 0.88) 40%, rgba(55, 20, 28, 0.85) 75%, rgba(25, 22, 21, 0.92) 100%)',
        boxShadow: active ? 'inset 0 0 200px rgba(70, 27, 34, 0.65)' : 'none',
      }}
      aria-hidden="true"
    />,
    document.body
  )
}
