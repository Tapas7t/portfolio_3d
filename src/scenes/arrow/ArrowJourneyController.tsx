import React, { useRef, useMemo } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { MetallicArrow } from './MetallicArrow'
import { FuturisticTarget } from '../target/FuturisticTarget'
import { evaluateFlightPath, TARGET_WORLD_POSITION } from './flightTrajectory'
import { globalFlightScroll } from '../../hooks/usePersistentFlightScroll'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * Aerodynamic Slipstream Particles
 * Emitted dynamically behind the arrow during active flight (0.05 < u < 0.95)
 */
const ArrowSlipstream: React.FC<{ progress: number }> = ({ progress }) => {
  const pointsRef = useRef<THREE.Points>(null)
  const count = 48

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 0] = (Math.random() - 0.5) * 0.18
      arr[i * 3 + 1] = (Math.random() - 0.5) * 0.18
      arr[i * 3 + 2] = -Math.random() * 1.8 - 0.2
    }
    return arr
  }, [count])

  // Fade in slipstream during flight, fade out at hero and contact
  const opacity = useMemo(() => {
    if (progress < 0.08 || progress > 0.94) return 0
    return Math.min(0.65, Math.sin((progress - 0.08) / (0.94 - 0.08) * Math.PI) * 0.65)
  }, [progress])

  useFrame((_, delta) => {
    if (pointsRef.current && opacity > 0.01) {
      pointsRef.current.rotation.z += delta * 2.0
    }
  })

  if (opacity <= 0.01) return null

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#E8305A"
        transparent
        opacity={opacity}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  )
}

/**
 * Atmospheric Micro-Particles across the flight corridor
 */
const AtmosphericDust: React.FC<{ count?: number }> = ({ count = 75 }) => {
  const pointsRef = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 0] = (Math.random() - 0.5) * 8
      arr[i * 3 + 1] = -Math.random() * 9
      arr[i * 3 + 2] = -Math.random() * 15 + 2
    }
    return arr
  }, [count])

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.015
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#721D32"
        transparent
        opacity={0.35}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  )
}

/**
 * ArrowJourneyController (Stage 5 Refinement)
 * 
 * Synchronizes the 3D Metallic Arrow, cinematic pursuit camera, and destination
 * Futuristic Target across section-based GSAP ScrollTrigger milestones.
 */
export const ArrowJourneyController: React.FC = () => {
  const arrowRef = useRef<THREE.Group>(null)
  const prefersReducedMotion = useReducedMotion()

  // Smoothed internal progress for silky, non-stuttering motion
  const smoothedProgress = useRef(0)
  const targetImpactRef = useRef(0)

  // Camera tracking vectors
  const currentCamPos = useRef(new THREE.Vector3(0.35, 0.15, 4.4))
  const currentLookAt = useRef(new THREE.Vector3(0.2, 0.05, 0.2))

  // Mouse tilt tracking in hero
  const mouseTilt = useRef(new THREE.Vector2(0, 0))

  useFrame((state, delta) => {
    const rawTarget = prefersReducedMotion ? 0 : globalFlightScroll.progress

    // Track smoothed mouse for hero depth
    if (!prefersReducedMotion && rawTarget < 0.08) {
      mouseTilt.current.x = THREE.MathUtils.damp(
        mouseTilt.current.x,
        state.pointer.x * 0.25,
        3.0,
        delta
      )
      mouseTilt.current.y = THREE.MathUtils.damp(
        mouseTilt.current.y,
        state.pointer.y * 0.18,
        3.0,
        delta
      )
    }

    // High-responsiveness damping: eliminated lag while keeping continuous $C^1$ smoothness
    smoothedProgress.current = THREE.MathUtils.damp(
      smoothedProgress.current,
      rawTarget,
      8.0,
      delta
    )

    const u = smoothedProgress.current

    // Evaluate 3D Spline Path at current progress
    const evalData = evaluateFlightPath(u)
    targetImpactRef.current = evalData.impactProgress

    // Subtle idle floating in hero (fades out as scroll starts)
    const idleWeight = Math.max(0, 1 - u * 15) // Active only when u < 0.067
    const idleHoverY = Math.sin(state.clock.elapsedTime * 1.5) * 0.025 * idleWeight
    const idleHoverRotX = Math.cos(state.clock.elapsedTime * 1.2) * 0.02 * idleWeight

    // Update Arrow Transform
    if (arrowRef.current) {
      arrowRef.current.position.copy(evalData.arrowPosition)
      arrowRef.current.position.y += idleHoverY

      arrowRef.current.quaternion.copy(evalData.arrowQuaternion)

      // Apply subtle mouse tilt in hero
      if (idleWeight > 0.01) {
        const tiltEuler = new THREE.Euler(
          idleHoverRotX + mouseTilt.current.y * idleWeight,
          mouseTilt.current.x * idleWeight,
          0
        )
        const tiltQuat = new THREE.Quaternion().setFromEuler(tiltEuler)
        arrowRef.current.quaternion.multiply(tiltQuat)
      }
    }

    // Update Cinematic Pursuit Camera
    if (!prefersReducedMotion) {
      currentCamPos.current.lerp(evalData.cameraPosition, 0.14)
      currentLookAt.current.lerp(evalData.cameraLookAt, 0.14)

      state.camera.position.copy(currentCamPos.current)
      state.camera.lookAt(currentLookAt.current)
    } else {
      state.camera.position.set(0.35, 0.15, 4.4)
      state.camera.lookAt(0.2, 0.05, 0.2)
    }
  })

  return (
    <>
      {/* 1. Subtle Atmospheric Particles */}
      <AtmosphericDust count={80} />

      {/* 2. The Persistent 3D Metallic Arrow & Trailing Slipstream */}
      <group ref={arrowRef}>
        <MetallicArrow scale={0.82} />
        {/* Dynamic Specular Point Light moving with arrow */}
        <pointLight color="#E8305A" intensity={1.4} distance={3.5} />
        {/* Aerodynamic slipstream during flight */}
        <ArrowSlipstream progress={smoothedProgress.current} />
      </group>

      {/* 3. The Destination Futuristic Target (Positioned in world space at Contact) */}
      <group
        position={TARGET_WORLD_POSITION.toArray()}
        rotation={[0.28, 0, 0]}
      >
        <FuturisticTarget
          scale={1.2}
          impactProgress={targetImpactRef.current}
          idleRotation={smoothedProgress.current < 0.94}
        />
      </group>
    </>
  )
}
