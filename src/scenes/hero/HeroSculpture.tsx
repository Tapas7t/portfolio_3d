import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Float } from '@react-three/drei'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface HeroSculptureProps {
  isInteractive?: boolean
}

export const HeroSculpture: React.FC<HeroSculptureProps> = ({
  isInteractive = true,
}) => {
  const groupRef = useRef<THREE.Group>(null)
  const coreRef = useRef<THREE.Mesh>(null)
  const outerRingRef = useRef<THREE.Mesh>(null)
  const innerRingRef = useRef<THREE.Mesh>(null)
  const ribbonRef = useRef<THREE.Mesh>(null)
  const prefersReducedMotion = useReducedMotion()

  useFrame((state, delta) => {
    if (prefersReducedMotion) return

    const { pointer } = state

    // Smooth subtle continuous rotation
    if (groupRef.current) {
      if (isInteractive) {
        // Interpolated mouse tilt
        const targetRotX = pointer.y * 0.35
        const targetRotY = pointer.x * 0.45
        groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, targetRotX, 2.5, delta)
        groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, targetRotY, 2.5, delta)
      }
    }

    // Individual component rotations for complex metallic sculpture dynamics
    if (coreRef.current) {
      coreRef.current.rotation.x += delta * 0.2
      coreRef.current.rotation.y += delta * 0.3
    }
    if (ribbonRef.current) {
      ribbonRef.current.rotation.z -= delta * 0.25
      ribbonRef.current.rotation.y += delta * 0.15
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.x += delta * 0.15
      outerRingRef.current.rotation.y += delta * 0.18
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.y -= delta * 0.22
      innerRingRef.current.rotation.z += delta * 0.12
    }
  })

  return (
    <Float
      speed={prefersReducedMotion ? 0 : 1.8}
      rotationIntensity={prefersReducedMotion ? 0 : 0.3}
      floatIntensity={prefersReducedMotion ? 0 : 0.4}
      floatingRange={[-0.15, 0.15]}
    >
      <group ref={groupRef} scale={1.15}>
        {/* Central Complex Metallic Knot */}
        <mesh ref={coreRef} castShadow receiveShadow>
          <torusKnotGeometry args={[0.9, 0.28, 140, 24, 2, 3]} />
          <meshStandardMaterial
            color="#E8E6E4"
            metalness={0.92}
            roughness={0.16}
            envMapIntensity={1.4}
          />
        </mesh>

        {/* Orbiting Sculptural Ribbon */}
        <mesh ref={ribbonRef} rotation={[Math.PI / 4, 0, Math.PI / 6]}>
          <torusGeometry args={[1.5, 0.04, 32, 100]} />
          <meshStandardMaterial
            color="#581526"
            metalness={0.88}
            roughness={0.25}
            emissive="#350D19"
            emissiveIntensity={0.3}
          />
        </mesh>

        {/* Outer Fine Precision Ring */}
        <mesh ref={outerRingRef} rotation={[-Math.PI / 3, Math.PI / 5, 0]}>
          <torusGeometry args={[1.9, 0.02, 24, 120]} />
          <meshStandardMaterial
            color="#FFFFFF"
            metalness={0.98}
            roughness={0.1}
          />
        </mesh>

        {/* Inner Fine Ring */}
        <mesh ref={innerRingRef} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.25, 0.015, 20, 90]} />
          <meshStandardMaterial
            color="#858187"
            metalness={0.85}
            roughness={0.3}
          />
        </mesh>

        {/* Floating Satellite Nodes */}
        <mesh position={[1.4, 0.7, -0.4]}>
          <sphereGeometry args={[0.07, 24, 24]} />
          <meshStandardMaterial color="#FFFFFF" metalness={0.95} roughness={0.05} />
        </mesh>
        <mesh position={[-1.3, -0.8, 0.5]}>
          <sphereGeometry args={[0.09, 24, 24]} />
          <meshStandardMaterial color="#581526" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>
    </Float>
  )
}
