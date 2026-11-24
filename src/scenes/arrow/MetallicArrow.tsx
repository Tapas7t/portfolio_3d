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
 * Engineered with aerospace precision:
 * - Razor-ground faceted chisel broadhead with skeletonized aerodynamic vents
 * - Secondary orthogonal cross-blade for surgical depth
 * - Slender, high-performance carbon-titanium cylindrical shaft with laser-etched rings
 * - 3 sleek, low-profile parabolic stabilizer vanes running along the rear shaft (120° radial)
 * - Machined titanium bowstring nock with burgundy accent ring
 * - Physically based materials: liquid mirror chrome, brushed dark carbon titanium, and burgundy specular clearcoat
 * 
 * Coordinate Orientation:
 * - Longitudinal flight axis: Z (pointing forward towards +Z)
 */
export const MetallicArrow: React.FC<MetallicArrowProps> = ({
  scale = 1,
  accentColor = '#581526',
  chromeColor = '#FFFFFF',
  titaniumColor = '#161418',
  idleSpin = false,
  spinSpeed = 0.5,
}) => {
  const groupRef = useRef<THREE.Group>(null)

  // 1. Aerodynamic Chisel Broadhead Blade (Extruded & Centered)
  const bladeGeometry = useMemo(() => {
    const shape = new THREE.Shape()
    // Needle penetrator tip
    shape.moveTo(0, 0.38)
    // Razor-ground swept cutting edges
    shape.lineTo(0.082, -0.04)
    // Chamfered inner barb relief
    shape.lineTo(0.062, -0.10)
    shape.lineTo(0.020, -0.05)
    // Base junction to ferrule
    shape.lineTo(0, -0.07)
    // Symmetrical left cutting wing
    shape.lineTo(-0.020, -0.05)
    shape.lineTo(-0.062, -0.10)
    shape.lineTo(-0.082, -0.04)
    shape.closePath()

    // Precision skeletonized aerodynamic vent cutout
    const vent = new THREE.Path()
    vent.moveTo(0, 0.24)
    vent.lineTo(0.026, 0.04)
    vent.lineTo(0, -0.02)
    vent.lineTo(-0.026, 0.04)
    vent.closePath()
    shape.holes.push(vent)

    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: 0.006,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.002,
      bevelThickness: 0.002,
    })
    geom.center()
    return geom
  }, [])

  // 2. Secondary Orthogonal Reinforcement Blade (Smaller cross-profile for 3D depth)
  const crossBladeGeometry = useMemo(() => {
    const shape = new THREE.Shape()
    shape.moveTo(0, 0.28)
    shape.lineTo(0.048, -0.03)
    shape.lineTo(0.036, -0.07)
    shape.lineTo(0.014, -0.04)
    shape.lineTo(0, -0.05)
    shape.lineTo(-0.014, -0.04)
    shape.lineTo(-0.036, -0.07)
    shape.lineTo(-0.048, -0.03)
    shape.closePath()

    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: 0.004,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.0015,
      bevelThickness: 0.0015,
    })
    geom.center()
    return geom
  }, [])

  // 3. Low-Profile Aerodynamic Stabilizer Vanes (Running along shaft Z)
  const vaneGeometry = useMemo(() => {
    const shape = new THREE.Shape()
    const r = 0.024 // flush with shaft radius
    const h = 0.046 // low-profile height off shaft

    // Profile along shaft Z: x is along Z (length 0.46 units), y is radial height
    shape.moveTo(0, r)
    shape.lineTo(0.10, r + h * 0.85) // sleek aerodynamic upward sweep
    shape.lineTo(0.38, r + h)        // gentle top curve
    shape.lineTo(0.46, r + h * 0.90) // rear knife-point
    shape.lineTo(0.42, r)            // undercut trailing edge back to shaft
    shape.closePath()

    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: 0.003,
      bevelEnabled: true,
      bevelSegments: 1,
      steps: 1,
      bevelSize: 0.001,
      bevelThickness: 0.001,
    })
    geom.center()
    return geom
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
      {/* 1. AERODYNAMIC CHISEL BROADHEAD (Oriented towards +Z)             */}
      {/* ================================================================= */}
      <group position={[0, 0, 1.22]}>
        {/* Primary Chrome Razor Blade */}
        <mesh
          geometry={bladeGeometry}
          rotation={[Math.PI / 2, 0, 0]}
          castShadow
          receiveShadow
        >
          <meshPhysicalMaterial
            color={chromeColor}
            metalness={0.99}
            roughness={0.06}
            clearcoat={1.0}
            clearcoatRoughness={0.04}
            reflectivity={1.0}
            envMapIntensity={2.5}
          />
        </mesh>

        {/* Secondary Orthogonal Cross Blade (90° rotated) */}
        <mesh
          geometry={crossBladeGeometry}
          rotation={[Math.PI / 2, 0, Math.PI / 2]}
          castShadow
          receiveShadow
        >
          <meshPhysicalMaterial
            color={chromeColor}
            metalness={0.98}
            roughness={0.08}
            clearcoat={0.9}
            envMapIntensity={2.2}
          />
        </mesh>

        {/* Tapered Titanium Ferrule Sleeve */}
        <mesh position={[0, 0, -0.06]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.008, 0.024, 0.26, 24]} />
          <meshStandardMaterial
            color="#222026"
            metalness={0.96}
            roughness={0.12}
            envMapIntensity={1.8}
          />
        </mesh>

        {/* Needle Penetrator Point Tip */}
        <mesh position={[0, 0, 0.16]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <coneGeometry args={[0.008, 0.08, 20]} />
          <meshStandardMaterial
            color={chromeColor}
            metalness={0.99}
            roughness={0.04}
            envMapIntensity={2.6}
          />
        </mesh>

        {/* Burgundy Anodized Accent Ring at Ferrule Base */}
        <mesh position={[0, 0, -0.18]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.025, 0.005, 16, 32]} />
          <meshPhysicalMaterial
            color={accentColor}
            emissive="#350D19"
            emissiveIntensity={0.5}
            metalness={0.92}
            roughness={0.15}
            clearcoat={0.9}
          />
        </mesh>
      </group>

      {/* ================================================================= */}
      {/* 2. SLENDER CARBON-TITANIUM MAIN SHAFT                            */}
      {/* ================================================================= */}
      <group position={[0, 0, 0]}>
        {/* Main Shaft (Length: 2.24 units, Radius: 0.024 units - sleek & fast) */}
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.024, 0.024, 2.24, 24, 1]} />
          <meshPhysicalMaterial
            color={titaniumColor}
            metalness={0.95}
            roughness={0.16}
            clearcoat={0.6}
            clearcoatRoughness={0.15}
            reflectivity={0.85}
            envMapIntensity={1.6}
          />
        </mesh>

        {/* Front Specular Ring Cluster */}
        <mesh position={[0, 0, 0.85]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 0.025, 24]} />
          <meshStandardMaterial color={chromeColor} metalness={0.99} roughness={0.04} />
        </mesh>
        <mesh position={[0, 0, 0.87]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.026, 0.004, 16, 32]} />
          <meshPhysicalMaterial
            color={accentColor}
            emissive="#350D19"
            emissiveIntensity={0.5}
            metalness={0.92}
            roughness={0.15}
          />
        </mesh>

        {/* Mid-Shaft Burgundy Specular Accent Ring */}
        <mesh position={[0, 0, -0.10]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.026, 0.004, 16, 32]} />
          <meshPhysicalMaterial
            color={accentColor}
            emissive="#350D19"
            emissiveIntensity={0.5}
            metalness={0.92}
            roughness={0.15}
          />
        </mesh>

        {/* Rear Shaft Polish Ring (Leading into Fletching Zone) */}
        <mesh position={[0, 0, -0.65]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 0.02, 24]} />
          <meshStandardMaterial color={chromeColor} metalness={0.99} roughness={0.04} />
        </mesh>
        <mesh position={[0, 0, -0.665]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.026, 0.004, 16, 32]} />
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
      {/* 3. AERODYNAMIC STABILIZER VANES (3 Blades at 120° along shaft)     */}
      {/* ================================================================= */}
      <group position={[0, 0, -0.68]}>
        {/* Fin 1 (0° - Top Vertical) */}
        <group rotation={[0, 0, 0]}>
          <mesh
            geometry={vaneGeometry}
            rotation={[0, Math.PI / 2, 0]}
            castShadow
            receiveShadow
          >
            <meshPhysicalMaterial
              color="#222026"
              metalness={0.95}
              roughness={0.15}
              clearcoat={0.7}
              clearcoatRoughness={0.10}
              reflectivity={0.9}
              envMapIntensity={1.8}
            />
          </mesh>
        </group>

        {/* Fin 2 (120° - Bottom-Right) */}
        <group rotation={[0, 0, (Math.PI * 2) / 3]}>
          <mesh
            geometry={vaneGeometry}
            rotation={[0, Math.PI / 2, 0]}
            castShadow
            receiveShadow
          >
            <meshPhysicalMaterial
              color="#222026"
              metalness={0.95}
              roughness={0.15}
              clearcoat={0.7}
              clearcoatRoughness={0.10}
              reflectivity={0.9}
              envMapIntensity={1.8}
            />
          </mesh>
        </group>

        {/* Fin 3 (240° - Bottom-Left) */}
        <group rotation={[0, 0, (Math.PI * 4) / 3]}>
          <mesh
            geometry={vaneGeometry}
            rotation={[0, Math.PI / 2, 0]}
            castShadow
            receiveShadow
          >
            <meshPhysicalMaterial
              color="#222026"
              metalness={0.95}
              roughness={0.15}
              clearcoat={0.7}
              clearcoatRoughness={0.10}
              reflectivity={0.9}
              envMapIntensity={1.8}
            />
          </mesh>
        </group>
      </group>

      {/* ================================================================= */}
      {/* 4. MACHINED TITANIUM BOWSTRING NOCK                              */}
      {/* ================================================================= */}
      <group position={[0, 0, -1.16]}>
        {/* Nock Tapered Shank */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -0.04]} castShadow>
          <cylinderGeometry args={[0.024, 0.016, 0.10, 20]} />
          <meshStandardMaterial
            color="#262329"
            metalness={0.96}
            roughness={0.14}
            envMapIntensity={1.6}
          />
        </mesh>

        {/* Nock Burgundy Trim Ring */}
        <mesh position={[0, 0, -0.01]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.022, 0.004, 16, 32]} />
          <meshPhysicalMaterial
            color={accentColor}
            emissive="#350D19"
            emissiveIntensity={0.6}
            metalness={0.92}
            roughness={0.14}
          />
        </mesh>

        {/* Precision Bowstring Throat Prongs */}
        <mesh position={[0.007, 0, -0.11]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.0035, 0.0045, 0.06, 12]} />
          <meshStandardMaterial color={chromeColor} metalness={0.99} roughness={0.05} />
        </mesh>
        <mesh position={[-0.007, 0, -0.11]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.0035, 0.0045, 0.06, 12]} />
          <meshStandardMaterial color={chromeColor} metalness={0.99} roughness={0.05} />
        </mesh>
      </group>
    </group>
  )
}
