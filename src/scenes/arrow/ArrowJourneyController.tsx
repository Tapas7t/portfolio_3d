import React, { useRef, useMemo } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import { MetallicArrow } from './MetallicArrow'
import { FuturisticTarget } from '../target/FuturisticTarget'
import { evaluateFlightPath, TARGET_WORLD_POSITION, type ViewportTier } from './flightTrajectory'
import { globalFlightScroll } from '../../hooks/usePersistentFlightScroll'
import { useReducedMotion } from '../../hooks/useReducedMotion'

/**
 * Aerodynamic Slipstream Particles
 * Emitted dynamically behind the arrow during active flight (0.08 < u < 0.94)
 */
const ArrowSlipstream: React.FC<{ tier: ViewportTier }> = ({ tier }) => {
  const pointsRef = useRef<THREE.Points>(null)
  const count = tier === 'mobile' ? 18 : tier === 'tablet' ? 32 : 48

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const pseudoX = (((i * 9301 + 49297) % 233280) / 233280 - 0.5) * 0.16
      const pseudoY = (((i * 49297 + 9301) % 233280) / 233280 - 0.5) * 0.16
      const pseudoZ = -((i * 12345 + 67891) % 233280) / 233280 * 1.6 - 0.2
      arr[i * 3 + 0] = pseudoX
      arr[i * 3 + 1] = pseudoY
      arr[i * 3 + 2] = pseudoZ
    }
    return arr
  }, [count])

  useFrame((_, delta) => {
    const progress = globalFlightScroll.progress
    if (pointsRef.current) {
      if (progress > 0.08 && progress < 0.94) {
        pointsRef.current.visible = true
        pointsRef.current.rotation.z += delta * 1.8
        const op = Math.min(0.60, Math.sin(((progress - 0.08) / (0.94 - 0.08)) * Math.PI) * 0.60)
        ;(pointsRef.current.material as THREE.PointsMaterial).opacity = op
      } else {
        pointsRef.current.visible = false
      }
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={tier === 'mobile' ? 0.025 : 0.035}
        color="#C88A58"
        transparent
        opacity={0}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  )
}

/**
 * Atmospheric Micro-Particles across the flight corridor
 */
const AtmosphericDust: React.FC<{ tier: ViewportTier }> = ({ tier }) => {
  const pointsRef = useRef<THREE.Points>(null)
  const count = tier === 'mobile' ? 24 : tier === 'tablet' ? 45 : 75

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const pseudoX = (((i * 49297 + 9301) % 233280) / 233280 - 0.5) * 7
      const pseudoY = -((i * 9301 + 49297) % 233280) / 233280 * 9
      const pseudoZ = -((i * 12345 + 67891) % 233280) / 233280 * 15 + 2
      arr[i * 3 + 0] = pseudoX
      arr[i * 3 + 1] = pseudoY
      arr[i * 3 + 2] = pseudoZ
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
        size={0.035}
        color="#5A232C"
        transparent
        opacity={tier === 'mobile' ? 0.22 : 0.30}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  )
}

/**
 * ArrowJourneyController (Stage 6: Responsive & Motion-Adapted)
 * 
 * Synchronizes the 3D Metallic Arrow, cinematic pursuit camera, and destination
 * Futuristic Target across section-based GSAP ScrollTrigger milestones, dynamically
 * adapting framing and effects for Desktop, Tablet, and Mobile viewports.
 */
export const ArrowJourneyController: React.FC = () => {
  const arrowRef = useRef<THREE.Group>(null)
  const targetGroupRef = useRef<THREE.Group>(null)
  const specularLightRef = useRef<THREE.PointLight>(null)
  const prefersReducedMotion = useReducedMotion()
  const { size } = useThree()

  // Detect Viewport Tier from real canvas pixel width
  const tier: ViewportTier = useMemo(() => {
    if (size.width < 768) return 'mobile'
    if (size.width < 1024) return 'tablet'
    return 'desktop'
  }, [size.width])

  // Responsive scale factors
  const arrowScale = tier === 'mobile' ? 0.44 : tier === 'tablet' ? 0.54 : 0.62
  const targetScale = tier === 'mobile' ? 0.90 : tier === 'tablet' ? 1.05 : 1.20

  // Smoothed internal progress for silky, non-stuttering motion
  const smoothedProgress = useRef(0)
  const smoothedIntroScroll = useRef(0)
  const introEntranceTime = useRef(0)
  const targetImpactRef = useRef(0)

  // Camera tracking vectors
  const currentCamPos = useRef(new THREE.Vector3(0.0, 0.08, 4.3))
  const currentLookAt = useRef(new THREE.Vector3(0.12, 0.05, 0.0))

  // Mouse tilt tracking in hero
  const mouseTilt = useRef(new THREE.Vector2(0, 0))

  useFrame((state, delta) => {
    const rawTarget = prefersReducedMotion ? 0 : globalFlightScroll.progress
    const rawIntroTarget = prefersReducedMotion ? 1.0 : globalFlightScroll.introProgress

    // Track smoothed mouse for hero depth on non-touch devices
    if (!prefersReducedMotion && tier === 'desktop' && rawTarget < 0.08) {
      mouseTilt.current.x = THREE.MathUtils.damp(
        mouseTilt.current.x,
        state.pointer.x * 0.22,
        3.0,
        delta
      )
      mouseTilt.current.y = THREE.MathUtils.damp(
        mouseTilt.current.y,
        state.pointer.y * 0.16,
        3.0,
        delta
      )
    }

    // High-responsiveness damping for scroll signals
    smoothedProgress.current = THREE.MathUtils.damp(
      smoothedProgress.current,
      rawTarget,
      8.0,
      delta
    )
    smoothedIntroScroll.current = THREE.MathUtils.damp(
      smoothedIntroScroll.current,
      rawIntroTarget,
      7.0,
      delta
    )

    const u = smoothedProgress.current
    const introS = smoothedIntroScroll.current

    // Evaluate 3D Spline Path at current progress using active viewport tier
    const evalData = evaluateFlightPath(u, tier)
    targetImpactRef.current = evalData.impactProgress

    // ------------------------------------------------------------------------
    // PRE-FLIGHT MOTION LAYER (SCENE 00: ARRIVAL, HOLD, SCROLL LAUNCH & HANDOFF)
    // ------------------------------------------------------------------------

    // Phase 1: Initial Arrival Entrance (Glide smoothly into frame along flight vector over first 1.8s)
    if (!prefersReducedMotion) {
      introEntranceTime.current += delta
    }
    const arrivalT = prefersReducedMotion ? 1.0 : Math.min(1.0, introEntranceTime.current / 1.8)
    const arrivalEase = 1 - Math.pow(1 - arrivalT, 3)

    // Arrives smoothly along the flight tangent from the rear-upward aerodynamic corridor
    const arrivalGlideOffset = evalData.arrowTangent.clone().multiplyScalar(-0.50 * (1 - arrivalEase))

    // Phase 2: Cinematic Hold & Anticipation Breathing
    // Active during Scene 00 (introS < 0.8), blends out as user scrolls toward Hero
    const introIdleWeight = prefersReducedMotion
      ? 0
      : Math.max(0, 1 - introS * 1.25) * arrivalEase
    const idleHoverY = Math.sin(state.clock.elapsedTime * 1.1) * 0.020 * introIdleWeight
    const idleHoverRotX = Math.cos(state.clock.elapsedTime * 0.85) * 0.010 * introIdleWeight
    const idleHoverRotZ = Math.sin(state.clock.elapsedTime * 0.70) * 0.008 * introIdleWeight

    // Subtle metallic highlight shift on specular point light
    if (specularLightRef.current && !prefersReducedMotion) {
      specularLightRef.current.intensity = 0.85 + Math.sin(state.clock.elapsedTime * 1.2) * 0.25 * introIdleWeight
      specularLightRef.current.position.x = Math.cos(state.clock.elapsedTime * 0.6) * 0.35 * introIdleWeight
      specularLightRef.current.position.y = 0.15 + Math.sin(state.clock.elapsedTime * 0.8) * 0.15 * introIdleWeight
    }

    // Phase 3 & 4: Tangent-Aligned Launch & Seamless Spline Handoff
    // In Scene 00, arrow is drawn back along -Tangent (like a drawn bowstring).
    // As user scrolls, it accelerates strictly FORWARD along its tangent into Hero stance (P0, Q0).
    // Lateral camera panning is eliminated to guarantee zero sideways slide or crab-walking on screen.
    const d_draw = tier === 'mobile' ? 0.18 : tier === 'tablet' ? 0.22 : 0.28
    const launchT = prefersReducedMotion
      ? introS
      : THREE.MathUtils.smoothstep(introS, 0.0, 1.0)

    // Linear draw-back offset along tangent vanishes completely when launchT = 1.0 (at Hero)
    const launchPosOffset = evalData.arrowTangent.clone().multiplyScalar(-d_draw * (1 - launchT))

    // Subtle aerodynamic anticipation pitch along heading
    const launchPitch = !prefersReducedMotion
      ? Math.sin(launchT * Math.PI) * 0.04
      : 0

    // Poised Intro orientation: subtle aerodynamic attitude in Scene 00
    // Blends to strictly 0 at Hero so arrow matches spline orientation exactly
    const introEuler = new THREE.Euler(
      -0.03 * (1 - launchT) + launchPitch + idleHoverRotX,
      -0.04 * (1 - launchT),
      idleHoverRotZ
    )
    const introQuatOffset = new THREE.Quaternion().setFromEuler(introEuler)

    // Update Arrow Transform (Single Authority)
    if (arrowRef.current) {
      // 1. Position = evalData.arrowPosition + launchPosOffset + arrivalGlideOffset + idle hover
      arrowRef.current.position.copy(evalData.arrowPosition)
      arrowRef.current.position.add(launchPosOffset)
      arrowRef.current.position.add(arrivalGlideOffset)
      arrowRef.current.position.y += idleHoverY

      // 2. Quaternion = evalData.arrowQuaternion * pre-flight rotation
      arrowRef.current.quaternion.copy(evalData.arrowQuaternion)
      arrowRef.current.quaternion.multiply(introQuatOffset)

      // 3. Subtle desktop mouse tilt in Scene 00 and Hero
      if (tier === 'desktop' && !prefersReducedMotion && (introIdleWeight > 0.01 || u < 0.08)) {
        const mouseTiltWeight = Math.max(introIdleWeight, Math.max(0, 1 - u * 15))
        const tiltEuler = new THREE.Euler(
          mouseTilt.current.y * 0.12 * mouseTiltWeight,
          mouseTilt.current.x * 0.18 * mouseTiltWeight,
          0
        )
        const tiltQuat = new THREE.Quaternion().setFromEuler(tiltEuler)
        arrowRef.current.quaternion.multiply(tiltQuat)
      }
    }

    // Destination target visibility & approach reveal:
    // Completely hidden in Hero & About (u < 0.30) to keep hero clean & uncluttered
    // Smoothly awakens / reveals from atmospheric space as arrow approaches (0.30 < u < 0.75)
    // Fully revealed in Projects and Contact (u >= 0.75) for climactic impact
    if (targetGroupRef.current) {
      if (u < 0.30) {
        targetGroupRef.current.visible = false
      } else {
        targetGroupRef.current.visible = true
        const reveal = THREE.MathUtils.smoothstep(u, 0.30, 0.75)
        targetGroupRef.current.scale.setScalar(targetScale * reveal)
      }
    }

    // Update Cinematic Pursuit Camera
    // In Scene 00, camera maintains stable horizontal alignment (ZERO lateral X offset)
    // with subtle depth breathing along Z, completely eliminating sideways slide artifacts.
    if (!prefersReducedMotion) {
      const depthOffset = (tier === 'mobile' ? 0.10 : tier === 'tablet' ? 0.12 : 0.15) * (1 - launchT)
      const targetCamPos = evalData.cameraPosition.clone()
      targetCamPos.z += depthOffset

      const targetCamLookAt = evalData.cameraLookAt

      currentCamPos.current.lerp(targetCamPos, 0.14)
      currentLookAt.current.lerp(targetCamLookAt, 0.14)

      state.camera.position.copy(currentCamPos.current)
      state.camera.lookAt(currentLookAt.current)
    } else {
      // Accessible static framing if user prefers reduced motion
      const staticZ = tier === 'mobile' ? 5.6 : tier === 'tablet' ? 4.9 : 4.3
      const staticY = tier === 'mobile' ? 0.25 : 0.08
      const staticLookX = tier === 'mobile' ? 0.0 : tier === 'tablet' ? 0.08 : 0.12
      state.camera.position.set(0.0, staticY, staticZ)
      state.camera.lookAt(staticLookX, 0.05, 0.0)
    }
  })

  return (
    <>
      {/* 1. Subtle Atmospheric Particles (Disabled under reduced-motion) */}
      {!prefersReducedMotion && <AtmosphericDust tier={tier} />}

      {/* 2. The Persistent 3D Metallic Arrow & Trailing Slipstream */}
      <group ref={arrowRef}>
        <MetallicArrow scale={arrowScale} />
        {/* Dynamic Specular Point Light moving with arrow and shifting during Scene 00 */}
        <pointLight ref={specularLightRef} color="#C88A58" intensity={0.9} distance={3.2} />
        {/* Aerodynamic slipstream during active flight */}
        {!prefersReducedMotion && (
          <ArrowSlipstream tier={tier} />
        )}
      </group>

      {/* 3. The Destination Futuristic Target (Positioned in world space at Contact) */}
      <group
        ref={targetGroupRef}
        position={TARGET_WORLD_POSITION.toArray()}
        rotation={[0.28, 0, 0]}
      >
        <FuturisticTarget
          scale={targetScale}
          idleRotation={!prefersReducedMotion}
        />
      </group>
    </>
  )
}
