import React from 'react'
import { SceneContainer } from '../shared/SceneContainer'
import { StudioLighting } from '../shared/StudioLighting'
import { HeroSculpture } from './HeroSculpture'
import { ArrowHeroStance } from '../arrow/ArrowHeroStance'
import { FuturisticTarget } from '../target/FuturisticTarget'

export type HeroViewMode = 'arrow' | 'target' | 'sculpture'

interface HeroSceneProps {
  className?: string
  modelUrl?: string
  viewMode?: HeroViewMode
}

export const HeroScene: React.FC<HeroSceneProps> = ({
  className = "w-full h-full",
  modelUrl,
  viewMode = 'arrow',
}) => {
  return (
    <div className={`relative ${className}`}>
      <SceneContainer cameraPosition={[0.3, 0.05, 4.8]} fov={37}>
        <StudioLighting />
        {viewMode === 'arrow' ? (
          <ArrowHeroStance scale={0.82} />
        ) : viewMode === 'target' ? (
          <group position={[0.2, 0.05, 0.2]} rotation={[0.1, -0.2, 0]}>
            <FuturisticTarget scale={1.05} />
          </group>
        ) : (
          <HeroSculpture modelUrl={modelUrl} />
        )}
      </SceneContainer>

      {/* Subtle deep vignette blending into #100E10 */}
      <div 
        className="pointer-events-none absolute inset-0 bg-radial from-transparent via-[#100E10]/20 to-[#100E10] opacity-80" 
        aria-hidden="true" 
      />
    </div>
  )
}
