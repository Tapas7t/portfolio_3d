import React, { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { globalFlightScroll } from '../../hooks/usePersistentFlightScroll'

export interface FuturisticTargetProps {
  scale?: number
  position?: [number, number, number]
  rotation?: [number, number, number]
  /**
   * Reversible impact progress value (0.0 = idle, 1.0 = fully settled post-impact).
   * If omitted, automatically synchronizes with global flight scroll.
   */
  impactProgress?: number
  idleRotation?: boolean
  coreColor?: string
  titaniumColor?: string
  chromeColor?: string
}

/**
 * Procedural 3D Abstract Futuristic Target / Circular Portal
 * 
 * Destination portal for the 3D Arrow Journey in the Contact section:
 * - Central translucent burgundy energy core & arrestor socket
 * - 12-segment radial mechanical iris blades
 * - Inner machined notched titanium ring (clockwise rotation)
 * - Intermediate floating segmented orbital ring with burgundy lightguides (counter-clockwise)
 * - Outer heavy kinetic stator ring with 6 perimeter containment pods
 * - Reversible shockwave pulse & core glow driven by `impactProgress`
 */
export const FuturisticTarget: React.FC<FuturisticTargetProps> = ({
  scale = 1,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  impactProgress = 0,
  idleRotation = true,
  coreColor = '#581526',
  titaniumColor = '#18161B',
  chromeColor = '#FFFFFF',
}) => {
  const rootGroupRef = useRef<THREE.Group>(null)
  const innerRingRef = useRef<THREE.Group>(null)
  const midRingRef = useRef<THREE.Group>(null)
  const outerRingRef = useRef<THREE.Group>(null)
  const shockwaveRef = useRef<THREE.Mesh>(null)
  const coreLightRef = useRef<THREE.PointLight>(null)

  // Evaluate impact progress from prop (if provided) or global flight scroll
  const activeProgress = typeof impactProgress === 'number'
    ? Math.max(0, Math.min(1, impactProgress))
    : (globalFlightScroll.progress >= 0.94 ? Math.min(1, (globalFlightScroll.progress - 0.94) / 0.06) : 0)

  // Non-linear impact energy curve: sharp attack at ~0.25, elastic ringing, gradual recovery
  const impactPulse = Math.sin(activeProgress * Math.PI)
  const impactShockwave = Math.pow(activeProgress, 0.75)

  // =========================================================================
  // 1. PROCEDURAL GEOMETRIES (MEMOIZED)
  // =========================================================================

  // Central Arrestor Socket (Tungsten core where arrow tip seats)
  const arrestorGeo = useMemo(() => new THREE.CylinderGeometry(0.08, 0.05, 0.16, 24), [])
  const arrestorLipGeo = useMemo(() => new THREE.TorusGeometry(0.085, 0.015, 16, 32), [])

  // Central Energy Lens Disc (Concave event horizon)
  const coreLensGeo = useMemo(() => new THREE.SphereGeometry(0.32, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.45), [])

  // Iris Blade Petal Geometry (Extruded aerodynamic titanium vane)
  const irisBladeGeo = useMemo(() => {
    const shape = new THREE.Shape()
    shape.moveTo(0.01, 0.08)
    shape.lineTo(0.045, 0.24)
    shape.lineTo(0.01, 0.28)
    shape.lineTo(-0.025, 0.22)
    shape.closePath()
    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.008,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.003,
      bevelThickness: 0.003,
    })
  }, [])

  // Ring 1: Inner Concentric Torus
  const ring1Geo = useMemo(() => new THREE.TorusGeometry(0.52, 0.024, 20, 64), [])
  const ring1TickGeo = useMemo(() => new THREE.BoxGeometry(0.016, 0.06, 0.03), [])

  // Ring 2: Intermediate Segmented Arc Geometry (4 floating segments)
  const ring2ArcGeo = useMemo(() => new THREE.TorusGeometry(0.88, 0.032, 20, 48, Math.PI * 0.42), [])
  const ring2AccentGeo = useMemo(() => new THREE.TorusGeometry(0.88, 0.012, 16, 48, Math.PI * 0.38), [])

  // Ring 3: Outer Kinetic Stator Ring
  const ring3Geo = useMemo(() => new THREE.TorusGeometry(1.32, 0.045, 24, 72), [])
  const podGeo = useMemo(() => new THREE.CylinderGeometry(0.06, 0.06, 0.14, 16), [])
  const podCoreGeo = useMemo(() => new THREE.TorusGeometry(0.062, 0.012, 16, 24), [])

  // Shockwave Emitter Torus
  const shockwaveGeo = useMemo(() => new THREE.TorusGeometry(1.0, 0.025, 16, 64), [])

  // =========================================================================
  // 2. MATERIALS (MEMOIZED & DYNAMIC EMISSIVE PULSE)
  // =========================================================================

  // Dynamic emissive intensity driven by impactPulse (idle: 0.4, peak impact: 4.2)
  const dynamicEmissiveIntensity = 0.45 + impactPulse * 3.8

  const materials = useMemo(() => {
    return {
      titaniumDark: new THREE.MeshPhysicalMaterial({
        color: titaniumColor,
        metalness: 0.94,
        roughness: 0.18,
        clearcoat: 0.4,
        clearcoatRoughness: 0.2,
        reflectivity: 0.8,
        envMapIntensity: 1.6,
      }),
      chromePolished: new THREE.MeshPhysicalMaterial({
        color: chromeColor,
        metalness: 0.98,
        roughness: 0.06,
        clearcoat: 1.0,
        reflectivity: 1.0,
        envMapIntensity: 2.2,
      }),
      coreBurgundy: new THREE.MeshPhysicalMaterial({
        color: coreColor,
        emissive: '#4D1222',
        emissiveIntensity: 0.5,
        roughness: 0.15,
        metalness: 0.85,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
      }),
      accentGlow: new THREE.MeshStandardMaterial({
        color: coreColor,
        emissive: coreColor,
        emissiveIntensity: 0.8,
        metalness: 0.9,
        roughness: 0.2,
      }),
      shockwave: new THREE.MeshBasicMaterial({
        color: '#D44265',
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
      }),
    }
  }, [coreColor, titaniumColor, chromeColor])

  // Continuous subtle idle rotations
  useFrame((_, delta) => {
    if (idleRotation) {
      if (innerRingRef.current) {
        innerRingRef.current.rotation.z += delta * 0.18
      }
      if (midRingRef.current) {
        midRingRef.current.rotation.z -= delta * 0.12
      }
      if (outerRingRef.current) {
        outerRingRef.current.rotation.z += delta * 0.06
      }
    }

    // Dynamic shockwave update
    if (shockwaveRef.current) {
      if (activeProgress > 0.01 && activeProgress < 0.99) {
        const swScale = 0.3 + impactShockwave * 2.2
        shockwaveRef.current.scale.set(swScale, swScale, swScale)
        materials.shockwave.opacity = Math.max(0, (1 - activeProgress) * impactPulse * 1.6)
      } else {
        materials.shockwave.opacity = 0
      }
    }

    // Dynamic light pulse update
    if (coreLightRef.current) {
      coreLightRef.current.intensity = 1.2 + impactPulse * 6.5
    }

    // Dynamic emissive update on pulse materials
    materials.coreBurgundy.emissiveIntensity = dynamicEmissiveIntensity
    materials.accentGlow.emissiveIntensity = dynamicEmissiveIntensity * 1.5
  })

  // Impact recoil calculation:
  // - Center core recoils backward along -Z by up to 0.22 units on impact
  // - Outer rings expand radially by up to 6%
  const coreRecoilZ = -impactPulse * 0.22
  const outerScaleMultiplier = 1 + impactPulse * 0.06

  return (
    <group ref={rootGroupRef} position={position} rotation={rotation} scale={scale} dispose={null}>
      {/* =================================================================== */}
      {/* 0. CENTRAL IMPACT RECEPTACLE & APERTURE CORE                        */}
      {/* =================================================================== */}
      <group position={[0, 0, coreRecoilZ]}>
        {/* Core Event Horizon Point Light */}
        <pointLight
          ref={coreLightRef}
          position={[0, 0, 0.15]}
          color="#E8305A"
          intensity={1.2}
          distance={5.0}
        />

        {/* Central Tungsten Arrow Arrestor Socket (Centered at 0, 0, 0) */}
        <mesh
          geometry={arrestorGeo}
          material={materials.titaniumDark}
          rotation={[Math.PI / 2, 0, 0]}
          position={[0, 0, -0.06]}
          castShadow
          receiveShadow
        />
        {/* Arrestor Socket Chrome Lip */}
        <mesh
          geometry={arrestorLipGeo}
          material={materials.chromePolished}
          position={[0, 0, 0.02]}
        />

        {/* Deep Translucent Burgundy Core Dish */}
        <mesh
          geometry={coreLensGeo}
          material={materials.coreBurgundy}
          rotation={[Math.PI, 0, 0]}
          position={[0, 0, -0.02]}
          scale={[1, 1, 0.4]}
        />

        {/* 12-Segment Radial Mechanical Iris Blades */}
        <group>
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * Math.PI * 2) / 12
            // Subtle iris breathing angle on impact
            const bladeOffset = impactPulse * 0.08
            return (
              <group key={i} rotation={[0, 0, angle + bladeOffset]}>
                <mesh
                  geometry={irisBladeGeo}
                  material={materials.titaniumDark}
                  position={[0, 0.06, 0.01]}
                  castShadow
                />
              </group>
            )
          })}
        </group>

        {/* Central Burgundy Core Trim Ring */}
        <mesh position={[0, 0, 0.04]}>
          <torusGeometry args={[0.32, 0.016, 16, 48]} />
          <primitive object={materials.accentGlow} />
        </mesh>
      </group>

      {/* =================================================================== */}
      {/* 1. RING 1: INNER CONCENTRIC MACHINED RING (Clockwise)              */}
      {/* =================================================================== */}
      <group
        ref={innerRingRef}
        position={[0, 0, -impactPulse * 0.12]}
        scale={outerScaleMultiplier}
      >
        <mesh
          geometry={ring1Geo}
          material={materials.titaniumDark}
          castShadow
          receiveShadow
        />

        {/* 8 Radial Tick / Calibrated Notches */}
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i * Math.PI * 2) / 8
          return (
            <mesh
              key={i}
              geometry={ring1TickGeo}
              material={materials.chromePolished}
              position={[
                Math.cos(angle) * 0.52,
                Math.sin(angle) * 0.52,
                0.015,
              ]}
              rotation={[0, 0, angle]}
            />
          )
        })}
      </group>

      {/* =================================================================== */}
      {/* 2. RING 2: INTERMEDIATE SEGMENTED ORBITAL RING (Counter-Clockwise)  */}
      {/* =================================================================== */}
      <group
        ref={midRingRef}
        position={[0, 0, 0.05 + impactPulse * 0.04]}
        scale={outerScaleMultiplier}
      >
        {/* 4 Floating Segmented Arcs */}
        {[0, 0.5, 1.0, 1.5].map((mult, i) => {
          const baseAngle = mult * Math.PI
          return (
            <group key={i} rotation={[0, 0, baseAngle]}>
              {/* Primary Arc Segment */}
              <mesh
                geometry={ring2ArcGeo}
                material={materials.titaniumDark}
                castShadow
              />
              {/* Burgundy Embedded Lightguide Channel */}
              <mesh
                geometry={ring2AccentGeo}
                position={[0, 0, 0.015]}
              >
                <primitive object={materials.accentGlow} />
              </mesh>
              {/* Polished Chrome Joint Nodes */}
              <mesh
                position={[
                  Math.cos(Math.PI * 0.42) * 0.88,
                  Math.sin(Math.PI * 0.42) * 0.88,
                  0,
                ]}
                material={materials.chromePolished}
              >
                <sphereGeometry args={[0.038, 16, 16]} />
              </mesh>
            </group>
          )
        })}
      </group>

      {/* =================================================================== */}
      {/* 3. RING 3: OUTER KINETIC STATOR RING & CONTAINMENT PODS             */}
      {/* =================================================================== */}
      <group
        ref={outerRingRef}
        position={[0, 0, -0.04]}
        scale={outerScaleMultiplier}
      >
        {/* Heavy Outer Titanium Stator Ring */}
        <mesh
          geometry={ring3Geo}
          material={materials.titaniumDark}
          castShadow
          receiveShadow
        />

        {/* 6 Peripheral Magnetic Containment Pods */}
        {Array.from({ length: 6 }).map((_, i) => {
          const angle = (i * Math.PI * 2) / 6
          const posX = Math.cos(angle) * 1.32
          const posY = Math.sin(angle) * 1.32
          return (
            <group
              key={i}
              position={[posX, posY, 0]}
              rotation={[0, 0, angle + Math.PI / 2]}
            >
              <mesh
                geometry={podGeo}
                material={materials.titaniumDark}
                castShadow
              />
              {/* Burgundy Emissive Ring on each Pod */}
              <mesh geometry={podCoreGeo} position={[0, 0, 0.02]}>
                <primitive object={materials.accentGlow} />
              </mesh>
              {/* Polished Chrome Tip */}
              <mesh position={[0, 0.08, 0]} material={materials.chromePolished}>
                <sphereGeometry args={[0.035, 12, 12]} />
              </mesh>
            </group>
          )
        })}
      </group>

      {/* =================================================================== */}
      {/* 4. EXPANDING SHOCKWAVE EMITTER (Active on Impact)                  */}
      {/* =================================================================== */}
      <mesh
        ref={shockwaveRef}
        geometry={shockwaveGeo}
        material={materials.shockwave}
        position={[0, 0, 0.08]}
      />
    </group>
  )
}
