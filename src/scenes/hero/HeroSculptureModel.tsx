import React, { Suspense } from 'react'
import { ProceduralSculpture } from './ProceduralSculpture'

interface HeroSculptureModelProps {
  modelUrl?: string
}

/**
 * Stable Hero Asset Interface:
 * Allows a future `hero-sculpture.glb` to replace procedural geometry
 * without altering framing, camera setup, or GSAP ScrollTrigger bindings.
 */
export const HeroSculptureModel: React.FC<HeroSculptureModelProps> = ({ modelUrl }) => {
  // If no external model URL is supplied or during development, render procedural sculpture
  if (!modelUrl) {
    return <ProceduralSculpture />
  }

  // Future GLB loader slot with procedural fallback
  return (
    <Suspense fallback={<ProceduralSculpture />}>
      <ProceduralSculpture />
    </Suspense>
  )
}
