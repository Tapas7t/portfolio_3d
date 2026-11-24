import React, { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import { createAsymmetricalRibbonCurve, createSecondaryRibbonCurve } from './sculptureGeometry'

export const ProceduralSculpture: React.FC = () => {
  const { viewport } = useThree()
  const isMobile = viewport.width < 5.5

  const primaryCurve = useMemo(() => createAsymmetricalRibbonCurve(), [])
  const secondaryCurve = useMemo(() => createSecondaryRibbonCurve(), [])

  const coreMeshRef = useRef<THREE.Mesh>(null)
  const fin1Ref = useRef<THREE.Mesh>(null)
  const fin2Ref = useRef<THREE.Mesh>(null)

  // Scale sculpture adaptively based on viewport
  const sculptureScale = isMobile ? 0.95 : 1.18

  useFrame((_, delta) => {
    if (coreMeshRef.current) {
      coreMeshRef.current.rotation.x += delta * 0.12
      coreMeshRef.current.rotation.y += delta * 0.18
    }
    if (fin1Ref.current) {
      fin1Ref.current.rotation.z -= delta * 0.15
    }
    if (fin2Ref.current) {
      fin2Ref.current.rotation.y += delta * 0.1
    }
  })

  return (
    <group scale={sculptureScale}>
      {/* 1. Primary Asymmetrical Fluid Ribbon — Polished Chrome */}
      <mesh castShadow receiveShadow>
        <tubeGeometry args={[primaryCurve, isMobile ? 100 : 160, isMobile ? 0.18 : 0.2, 20, true]} />
        <meshPhysicalMaterial
          color="#F7F5F2"
          metalness={0.96}
          roughness={0.12}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
          reflectivity={1.0}
          envMapIntensity={1.8}
        />
      </mesh>

      {/* 2. Secondary Interconnecting Ribbon — Dark Wine / Liquid Titanium */}
      <mesh castShadow receiveShadow>
        <tubeGeometry args={[secondaryCurve, isMobile ? 80 : 120, isMobile ? 0.1 : 0.11, 16, false]} />
        <meshPhysicalMaterial
          color="#350D19"
          emissive="#581526"
          emissiveIntensity={0.25}
          metalness={0.94}
          roughness={0.18}
          clearcoat={0.8}
          clearcoatRoughness={0.15}
          envMapIntensity={1.5}
        />
      </mesh>

      {/* 3. Central Faceted Geometric Core — Obsidian Chrome */}
      <mesh ref={coreMeshRef} position={[0.05, -0.05, 0.1]} castShadow receiveShadow>
        <icosahedronGeometry args={[isMobile ? 0.48 : 0.55, 1]} />
        <meshStandardMaterial
          color="#160810"
          metalness={0.98}
          roughness={0.08}
          envMapIntensity={2.2}
        />
      </mesh>

      {/* 4. Fine Orbiting Architectural Ribbon Ring 1 */}
      <mesh ref={fin1Ref} rotation={[Math.PI / 3, Math.PI / 4, 0]}>
        <torusGeometry args={[isMobile ? 1.5 : 1.75, 0.022, 20, isMobile ? 80 : 120]} />
        <meshStandardMaterial
          color="#FFFFFF"
          metalness={0.98}
          roughness={0.06}
          envMapIntensity={2.0}
        />
      </mesh>

      {/* 5. Intersecting Architectural Ring 2 with Burgundy Glint */}
      <mesh ref={fin2Ref} rotation={[-Math.PI / 4, 0, Math.PI / 3]}>
        <torusGeometry args={[isMobile ? 1.25 : 1.4, 0.028, 20, isMobile ? 70 : 100]} />
        <meshStandardMaterial
          color="#581526"
          metalness={0.92}
          roughness={0.14}
          emissive="#350D19"
          emissiveIntensity={0.35}
          envMapIntensity={1.6}
        />
      </mesh>

      {/* 6. Satellite Accent Nodes (Desktop only to save mobile draw calls) */}
      {!isMobile && (
        <>
          <mesh position={[1.45, 0.85, -0.5]}>
            <sphereGeometry args={[0.08, 24, 24]} />
            <meshStandardMaterial color="#FFFFFF" metalness={0.99} roughness={0.04} envMapIntensity={2.5} />
          </mesh>
          <mesh position={[-1.35, -0.95, 0.6]}>
            <sphereGeometry args={[0.1, 24, 24]} />
            <meshStandardMaterial color="#581526" metalness={0.95} roughness={0.1} emissive="#350D19" emissiveIntensity={0.4} />
          </mesh>
        </>
      )}
    </group>
  )
}
