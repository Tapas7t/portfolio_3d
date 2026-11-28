import React, { useRef, useState, useEffect, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { PerspectiveCamera } from '@react-three/drei'
import { ProceduralRobotCharacter, type EyeNDC } from './ProceduralRobotCharacter'

interface RadarCharacterCanvasProps {
  scale?: number
  className?: string
  activeCategory?: string | null
  targetNormalized?: { dx: number; dy: number } | null
  cursorNormalized?: { dx: number; dy: number } | null
  isCursorActive?: boolean
  onEyeNDC?: (ndc: EyeNDC) => void
}

/**
 * Dedicated Studio Lighting for the Radar Robotic Mascot
 * Engineered to accentuate the obsidian lacquer shell, burgundy edge reflections,
 * and warm amber mechanical highlights.
 */
const RadarStudioLighting: React.FC = () => {
  return (
    <>
      {/* 1. Lifted Warm Ambient Fill (Illuminates shadow crevices and reveals contours) */}
      <ambientLight color="#5E3A44" intensity={1.6} />

      {/* 2. Primary Key Light — Warm Studio Key from Front-Left */}
      <directionalLight
        position={[2.4, 3.4, 4.0]}
        color="#FFF8F2"
        intensity={3.2}
        castShadow={false}
      />

      {/* 3. Front-Right Soft Fill Light */}
      <directionalLight
        position={[-2.4, -0.3, 2.8]}
        color="#F8EFE4"
        intensity={2.0}
        castShadow={false}
      />

      {/* 4. Soft Frontal Key Grazing Light (lifts recessed neck and chest emblem) */}
      <directionalLight
        position={[0, 0.6, 3.4]}
        color="#FFF4E8"
        intensity={1.5}
        castShadow={false}
      />

      {/* 5. High-Angle Burgundy Rim Light (creates signature wine lacquer glints) */}
      <directionalLight
        position={[0.2, 2.8, -2.4]}
        color="#FF4A5A"
        intensity={4.5}
        castShadow={false}
      />

      {/* 6. Low Lateral Amber Rim Light (grazes mechanical stator & shoulders) */}
      <directionalLight
        position={[-2.8, 0.3, -0.8]}
        color="#E8B66F"
        intensity={4.2}
        castShadow={false}
      />

      {/* 7. Subtle Ground Bounce Light */}
      <directionalLight
        position={[0, -2.5, 0.8]}
        color="#9E6E50"
        intensity={0.9}
        castShadow={false}
      />
    </>
  )
}

/**
 * RadarCharacterCanvas
 * 
 * A dedicated, isolated WebGL Canvas scoped solely to the Technology Radar:
 * - 100% physically decoupled from the persistent flight arrow camera & spline
 * - Frameloop controlled dynamically via IntersectionObserver (0% GPU load offscreen)
 * - Capped DPR preventing mobile fill-rate degradation
 * - Pure alpha transparency blending seamlessly with the cream background
 */
export const RadarCharacterCanvas: React.FC<RadarCharacterCanvasProps> = ({
  scale = 0.85,
  className = 'w-full h-full',
  activeCategory = null,
  targetNormalized = null,
  cursorNormalized = null,
  isCursorActive = false,
  onEyeNDC,
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isInView, setIsInView] = useState(false)
  const [isTabVisible, setIsTabVisible] = useState(true)

  // 1. IntersectionObserver: Pause RAF rendering when scrolled out of view
  useEffect(() => {
    const el = containerRef.current
    if (!el || typeof window === 'undefined') return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting)
      },
      {
        threshold: 0.05,
        rootMargin: '100px 0px 100px 0px',
      }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // 2. Tab Visibility: Drop WebGL loops to 0 whenever browser tab is minimized or hidden
  useEffect(() => {
    const handleVisibility = () => {
      setIsTabVisible(!document.hidden)
    }
    document.addEventListener('visibilitychange', handleVisibility)
    return () => document.removeEventListener('visibilitychange', handleVisibility)
  }, [])

  const shouldRender = isInView && isTabVisible

  return (
    <div
      ref={containerRef}
      className={`relative pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <Canvas
        frameloop={shouldRender ? 'always' : 'never'}
        dpr={[1, Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 1, 1.75)]}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
        }}
        className="w-full h-full"
      >
        <PerspectiveCamera makeDefault position={[0, 0.08, 4.0]} fov={35} />
        <Suspense fallback={null}>
          <RadarStudioLighting />
          <ProceduralRobotCharacter
            scale={scale}
            activeCategory={activeCategory}
            targetNormalized={targetNormalized}
            cursorNormalized={cursorNormalized}
            isCursorActive={isCursorActive}
            onEyeProjected={onEyeNDC}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}
