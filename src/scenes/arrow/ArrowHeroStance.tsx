import React, { useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { MetallicArrow } from './MetallicArrow'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface ArrowHeroStanceProps {
  scale?: number
}

/**
 * ArrowHeroStance
 * 
 * Renders the 3D Metallic Arrow in its initial Hero "ready-to-launch" position:
 * - Banked at an aggressive, aerodynamic launch angle (-22° pitch, 32° yaw)
 * - Dynamic mouse tracking parallax on desktop
 * - Controlled subtle hovering breath
 * - Preserves accessible reduced-motion preferences
 */
export const ArrowHeroStance: React.FC<ArrowHeroStanceProps> = ({ scale = 1.3 }) => {
  const groupRef = useRef<THREE.Group>(null)
  const targetPointer = useRef(new THREE.Vector2(0, 0))
  const prefersReducedMotion = useReducedMotion()

  useFrame((state, delta) => {
    if (!groupRef.current || prefersReducedMotion) return

    targetPointer.current.x = THREE.MathUtils.damp(
      targetPointer.current.x,
      state.pointer.x * 0.35,
      3.0,
      delta
    )
    targetPointer.current.y = THREE.MathUtils.damp(
      targetPointer.current.y,
      state.pointer.y * 0.25,
      3.0,
      delta
    )

    // Base ready-to-launch stance: angled with tension towards the viewer / narrative path
    groupRef.current.rotation.x = -0.22 + targetPointer.current.y * 0.2
    groupRef.current.rotation.y = 0.55 + targetPointer.current.x * 0.3
    groupRef.current.rotation.z = -0.08 + targetPointer.current.x * 0.1
  })

  return (
    <Float
      speed={prefersReducedMotion ? 0 : 1.6}
      rotationIntensity={prefersReducedMotion ? 0 : 0.08}
      floatIntensity={prefersReducedMotion ? 0 : 0.18}
      floatingRange={[-0.05, 0.05]}
    >
      <group
        ref={groupRef}
        position={[0.3, 0.05, 0.3]}
        rotation={[-0.22, 0.55, -0.08]}
      >
        <MetallicArrow scale={scale} />
      </group>
    </Float>
  )
}
