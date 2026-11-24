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
 * - Stays active across the entire portfolio journey
 * - Houses the 3D Metallic Arrow, cinematic camera pursuit, and Futuristic Target
 * - Guaranteed zero obstruction of user clicks, navigation, or text selection
 */
export const PersistentSceneContainer: React.FC = () => {
  const [hasWebGL, setHasWebGL] = useState(true)

  useEffect(() => {
    setHasWebGL(checkWebGLSupport())
  }, [])

  if (!hasWebGL) {
    return <WebGLFallback />
  }

  return (
    <div
      id="persistent-3d-scene"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      role="region"
      aria-label="3D Cinematic Arrow Journey"
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0.35, 0.15, 4.4], fov: 38 }}
        dpr={[1, 1.75]}
        frameloop="always"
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
