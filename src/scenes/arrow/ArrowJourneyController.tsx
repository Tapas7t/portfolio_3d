import React, { useRef, useMemo } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { MetallicArrow } from './MetallicArrow'
import { FuturisticTarget } from '../target/FuturisticTarget'
import { evaluateFlightPath, TARGET_WORLD_POSITION } from './flightTrajectory'
import { globalFlightScroll } from '../../hooks/usePersistentFlightScroll'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface AtmosphericDustProps {
  count?: number
}

/**
 * Lightweight atmospheric micro-particles along the flight corridor
 */
const AtmosphericDust: React.FC<AtmosphericDustProps> = ({ count = 80 }) => {
  const pointsRef = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 0] = (Math.random() - 0.5) * 6
      arr[i * 3 + 1] = -Math.random() * 8
      arr[i * 3 + 2] = -Math.random() * 14 + 2
    }
    return arr
  }, [count])

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.02
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color="#8B1E38"
        transparent
        opacity={0.45}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  )
}

/**
 * ArrowJourneyController
 * 
 * Central persistent controller synchronizing the 3D Metallic Arrow,
 * cinematic pursuit camera, and destination Futuristic Target across page scroll.
 */
export const ArrowJourneyController: React.FC = () => {
  const arrowRef = useRef<THREE.Group>(null)
  const prefersReducedMotion = useReducedMotion()

  // Internal smoothed progress value
  const smoothedProgress = useRef(0)
  const targetImpactRef = useRef(0)

  // Scratch vectors for camera smoothing
  const currentCamPos = useRef(new THREE.Vector3(0.35, 0.15, 4.4))
  const currentLookAt = useRef(new THREE.Vector3(0.2, 0.05, 0.2))

  useFrame((state, delta) => {
    // 1. Determine Target Scroll Progress
    const rawTarget = prefersReducedMotion ? 0 : globalFlightScroll.progress

    // 2. High-Fidelity Damping: fast enough to eliminate visible lag, smooth enough to avoid micro-stutter
    smoothedProgress.current = THREE.MathUtils.damp(
      smoothedProgress.current,
      rawTarget,
      7.5,
      delta
    )

    const u = smoothedProgress.current

    // 3. Evaluate 3D Flight Spline at Current Progress
    const evalData = evaluateFlightPath(u)
    targetImpactRef.current = evalData.impactProgress

    // 4. Update Arrow Transform
    if (arrowRef.current) {
      arrowRef.current.position.copy(evalData.arrowPosition)
      arrowRef.current.quaternion.copy(evalData.arrowQuaternion)
    }

    // 5. Update Cinematic Pursuit Camera
    if (!prefersReducedMotion) {
      currentCamPos.current.lerp(evalData.cameraPosition, 0.12)
      currentLookAt.current.lerp(evalData.cameraLookAt, 0.12)

      state.camera.position.copy(currentCamPos.current)
      state.camera.lookAt(currentLookAt.current)
    } else {
      // Static elegant hero framing if user prefers reduced motion
      state.camera.position.set(0.35, 0.15, 4.4)
      state.camera.lookAt(0.2, 0.05, 0.2)
    }
  })

  return (
    <>
      {/* 1. Subtle Atmospheric Flight Particles */}
      <AtmosphericDust count={70} />

      {/* 2. The Persistent 3D Metallic Arrow */}
      <group ref={arrowRef}>
        <MetallicArrow scale={0.82} />
      </group>

      {/* 3. The Destination Futuristic Target (Positioned in world space at Contact) */}
      <group
        position={TARGET_WORLD_POSITION.toArray()}
        rotation={[0.28, 0, 0]}
      >
        <FuturisticTarget
          scale={1.2}
          impactProgress={targetImpactRef.current}
        />
      </group>
    </>
  )
}
