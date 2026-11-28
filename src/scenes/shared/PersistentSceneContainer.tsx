import React, { Suspense, useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { WebGLFallback } from '../../components/ui/WebGLFallback'
import { SceneLoader } from '../../components/ui/SceneLoader'
import { StudioLighting } from './StudioLighting'
import { ArrowJourneyController } from '../arrow/ArrowJourneyController'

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

/**
 * PersistentSceneContainer
 * 
 * The single, unified 3D Canvas mounted once at the application root:
 * - Positioned `fixed inset-0 pointer-events-none z-0`
 * - Demand-based tab visibility pausing (GPU consumption drops to 0 when tab hidden)
 * - Houses the responsive 3D Metallic Arrow, cinematic camera pursuit, and Futuristic Target
 * - Guaranteed zero obstruction of user clicks, navigation, or text selection
 */
export const PersistentSceneContainer: React.FC = () => {
  const [hasWebGL, setHasWebGL] = useState(true)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    setHasWebGL(checkWebGLSupport())
  }, [])

  // Performance optimization: pause WebGL RAF loop when tab is hidden/minimized
  useEffect(() => {
    const handleVisibility = () => {
      setIsVisible(!document.hidden)
    }
    document.addEventListener('visibilitychange', handleVisibility)
    return () => document.removeEventListener('visibilitychange', handleVisibility)
  }, [])

  if (!hasWebGL) {
    return <WebGLFallback />
  }

  return (
    <div
      id="persistent-3d-scene"
      className="fixed inset-0 z-10 pointer-events-none overflow-hidden"
      role="region"
      aria-label="3D Cinematic Arrow Journey"
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0.35, 0.15, 4.4], fov: 38 }}
        dpr={[1, 1.75]}
        frameloop={isVisible ? "always" : "never"}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        className="w-full h-full pointer-events-none"
      >
        <Suspense fallback={null}>
          <StudioLighting />
          <ArrowJourneyController />
        </Suspense>
      </Canvas>
      <SceneLoader />
    </div>
  )
}
