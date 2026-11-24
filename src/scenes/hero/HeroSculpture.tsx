import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Float } from '@react-three/drei'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useHeroScrollTrigger } from '../../hooks/useHeroScrollTrigger'
import { HeroSculptureModel } from './HeroSculptureModel'
import { FloatingNarrativeObjects } from './FloatingNarrativeObjects'

interface HeroSculptureProps {
  isInteractive?: boolean
  modelUrl?: string
}

export const HeroSculpture: React.FC<HeroSculptureProps> = ({
  isInteractive = true,
  modelUrl,
}) => {
  const containerRef = useRef<THREE.Group>(null)
  const motionGroupRef = useRef<THREE.Group>(null)
  const prefersReducedMotion = useReducedMotion()
  const scrollState = useHeroScrollTrigger()

  // Track smoothed mouse coordinates
  const targetPointer = useRef(new THREE.Vector2(0, 0))

  useFrame((state, delta) => {
    if (!motionGroupRef.current) return

    // 1. Damped Pointer Response on Desktop
    if (!prefersReducedMotion && isInteractive) {
      targetPointer.current.x = THREE.MathUtils.damp(
        targetPointer.current.x,
        state.pointer.x * 0.45,
        3.0,
        delta
      )
      targetPointer.current.y = THREE.MathUtils.damp(
        targetPointer.current.y,
        state.pointer.y * 0.35,
        3.0,
        delta
      )
    }

    // 2. GSAP ScrollTrigger Integration
    const scrollProgress = prefersReducedMotion ? 0 : scrollState.current.progress

    // Continuous scroll-driven rotation:
    // Moves out of opening composition, changes perspective, and deepens into Z
    const targetScrollRotY = scrollProgress * Math.PI * 0.95
    const targetScrollRotX = scrollProgress * Math.PI * 0.4
    const targetScrollRotZ = scrollProgress * Math.PI * 0.15

    const targetScrollPosX = scrollProgress * 1.3
    const targetScrollPosZ = -scrollProgress * 2.2
    const targetScrollPosY = -scrollProgress * 0.85

    // 3. Continuous Slow Idle Rotation
    const idleDelta = prefersReducedMotion ? 0 : delta * 0.08
    motionGroupRef.current.rotation.y += idleDelta

    // Apply combined transformations with smooth damping
    if (containerRef.current) {
      containerRef.current.rotation.x = THREE.MathUtils.damp(
        containerRef.current.rotation.x,
        targetPointer.current.y + targetScrollRotX,
        4.0,
        delta
      )
      containerRef.current.rotation.y = THREE.MathUtils.damp(
        containerRef.current.rotation.y,
        targetPointer.current.x + targetScrollRotY,
        4.0,
        delta
      )
      containerRef.current.rotation.z = THREE.MathUtils.damp(
        containerRef.current.rotation.z,
        targetScrollRotZ,
        4.0,
        delta
      )

      containerRef.current.position.x = THREE.MathUtils.damp(
        containerRef.current.position.x,
        targetScrollPosX,
        4.0,
        delta
      )
      containerRef.current.position.y = THREE.MathUtils.damp(
        containerRef.current.position.y,
        targetScrollPosY,
        4.0,
        delta
      )
      containerRef.current.position.z = THREE.MathUtils.damp(
        containerRef.current.position.z,
        targetScrollPosZ,
        4.0,
        delta
      )
    }
  })

  return (
    <Float
      speed={prefersReducedMotion ? 0 : 1.4}
      rotationIntensity={prefersReducedMotion ? 0 : 0.25}
      floatIntensity={prefersReducedMotion ? 0 : 0.35}
      floatingRange={[-0.12, 0.12]}
    >
      <group ref={containerRef}>
        <group ref={motionGroupRef}>
          {/* Main Metallic Sculpture */}
          <HeroSculptureModel modelUrl={modelUrl} />

          {/* Floating Abstract Secondary Objects (Metallic Rings, Glass Polyhedron, Burgundy Shapes) */}
          <FloatingNarrativeObjects scrollProgress={scrollState.current.progress} />
        </group>
      </group>
    </Float>
  )
}
