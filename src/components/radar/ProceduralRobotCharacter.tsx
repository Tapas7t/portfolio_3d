import React, { useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export interface EyeNDC {
  ndcX: number
  ndcY: number
}

interface ProceduralRobotCharacterProps {
  scale?: number
  activeCategory?: string | null
  targetNormalized?: { dx: number; dy: number } | null
  cursorNormalized?: { dx: number; dy: number } | null
  isCursorActive?: boolean
  onEyeProjected?: (ndc: EyeNDC) => void
}

/**
 * ProceduralRobotCharacter (Stage 7.3.4 Cute Cybernetic Companion Creature)
 * 
 * Inspired by the warm charm, organic curves, and memorable personality of the Dart website mascot:
 * - Cute "chibi" / companion creature proportions: prominent large rounded head with soft chubby contours
 * - Compact, friendly rounded torso with soft organic silhouette (no rigid kiosk cylinders or generic boxes)
 * - Tiny articulated arms/paddles and compact rounded feet that dangle with natural counter-phase motion
 * - Sculpted face with signature glowing red cyclopean eye (preserved for laser targeting) and a charming
 *   asymmetric companion micro-optic dot that adds warmth and life
 * - Expressive organic animation: gentle breathing, curious head tilts (Z-axis roll), inquisitive tracking,
 *   subtle anticipation coil before laser discharge, and snappy impact recoil
 * - Premium materials: obsidian lacquer shell (#130F13), rich burgundy inserts (#4A1520), warm bronze articulation (#5A3825),
 *   and precision amber calibration indicators (#DDA066)
 */
export const ProceduralRobotCharacter: React.FC<ProceduralRobotCharacterProps> = ({
  scale = 1.0,
  activeCategory = null,
  targetNormalized = null,
  cursorNormalized = null,
  isCursorActive = false,
  onEyeProjected,
}) => {
  const prefersReducedMotion = useReducedMotion()

  const rootGroupRef = useRef<THREE.Group>(null)
  const hoverGroupRef = useRef<THREE.Group>(null)
  const creatureBodyRef = useRef<THREE.Group>(null)
  const headGroupRef = useRef<THREE.Group>(null)

  const leftArmRef = useRef<THREE.Group>(null)
  const rightArmRef = useRef<THREE.Group>(null)
  const leftLegRef = useRef<THREE.Group>(null)
  const rightLegRef = useRef<THREE.Group>(null)
  const tailRef = useRef<THREE.Group>(null)

  const eyeLightRef = useRef<THREE.PointLight>(null)
  const visorLightRef = useRef<THREE.PointLight>(null)
  const bodySpillLightRef = useRef<THREE.PointLight>(null)
  const eyeLensRef = useRef<THREE.Mesh>(null)
  const eyeAnchorRef = useRef<THREE.Group>(null)
  const heartCoreRef = useRef<THREE.Mesh>(null)

  // Kinematic chain & tracking angles
  const bodyYaw = useRef(0)
  const bodyPitch = useRef(0)
  const headYaw = useRef(0)
  const headPitch = useRef(0)
  const headRoll = useRef(0) // Curious head tilt
  const feetSway = useRef(0)

  const chargeProgress = useRef(0)
  const worldPosScratch = useRef(new THREE.Vector3())

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const isActive = activeCategory !== null

    // 1. Organic Creature Floating & Subtle Weight Shifts
    if (hoverGroupRef.current) {
      if (!prefersReducedMotion) {
        const bobY = Math.sin(t * 1.5) * 0.024 + Math.cos(t * 0.75) * 0.012
        const swayX = Math.sin(t * 0.9) * 0.014
        const tiltZ = Math.sin(t * 0.8) * 0.012

        hoverGroupRef.current.position.y = bobY
        hoverGroupRef.current.position.x = swayX
        hoverGroupRef.current.rotation.z = tiltZ
      } else {
        hoverGroupRef.current.position.set(0, 0, 0)
        hoverGroupRef.current.rotation.set(0, 0, 0)
      }
    }

    // 2. Organic Breathing Expansion
    if (creatureBodyRef.current && !prefersReducedMotion) {
      const breathe = Math.sin(t * 1.8) * 0.028
      creatureBodyRef.current.scale.set(
        1 + breathe * 0.65,
        1 + breathe,
        1 + breathe * 0.75
      )
    }

    // 3. Compact Feet Dangling & Counter-Phase Motion
    if (leftLegRef.current && rightLegRef.current && !prefersReducedMotion) {
      const legBob = Math.sin(t * 1.5 - 0.4) * 0.06
      leftLegRef.current.rotation.x = 0.15 + legBob
      rightLegRef.current.rotation.x = 0.15 - legBob * 0.8
      feetSway.current = Math.sin(t * 1.2) * 0.04
      leftLegRef.current.rotation.z = -0.06 + feetSway.current
      rightLegRef.current.rotation.z = 0.06 + feetSway.current
    }

    // 4. Tail Organic Curious Wag
    if (tailRef.current && !prefersReducedMotion) {
      tailRef.current.rotation.y = Math.sin(t * 2.2) * 0.14
      tailRef.current.rotation.x = 0.25 + Math.cos(t * 1.5) * 0.08
    }

    // 5. Coordinated Creature Kinematics & Curious Head Tilts
    let targetYaw = 0
    let targetPitch = 0

    if (!prefersReducedMotion) {
      if (isActive && targetNormalized) {
        targetYaw = targetNormalized.dx * 0.32
        targetPitch = targetNormalized.dy * 0.16
      } else if (isCursorActive && cursorNormalized) {
        targetYaw = cursorNormalized.dx * 0.24
        targetPitch = cursorNormalized.dy * 0.12
      } else {
        // Natural ambient curiosity saccades
        const scanPhase = t * 0.45
        targetYaw = Math.sin(scanPhase) * 0.08 + Math.sin(scanPhase * 2.3) * 0.04
        targetPitch = Math.cos(scanPhase * 0.8) * 0.04
      }
    }

    // Laser anticipation coil back & impact recoil
    const targetCharge = isActive ? 1.0 : 0.0
    chargeProgress.current = THREE.MathUtils.damp(
      chargeProgress.current,
      targetCharge,
      isActive ? 8.0 : 5.0,
      delta
    )
    const c = chargeProgress.current

    const anticipationZ = -c * 0.04
    const anticipationPitch = -c * 0.06

    // Smooth body motion (delayed, following head)
    bodyYaw.current = THREE.MathUtils.damp(bodyYaw.current, targetYaw * 0.45, 4.5, delta)
    bodyPitch.current = THREE.MathUtils.damp(bodyPitch.current, (targetPitch + anticipationPitch) * 0.4, 4.5, delta)

    if (creatureBodyRef.current) {
      creatureBodyRef.current.rotation.y = bodyYaw.current
      creatureBodyRef.current.rotation.x = bodyPitch.current
      creatureBodyRef.current.position.z = anticipationZ
    }

    // Head kinematics with inquisitive Z-axis roll (character personality tilt)
    if (headGroupRef.current) {
      const idleNoiseX = prefersReducedMotion ? 0 : Math.sin(t * 0.7) * 0.015
      const idleNoiseY = prefersReducedMotion ? 0 : Math.cos(t * 0.85) * 0.018

      // Curious head tilt: cocks head in direction of horizontal interest
      const targetHeadRoll = -targetYaw * 0.32

      headYaw.current = THREE.MathUtils.damp(headYaw.current, targetYaw + idleNoiseY, isActive ? 9.0 : 6.5, delta)
      headPitch.current = THREE.MathUtils.damp(headPitch.current, targetPitch + anticipationPitch + idleNoiseX, isActive ? 9.0 : 6.5, delta)
      headRoll.current = THREE.MathUtils.damp(headRoll.current, targetHeadRoll, isActive ? 8.0 : 5.5, delta)

      headGroupRef.current.rotation.y = headYaw.current
      headGroupRef.current.rotation.x = headPitch.current
      headGroupRef.current.rotation.z = headRoll.current
    }

    // Tiny arm reactions to curiosity
    if (leftArmRef.current && rightArmRef.current && !prefersReducedMotion) {
      leftArmRef.current.rotation.x = 0.12 + headPitch.current * 0.3
      rightArmRef.current.rotation.x = 0.12 + headPitch.current * 0.3
      leftArmRef.current.rotation.y = 0.08 + headYaw.current * 0.25
      rightArmRef.current.rotation.y = -0.08 + headYaw.current * 0.25
    }

    // 6. Laser Energy Glow & Emissive Pulses
    const idlePulse = prefersReducedMotion ? 0 : Math.sin(t * 2.5) * 0.25
    const activeEmissive = 2.0 + idlePulse * (1 - c) + c * 3.8
    const activeLightIntensity = 1.5 + c * 3.8

    if (eyeLensRef.current) {
      const mat = eyeLensRef.current.material as THREE.MeshStandardMaterial
      if (mat.emissiveIntensity !== undefined) {
        mat.emissiveIntensity = activeEmissive
      }
    }

    if (eyeLightRef.current) {
      eyeLightRef.current.intensity = activeLightIntensity
    }
    if (visorLightRef.current) {
      visorLightRef.current.intensity = c * 2.6
    }
    if (bodySpillLightRef.current) {
      bodySpillLightRef.current.intensity = c * 2.8
    }

    if (heartCoreRef.current) {
      const mat = heartCoreRef.current.material as THREE.MeshStandardMaterial
      if (mat && mat.emissiveIntensity !== undefined) {
        mat.emissiveIntensity = 0.4 + c * 0.8 + Math.sin(t * 3.0) * 0.2
      }
    }

    // 7. World-space tracking projection for SVG laser origin
    if (eyeAnchorRef.current && onEyeProjected) {
      eyeAnchorRef.current.getWorldPosition(worldPosScratch.current)
      worldPosScratch.current.project(state.camera)
      onEyeProjected({
        ndcX: worldPosScratch.current.x,
        ndcY: worldPosScratch.current.y,
      })
    }
  })

  return (
    <group ref={rootGroupRef} scale={scale} position={[0, -0.02, 0]}>
      {/* Dynamic Hover Root */}
      <group ref={hoverGroupRef}>

        {/* =============================================================== */}
        {/* 1. COMPACT, ROUNDED CUTE CREATURE TORSO                         */}
        {/* =============================================================== */}
        <group ref={creatureBodyRef} position={[0, -0.16, 0]}>
          {/* Laser Spill Light onto Creature Chest */}
          <pointLight
            ref={bodySpillLightRef}
            color="#FF1A2A"
            intensity={0}
            distance={2.4}
            decay={2}
            position={[0, 0.16, 0.35]}
          />

          {/* Smooth, Chubby Pebble Torso Body Shell */}
          <mesh castShadow receiveShadow position={[0, 0.04, -0.01]} scale={[1.06, 0.94, 0.96]}>
            <sphereGeometry args={[0.24, 32, 24]} />
            <meshPhysicalMaterial
              color="#2A1B24"
              metalness={0.88}
              roughness={0.12}
              clearcoat={1.0}
              clearcoatRoughness={0.03}
              reflectivity={1.0}
              envMapIntensity={2.8}
            />
          </mesh>

          {/* Soft Rounded Burgundy Belly / Chest Shield */}
          <group position={[0, 0.04, 0.12]} rotation={[0.08, 0, 0]}>
            <mesh scale={[1.0, 0.88, 0.5]}>
              <sphereGeometry args={[0.18, 24, 20]} />
              <meshPhysicalMaterial
                color="#4A1520"
                metalness={0.88}
                roughness={0.15}
                clearcoat={0.95}
                clearcoatRoughness={0.06}
              />
            </mesh>

            {/* Inset Glowing Energy Heart Core */}
            <mesh ref={heartCoreRef} position={[0, -0.01, 0.08]}>
              <sphereGeometry args={[0.038, 16, 16]} />
              <meshStandardMaterial
                color="#FF2638"
                emissive="#FF2638"
                emissiveIntensity={0.5}
                roughness={0.15}
                metalness={0.4}
              />
            </mesh>

            {/* Micro Amber Energy Tick */}
            <mesh position={[0, -0.05, 0.082]}>
              <boxGeometry args={[0.024, 0.006, 0.006]} />
              <meshStandardMaterial
                color="#DDA066"
                emissive="#DDA066"
                emissiveIntensity={0.8}
                metalness={0.95}
                roughness={0.12}
              />
            </mesh>
          </group>

          {/* Dorsal Back Verterbrae Ridges (Soft rounded buttons) */}
          {[-0.04, 0.04, 0.12].map((yOffset, i) => (
            <mesh key={i} position={[0, yOffset, -0.22]}>
              <sphereGeometry args={[0.032 - i * 0.004, 16, 16]} />
              <meshPhysicalMaterial
                color="#4A1520"
                metalness={0.88}
                roughness={0.16}
                clearcoat={0.95}
              />
            </mesh>
          ))}

          {/* --- A. TINY ARTICULATED ARMS / PADDLE PAWS --- */}
          {/* Left Cute Arm */}
          <group ref={leftArmRef} position={[-0.22, 0.03, 0.04]} rotation={[0.12, 0.1, 0.14]}>
            {/* Bronze Shoulder Ball */}
            <mesh>
              <sphereGeometry args={[0.042, 16, 16]} />
              <meshStandardMaterial color="#5A3825" metalness={0.92} roughness={0.2} />
            </mesh>
            {/* Short Rounded Forearm */}
            <mesh position={[-0.02, -0.06, 0.02]} rotation={[0.15, 0, -0.1]}>
              <capsuleGeometry args={[0.028, 0.07, 12, 16]} />
              <meshPhysicalMaterial color="#32202C" metalness={0.88} roughness={0.14} clearcoat={1.0} />
            </mesh>
            {/* Soft Mitt / Paw Tip */}
            <mesh position={[-0.015, -0.11, 0.04]}>
              <sphereGeometry args={[0.026, 16, 16]} />
              <meshPhysicalMaterial color="#4A1520" metalness={0.88} roughness={0.16} clearcoat={0.95} />
            </mesh>
          </group>

          {/* Right Cute Arm */}
          <group ref={rightArmRef} position={[0.22, 0.03, 0.04]} rotation={[0.12, -0.1, -0.14]}>
            {/* Bronze Shoulder Ball */}
            <mesh>
              <sphereGeometry args={[0.042, 16, 16]} />
              <meshStandardMaterial color="#5A3825" metalness={0.92} roughness={0.2} />
            </mesh>
            {/* Short Rounded Forearm */}
            <mesh position={[0.02, -0.06, 0.02]} rotation={[0.15, 0, 0.1]}>
              <capsuleGeometry args={[0.028, 0.07, 12, 16]} />
              <meshPhysicalMaterial color="#32202C" metalness={0.88} roughness={0.14} clearcoat={1.0} />
            </mesh>
            {/* Soft Mitt / Paw Tip */}
            <mesh position={[0.015, -0.11, 0.04]}>
              <sphereGeometry args={[0.026, 16, 16]} />
              <meshPhysicalMaterial color="#4A1520" metalness={0.88} roughness={0.16} clearcoat={0.95} />
            </mesh>
          </group>

          {/* --- B. COMPACT ROUNDED CREATURE FEET / LEGS --- */}
          {/* Left Cute Leg */}
          <group ref={leftLegRef} position={[-0.11, -0.18, 0.01]}>
            <mesh position={[0, -0.03, 0]}>
              <cylinderGeometry args={[0.034, 0.040, 0.06, 16]} />
              <meshStandardMaterial color="#2B2428" metalness={0.92} roughness={0.2} />
            </mesh>
            {/* Rounded Paw Boot */}
            <mesh position={[0, -0.06, 0.03]} rotation={[0.12, 0, 0]} scale={[1.0, 0.75, 1.3]}>
              <sphereGeometry args={[0.048, 16, 16]} />
              <meshPhysicalMaterial color="#141014" metalness={0.88} roughness={0.14} clearcoat={1.0} />
            </mesh>
            {/* Bronze Heel Pivot */}
            <mesh position={[0, -0.05, -0.02]}>
              <sphereGeometry args={[0.022, 12, 12]} />
              <meshStandardMaterial color="#5A3825" metalness={0.95} roughness={0.16} />
            </mesh>
          </group>

          {/* Right Cute Leg */}
          <group ref={rightLegRef} position={[0.11, -0.18, 0.01]}>
            <mesh position={[0, -0.03, 0]}>
              <cylinderGeometry args={[0.034, 0.040, 0.06, 16]} />
              <meshStandardMaterial color="#2B2428" metalness={0.92} roughness={0.2} />
            </mesh>
            {/* Rounded Paw Boot */}
            <mesh position={[0, -0.06, 0.03]} rotation={[0.12, 0, 0]} scale={[1.0, 0.75, 1.3]}>
              <sphereGeometry args={[0.048, 16, 16]} />
              <meshPhysicalMaterial color="#141014" metalness={0.88} roughness={0.14} clearcoat={1.0} />
            </mesh>
            {/* Bronze Heel Pivot */}
            <mesh position={[0, -0.05, -0.02]}>
              <sphereGeometry args={[0.022, 12, 12]} />
              <meshStandardMaterial color="#5A3825" metalness={0.95} roughness={0.16} />
            </mesh>
          </group>

          {/* --- C. SHORT CURVED CYBERNETIC TAIL --- */}
          <group ref={tailRef} position={[0, -0.12, -0.18]} rotation={[0.25, 0, 0]}>
            <mesh position={[0, 0.02, 0]}>
              <sphereGeometry args={[0.040, 16, 16]} />
              <meshStandardMaterial color="#5A3825" metalness={0.92} roughness={0.18} />
            </mesh>
            <mesh position={[0, 0.06, -0.06]} rotation={[-0.45, 0, 0]}>
              <capsuleGeometry args={[0.028, 0.08, 12, 16]} />
              <meshPhysicalMaterial color="#161216" metalness={0.88} roughness={0.14} clearcoat={1.0} />
            </mesh>
            {/* Tip Bulb in Burgundy with Amber Micro Dot */}
            <mesh position={[0, 0.12, -0.10]}>
              <sphereGeometry args={[0.024, 16, 16]} />
              <meshPhysicalMaterial color="#4A1520" metalness={0.88} roughness={0.16} clearcoat={0.95} />
            </mesh>
            <mesh position={[0, 0.13, -0.12]}>
              <sphereGeometry args={[0.010, 12, 12]} />
              <meshStandardMaterial color="#DDA066" emissive="#DDA066" emissiveIntensity={0.8} />
            </mesh>
          </group>
        </group>

        {/* Short, Cute Mechanical Neck Joint */}
        <group position={[0, 0.10, 0.01]}>
          <mesh>
            <sphereGeometry args={[0.095, 20, 20]} />
            <meshStandardMaterial color="#5A3825" metalness={0.92} roughness={0.2} />
          </mesh>
          <mesh position={[0, -0.02, 0]}>
            <cylinderGeometry args={[0.075, 0.085, 0.05, 20]} />
            <meshStandardMaterial color="#1E191D" metalness={0.9} roughness={0.2} />
          </mesh>
        </group>

        {/* =============================================================== */}
        {/* 2. PROMINENT LARGE ROUNDED HEAD (CHUTE & EXPRESSIVE SILHOUETTE)  */}
        {/* =============================================================== */}
        <group ref={headGroupRef} position={[0, 0.28, 0.02]}>
          {/* Visor & Crown Laser Reflection Light */}
          <pointLight
            ref={visorLightRef}
            color="#FF2638"
            intensity={0}
            distance={2.4}
            decay={2}
            position={[0, 0.22, 0.36]}
          />

          {/* --- A. LARGE ROUNDED CRANIUM WITH CHUBBY CHEEKS --- */}
          <mesh castShadow receiveShadow scale={[1.12, 0.98, 1.04]}>
            <sphereGeometry args={[0.33, 32, 28]} />
            <meshPhysicalMaterial
              color="#2A1B24"
              metalness={0.88}
              roughness={0.11}
              clearcoat={1.0}
              clearcoatRoughness={0.03}
              reflectivity={1.0}
              envMapIntensity={2.8}
            />
          </mesh>

          {/* Cute Chubby Cheek Bulges */}
          <mesh position={[-0.23, -0.08, 0.14]} scale={[1.0, 0.85, 0.85]}>
            <sphereGeometry args={[0.11, 20, 16]} />
            <meshPhysicalMaterial color="#32202C" metalness={0.88} roughness={0.14} clearcoat={1.0} />
          </mesh>
          <mesh position={[0.23, -0.08, 0.14]} scale={[1.0, 0.85, 0.85]}>
            <sphereGeometry args={[0.11, 20, 16]} />
            <meshPhysicalMaterial color="#32202C" metalness={0.88} roughness={0.14} clearcoat={1.0} />
          </mesh>

          {/* --- B. CUTE ROUNDED SENSOR EAR-PODS --- */}
          {/* Left Cute Ear Pod */}
          <group position={[-0.32, 0.16, -0.02]} rotation={[0.08, 0, 0.28]}>
            <mesh scale={[1.0, 1.25, 1.0]}>
              <sphereGeometry args={[0.065, 20, 20]} />
              <meshPhysicalMaterial color="#4A1520" metalness={0.88} roughness={0.16} clearcoat={0.95} />
            </mesh>
            {/* Bronze Outer Pivot Ring */}
            <mesh position={[-0.035, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <torusGeometry args={[0.038, 0.012, 12, 24]} />
              <meshStandardMaterial color="#5A3825" metalness={0.95} roughness={0.14} />
            </mesh>
            {/* Amber Center Indicator */}
            <mesh position={[-0.045, 0, 0]}>
              <sphereGeometry args={[0.015, 12, 12]} />
              <meshStandardMaterial color="#DDA066" emissive="#DDA066" emissiveIntensity={0.6} />
            </mesh>
          </group>

          {/* Right Cute Ear Pod */}
          <group position={[0.32, 0.16, -0.02]} rotation={[0.08, 0, -0.28]}>
            <mesh scale={[1.0, 1.25, 1.0]}>
              <sphereGeometry args={[0.065, 20, 20]} />
              <meshPhysicalMaterial color="#4A1520" metalness={0.88} roughness={0.16} clearcoat={0.95} />
            </mesh>
            {/* Bronze Outer Pivot Ring */}
            <mesh position={[0.035, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <torusGeometry args={[0.038, 0.012, 12, 24]} />
              <meshStandardMaterial color="#5A3825" metalness={0.95} roughness={0.14} />
            </mesh>
            {/* Amber Center Indicator */}
            <mesh position={[0.045, 0, 0]}>
              <sphereGeometry args={[0.015, 12, 12]} />
              <meshStandardMaterial color="#DDA066" emissive="#DDA066" emissiveIntensity={0.6} />
            </mesh>
          </group>

          {/* --- C. GENTLE SWEPT CROWN VISOR / BROW IN WINE BURGUNDY --- */}
          <group position={[0, 0.22, 0.06]} rotation={[0.22, 0, 0]}>
            <mesh scale={[1.1, 0.35, 0.8]}>
              <sphereGeometry args={[0.22, 24, 16]} />
              <meshPhysicalMaterial color="#4A1520" metalness={0.88} roughness={0.15} clearcoat={0.95} />
            </mesh>
            {/* Amber Micro Horizon Notch */}
            <mesh position={[0, 0.04, 0.16]}>
              <boxGeometry args={[0.05, 0.010, 0.012]} />
              <meshStandardMaterial color="#DDA066" emissive="#DDA066" emissiveIntensity={0.85} />
            </mesh>
          </group>

          {/* --- D. FRONT VISOR & SIGNATURE CYCLOPEAN EYE ASSEMBLY --- */}
          {/* Glossy Smoked Glass Face Visor Inset */}
          <mesh position={[0, 0.02, 0.18]} scale={[1.05, 0.82, 0.55]}>
            <sphereGeometry args={[0.24, 28, 20]} />
            <meshPhysicalMaterial
              color="#1E141C"
              metalness={0.95}
              roughness={0.06}
              clearcoat={1.0}
              clearcoatRoughness={0.02}
            />
          </mesh>

          {/* Primary Ocular Mounting Collar */}
          <group position={[0, 0.02, 0.24]}>
            {/* Bronze Sculpted Eye Collar Ring */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.15, 0.024, 16, 44]} />
              <meshPhysicalMaterial
                color="#684530"
                metalness={0.92}
                roughness={0.16}
                clearcoat={0.8}
              />
            </mesh>

            {/* Recessed Dark Ocular Well */}
            <mesh position={[0, 0, -0.03]}>
              <cylinderGeometry args={[0.12, 0.12, 0.05, 32]} />
              <meshStandardMaterial color="#0A0709" metalness={0.98} roughness={0.04} />
            </mesh>

            {/* THE SIGNATURE GLOWING RED CYCLOPEAN EYE (PRESERVED) */}
            <mesh ref={eyeLensRef} position={[0, 0, -0.008]}>
              <sphereGeometry args={[0.095, 32, 24]} />
              <meshStandardMaterial
                color="#FF1A2A"
                emissive="#FF0020"
                emissiveIntensity={2.0}
                roughness={0.08}
                metalness={0.2}
              />
            </mesh>

            {/* Convex Crystal Glass Lens Cap */}
            <mesh position={[0, 0, 0.026]}>
              <sphereGeometry args={[0.11, 32, 24]} />
              <meshPhysicalMaterial
                color="#FFFFFF"
                transparent
                opacity={0.35}
                roughness={0.03}
                metalness={0.1}
                clearcoat={1.0}
                clearcoatRoughness={0.02}
                transmission={0.72}
                ior={1.48}
              />
            </mesh>

            {/* Dedicated Red Point Light for Ocular Illumination */}
            <pointLight
              ref={eyeLightRef}
              color="#FF1A2A"
              intensity={1.5}
              distance={2.6}
              decay={2}
              position={[0, 0, 0.16]}
            />

            {/* Precise world tracking anchor for laser beam origin */}
            <group ref={eyeAnchorRef} position={[0, 0, 0.05]} />
          </group>

          {/* --- E. ASYMMETRIC COMPANION MICRO-OPTIC DOT (Warm Expressive Personality) --- */}
          <group position={[0.17, 0.10, 0.22]}>
            <mesh>
              <sphereGeometry args={[0.022, 16, 16]} />
              <meshStandardMaterial
                color="#FFB366"
                emissive="#FF9933"
                emissiveIntensity={0.9}
                roughness={0.12}
                metalness={0.4}
              />
            </mesh>
            <mesh position={[0, 0, -0.005]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.028, 0.006, 10, 20]} />
              <meshStandardMaterial color="#5A3825" metalness={0.95} roughness={0.15} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  )
}

export default ProceduralRobotCharacter
