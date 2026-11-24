import React, { useRef } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface FloatingNarrativeObjectsProps {
  scrollProgress?: number
}

export const FloatingNarrativeObjects: React.FC<FloatingNarrativeObjectsProps> = ({
  scrollProgress = 0,
}) => {
  const { viewport } = useThree()
  const isMobile = viewport.width < 5.5
  const prefersReducedMotion = useReducedMotion()

  const groupRef = useRef<THREE.Group>(null)
  const ring1Ref = useRef<THREE.Mesh>(null)
  const glassRef = useRef<THREE.Mesh>(null)
  const burgundyRef = useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    if (prefersReducedMotion) return

    if (ring1Ref.current) ring1Ref.current.rotation.x += delta * 0.18
    if (glassRef.current) {
      glassRef.current.rotation.x += delta * 0.15
      glassRef.current.rotation.z += delta * 0.12
    }
    if (burgundyRef.current) burgundyRef.current.rotation.y += delta * 0.14

    if (groupRef.current) {
      const expansion = scrollProgress * 1.4
      groupRef.current.position.y = THREE.MathUtils.damp(
        groupRef.current.position.y,
        -scrollProgress * 2.2,
        4.0,
        delta
      )
      groupRef.current.position.z = THREE.MathUtils.damp(
        groupRef.current.position.z,
        -expansion * 1.8,
        4.0,
        delta
      )
    }
  })

  // On very small mobile screens, omit secondary floaters to prevent clutter and preserve GPU
  if (isMobile) return null

  return (
    <group ref={groupRef}>
      {/* 1. Metallic Chrome Ring */}
      <mesh ref={ring1Ref} position={[-2.2, 1.2, -1.0]} scale={0.75}>
        <torusGeometry args={[0.65, 0.04, 20, 80]} />
        <meshStandardMaterial
          color="#FFFFFF"
          metalness={0.98}
          roughness={0.08}
          envMapIntensity={2.0}
        />
      </mesh>

      {/* 2. Glass-like Refractive Polyhedron */}
      <mesh ref={glassRef} position={[2.4, -0.9, -1.2]} scale={0.65}>
        <octahedronGeometry args={[0.7, 0]} />
        <meshPhysicalMaterial
          color="#F7F5F2"
          transmission={0.88}
          opacity={1}
          transparent
          roughness={0.12}
          ior={1.52}
          thickness={1.2}
          reflectivity={0.9}
          envMapIntensity={2.5}
        />
      </mesh>

      {/* 3. Burgundy Reflective Geometric Shape */}
      <mesh ref={burgundyRef} position={[-1.8, -1.4, -0.8]} scale={0.7}>
        <torusGeometry args={[0.5, 0.08, 16, 60]} />
        <meshPhysicalMaterial
          color="#350D19"
          emissive="#581526"
          emissiveIntensity={0.35}
          metalness={0.92}
          roughness={0.16}
          clearcoat={0.9}
          envMapIntensity={1.8}
        />
      </mesh>
    </group>
  )
}
