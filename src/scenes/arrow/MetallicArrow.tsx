import React, { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'

export interface MetallicArrowProps {
  scale?: number
  accentColor?: string
  chromeColor?: string
  titaniumColor?: string
  idleSpin?: boolean
  spinSpeed?: number
}

/**
 * Procedural 3D Metallic Arrow Component
 * 
 * Engineered with:
 * - Faceted aerodynamic chisel arrowhead with cutting beveled edges
 * - Fluted carbon-titanium cylindrical shaft with machined burgundy accent rings
 * - 3-blade aerodynamic titanium stabilizer fletching fins (120° radial distribution)
 * - Grooved titanium nock / end cap
 * - Physically based materials: polished mirror chrome, brushed dark titanium, and burgundy specular clearcoat
 * 
 * Coordinate Orientation:
 * - Longitudinal flight axis: Z (pointing forward towards +Z)
 */
export const MetallicArrow: React.FC<MetallicArrowProps> = ({
  scale = 1,
  accentColor = '#581526',
  chromeColor = '#FFFFFF',
  titaniumColor = '#18161B',
  idleSpin = false,
  spinSpeed = 0.5,
}) => {
  const groupRef = useRef<THREE.Group>(null)

  // 1. Aerodynamic Chisel Arrowhead Blade Shape (Dual-Edged Broadhead)
  const bladeGeometry = useMemo(() => {
    const shape = new THREE.Shape()
    // Starting from forward penetrator point
    shape.moveTo(0, 0.44)
    // Tapering to right cutting wing
    shape.lineTo(0.14, -0.14)
    // Inner barb relief cut
    shape.lineTo(0.10, -0.20)
    shape.lineTo(0.038, -0.13)
    // Base junction
    shape.lineTo(0, -0.15)
    // Left inner barb relief cut
    shape.lineTo(-0.038, -0.13)
    shape.lineTo(-0.10, -0.20)
    // Left cutting wing
    shape.lineTo(-0.14, -0.14)
    shape.closePath()

    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.020,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.006,
      bevelThickness: 0.006,
    })
  }, [])

  // 2. Secondary Intersecting Cross-Blade (Provides true 3D cruciform arrowhead depth)
  const crossBladeGeometry = useMemo(() => {
    const shape = new THREE.Shape()
    shape.moveTo(0, 0.38)
    shape.lineTo(0.09, -0.10)
    shape.lineTo(0.065, -0.15)
    shape.lineTo(0.03, -0.10)
    shape.lineTo(0, -0.12)
    shape.lineTo(-0.03, -0.10)
    shape.lineTo(-0.065, -0.15)
    shape.lineTo(-0.09, -0.10)
    shape.closePath()

    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.014,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.005,
      bevelThickness: 0.005,
    })
  }, [])

  // 3. Swept-Back Titanium Fletching Fins Shape (Sleek, low-profile aerodynamic vanes)
  const finGeometry = useMemo(() => {
    const shape = new THREE.Shape()
    // Root leading edge
    shape.moveTo(0, 0)
    // Swept-back aerodynamic rake (streamlined vane hugging shaft)
    shape.lineTo(0.095, 0.12)
    // Trailing edge knife point
    shape.lineTo(0.10, 0.52)
    // Inward trailing relief
    shape.lineTo(0.02, 0.56)
    // Root trailing junction
    shape.lineTo(0, 0.54)
    shape.closePath()

    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.005,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.002,
      bevelThickness: 0.002,
    })
  }, [])

  // Optional preview spin
  useFrame((_, delta) => {
    if (idleSpin && groupRef.current) {
      groupRef.current.rotation.z += delta * spinSpeed
    }
  })

  return (
    <group ref={groupRef} scale={scale} dispose={null}>
      {/* ================================================================= */}
      {/* 1. AERODYNAMIC CHISEL ARROWHEAD (Oriented towards +Z)            */}
      {/* ================================================================= */}
      <group position={[0, 0, 1.25]}>
        {/* Primary Chrome Blade (Extruded & centered on Z) */}
        <mesh
          geometry={bladeGeometry}
          rotation={[Math.PI / 2, 0, 0]}
          position={[0, 0, 0.1]}
          castShadow
          receiveShadow
        >
          <meshPhysicalMaterial
            color={chromeColor}
            metalness={0.98}
            roughness={0.08}
            clearcoat={1.0}
            clearcoatRoughness={0.08}
            reflectivity={1.0}
            envMapIntensity={2.4}
          />
        </mesh>

        {/* Secondary Orthogonal Reinforcement Blade (90° rotated) */}
        <mesh
          geometry={crossBladeGeometry}
          rotation={[Math.PI / 2, 0, Math.PI / 2]}
          position={[0, 0, 0.08]}
          castShadow
          receiveShadow
        >
          <meshPhysicalMaterial
            color={chromeColor}
            metalness={0.97}
            roughness={0.1}
            clearcoat={0.9}
            envMapIntensity={2.0}
          />
        </mesh>

        {/* Arrowhead Core Ferrule / Central Reinforcing Cone */}
        <mesh position={[0, 0, 0.02]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.048, 0.02, 0.48, 20]} />
          <meshStandardMaterial
            color="#222026"
            metalness={0.95}
            roughness={0.15}
            envMapIntensity={1.8}
          />
        </mesh>

        {/* Forward Burgundy Accent Collar (Blade Base Ring) */}
        <mesh position={[0, 0, -0.16]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.048, 0.009, 16, 32]} />
          <meshPhysicalMaterial
            color={accentColor}
            emissive="#350D19"
            emissiveIntensity={0.4}
            metalness={0.92}
            roughness={0.16}
            clearcoat={0.8}
            envMapIntensity={1.6}
          />
        </mesh>
      </group>

      {/* ================================================================= */}
      {/* 2. FLUTED CARBON-TITANIUM MAIN SHAFT                             */}
      {/* ================================================================= */}
      <group position={[0, 0, 0]}>
        {/* Main Shaft Body (Length: 2.2 units, Radius: 0.042 units) */}
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.042, 0.042, 2.2, 24, 1]} />
          <meshPhysicalMaterial
            color={titaniumColor}
            metalness={0.94}
            roughness={0.18}
            clearcoat={0.4}
            clearcoatRoughness={0.2}
            reflectivity={0.8}
            envMapIntensity={1.5}
          />
        </mesh>

        {/* Mid-Shaft Machined Polished Chrome Collars */}
        <mesh position={[0, 0, 0.45]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.044, 0.044, 0.04, 24]} />
          <meshStandardMaterial color={chromeColor} metalness={0.99} roughness={0.05} />
        </mesh>
        <mesh position={[0, 0, -0.35]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.044, 0.044, 0.04, 24]} />
          <meshStandardMaterial color={chromeColor} metalness={0.99} roughness={0.05} />
        </mesh>

        {/* Mid-Shaft Burgundy Specular Accent Ring */}
        <mesh position={[0, 0, 0.47]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.046, 0.007, 16, 32]} />
          <meshPhysicalMaterial
            color={accentColor}
            emissive="#350D19"
            emissiveIntensity={0.5}
            metalness={0.92}
            roughness={0.15}
          />
        </mesh>
        <mesh position={[0, 0, -0.37]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.046, 0.007, 16, 32]} />
          <meshPhysicalMaterial
            color={accentColor}
            emissive="#350D19"
            emissiveIntensity={0.5}
            metalness={0.92}
            roughness={0.15}
          />
        </mesh>
      </group>

      {/* ================================================================= */}
      {/* 3. RADIAL STABILIZER FLETCHING FINS (3 Blades at 120°)            */}
      {/* ================================================================= */}
      <group position={[0, 0, -0.65]}>
        {/* Fin 1 (0° - Top Vertical) */}
        <group rotation={[0, 0, 0]}>
          <mesh
            geometry={finGeometry}
            rotation={[Math.PI / 2, 0, -Math.PI / 2]}
            position={[0, 0.04, 0]}
            castShadow
            receiveShadow
          >
            <meshPhysicalMaterial
              color="#232026"
              metalness={0.95}
              roughness={0.14}
              clearcoat={0.6}
              clearcoatRoughness={0.12}
              reflectivity={0.9}
              envMapIntensity={1.8}
            />
          </mesh>
        </group>

        {/* Fin 2 (120° - Bottom-Right) */}
        <group rotation={[0, 0, (Math.PI * 2) / 3]}>
          <mesh
            geometry={finGeometry}
            rotation={[Math.PI / 2, 0, -Math.PI / 2]}
            position={[0, 0.04, 0]}
            castShadow
            receiveShadow
          >
            <meshPhysicalMaterial
              color="#232026"
              metalness={0.95}
              roughness={0.14}
              clearcoat={0.6}
              clearcoatRoughness={0.12}
              reflectivity={0.9}
              envMapIntensity={1.8}
            />
          </mesh>
        </group>

        {/* Fin 3 (240° - Bottom-Left) */}
        <group rotation={[0, 0, (Math.PI * 4) / 3]}>
          <mesh
            geometry={finGeometry}
            rotation={[Math.PI / 2, 0, -Math.PI / 2]}
            position={[0, 0.04, 0]}
            castShadow
            receiveShadow
          >
            <meshPhysicalMaterial
              color="#232026"
              metalness={0.95}
              roughness={0.14}
              clearcoat={0.6}
              clearcoatRoughness={0.12}
              reflectivity={0.9}
              envMapIntensity={1.8}
            />
          </mesh>
        </group>
      </group>

      {/* ================================================================= */}
      {/* 4. MACHINED TITANIUM NOCK / REAR END-CAP                         */}
      {/* ================================================================= */}
      <group position={[0, 0, -1.18]}>
        {/* Nock Tapered Collar */}
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.042, 0.034, 0.16, 20]} />
          <meshStandardMaterial
            color="#262329"
            metalness={0.96}
            roughness={0.14}
            envMapIntensity={1.6}
          />
        </mesh>

        {/* Rear Burgundy Trim Ring */}
        <mesh position={[0, 0, 0.06]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.043, 0.007, 16, 32]} />
          <meshPhysicalMaterial
            color={accentColor}
            emissive="#350D19"
            emissiveIntensity={0.6}
            metalness={0.92}
            roughness={0.14}
          />
        </mesh>

        {/* Polished Chrome Nock Finial Tip */}
        <mesh position={[0, 0, -0.09]}>
          <sphereGeometry args={[0.032, 20, 20]} />
          <meshStandardMaterial
            color={chromeColor}
            metalness={0.99}
            roughness={0.04}
            envMapIntensity={2.5}
          />
        </mesh>
      </group>
    </group>
  )
}
