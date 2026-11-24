import React, { Suspense, useState, useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { Canvas } from '@react-three/fiber'
import { WebGLFallback } from '../../components/ui/WebGLFallback'
import { SceneLoader } from '../../components/ui/SceneLoader'

interface SceneContainerProps {
  children: ReactNode
  className?: string
  cameraPosition?: [number, number, number]
  fov?: number
  enableFallback?: boolean
}

function checkWebGLSupport(): boolean {
  if (typeof window === 'undefined') return true
  try {
    const canvas = document.createElement('canvas')
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}

export const SceneContainer: React.FC<SceneContainerProps> = ({
  children,
  className = "w-full h-full",
  cameraPosition = [0, 0, 5],
  fov = 42,
  enableFallback = true,
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [hasWebGL, setHasWebGL] = useState(true)
  const [isIntersecting, setIsIntersecting] = useState(true)

  useEffect(() => {
    setHasWebGL(checkWebGLSupport())
  }, [])

  // Offscreen rendering pause: Stop WebGL RAF loop when scrolled out of view to save GPU/CPU
  useEffect(() => {
    if (!containerRef.current || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting)
      },
      {
        root: null,
        rootMargin: '200px 0px 200px 0px', // Pre-activate 200px before scrolling into viewport
        threshold: 0.01,
      }
    )

    observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [])

  if (!hasWebGL && enableFallback) {
    return <WebGLFallback />
  }

  return (
    <div
      ref={containerRef}
      className={`relative ${className}`}
      role="region"
      aria-label="3D Interactive Visual"
    >
      <Canvas
        camera={{ position: cameraPosition, fov }}
        dpr={[1, 1.75]}
        frameloop={isIntersecting ? "always" : "never"}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        className="w-full h-full pointer-events-auto"
      >
        <Suspense fallback={null}>
          {children}
        </Suspense>
      </Canvas>
      <SceneLoader />
    </div>
  )
}
