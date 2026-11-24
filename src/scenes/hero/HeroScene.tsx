import React from 'react'
import { SceneContainer } from '../shared/SceneContainer'
import { StudioLighting } from '../shared/StudioLighting'
import { HeroSculpture } from './HeroSculpture'

interface HeroSceneProps {
  className?: string
}

export const HeroScene: React.FC<HeroSceneProps> = ({ className = "w-full h-full" }) => {
  return (
    <div className={`relative ${className}`}>
      <SceneContainer cameraPosition={[0, 0, 4.8]} fov={38}>
        <StudioLighting />
        <HeroSculpture />
      </SceneContainer>

      {/* Subtle vignette and radial gradient overlay blending with background */}
      <div 
        className="pointer-events-none absolute inset-0 bg-radial from-transparent via-[#100E10]/30 to-[#100E10] opacity-80" 
        aria-hidden="true" 
      />
    </div>
  )
}
