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
 * ProceduralRobotCharacter (Stage 7.3.3 Creature Redesign)
 * 
 * A stylized cybernetic companion creature inspired by high-craft character design:
 * - Organic, compact, rounded silhouette (moving away from rigid cylindrical kiosk/scanner)
 * - Dark glossy obsidian armor, charcoal chassis, and rich burgundy accents
 * - Signature glowing red cyclopean eye with crystal dome lens cap
 * - Expressive creature animations: gentle breathing expansion, organic weight shifts,
 *   curious head tilt (Z-axis roll) during tracking, laser anticipation coil, and impact recoil
 * - Compact articulated side appendages and segmented tail stabilizer
 * - Mathematical 3D-to-2D projection of the ocular lens for laser beam origin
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
  const neckGroupRef = useRef<THREE.Group>(null)
  const headGroupRef = useRef<THREE.Group>(null)
  const baseRingRef = useRef<THREE.Group>(null)
  const coreEmblemRef = useRef<THREE.Mesh>(null)

  const leftArmRef = useRef<THREE.Group>(null)
  const rightArmRef = useRef<THREE.Group>(null)
  const tailRef = useRef<THREE.Group>(null)

  const eyeLightRef = useRef<THREE.PointLight>(null)
  const visorLightRef = useRef<THREE.PointLight>(null)
  const bodySpillLightRef = useRef<THREE.PointLight>(null)
  const eyeLensRef = useRef<THREE.Mesh>(null)
  const eyeAnchorRef = useRef<THREE.Group>(null)

  // Multi-segment organic kinetic chain
  const bodyYaw = useRef(0)
  const bodyPitch = useRef(0)
  const headYaw = useRef(0)
  const headPitch = useRef(0)
  const headRoll = useRef(0) // Curious creature head-tilt

  const chargeProgress = useRef(0)
  const worldPosScratch = useRef(new THREE.Vector3())

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const isActive = activeCategory !== null

    // 1. Organic Weight Shifts & Creature Hover
    if (hoverGroupRef.current) {
      if (!prefersReducedMotion) {
        // Multi-frequency biological micro-bobbing
        const bobY = Math.sin(t * 1.3) * 0.02 + Math.cos(t * 0.65) * 0.01
        const shiftX = Math.sin(t * 0.8) * 0.012
        const rollZ = Math.sin(t * 0.7) * 0.01

        hoverGroupRef.current.position.y = bobY
        hoverGroupRef.current.position.x = shiftX
        hoverGroupRef.current.rotation.z = rollZ
      } else {
        hoverGroupRef.current.position.set(0, 0, 0)
        hoverGroupRef.current.rotation.set(0, 0, 0)
      }
    }

    // 2. Continuous Organic Breathing Expansion
    if (creatureBodyRef.current && !prefersReducedMotion) {
      const breathe = Math.sin(t * 1.5) * 0.022
      creatureBodyRef.current.scale.set(
        1 + breathe * 0.6,
        1 + breathe,
        1 + breathe * 0.7
      )
    }

    // 3. Tail stabilizer organic trailing sway
    if (tailRef.current && !prefersReducedMotion) {
      tailRef.current.rotation.z = Math.sin(t * 1.8) * 0.08
      tailRef.current.rotation.x = 0.2 + Math.cos(t * 1.4) * 0.05
    }

    // 4. Slow gyroscopic stator counter-rotation
    if (baseRingRef.current && !prefersReducedMotion) {
      baseRingRef.current.rotation.y += delta * 0.20
    }

    // 5. Coordinated Creature Kinematics (Head leads, Body follows, Head tilts organically)
    let targetYaw = 0
    let targetPitch = 0

    if (!prefersReducedMotion) {
      if (isActive && targetNormalized) {
        // Targeted category
        targetYaw = targetNormalized.dx * 0.28 // ~16 deg
        targetPitch = targetNormalized.dy * 0.14 // ~8 deg
      } else if (isCursorActive && cursorNormalized) {
        // Ambient cursor following
        targetYaw = cursorNormalized.dx * 0.22
        targetPitch = cursorNormalized.dy * 0.11
      }
    }

    const idleNoiseY = prefersReducedMotion ? 0 : Math.sin(t * 0.75) * 0.02
    const idleNoiseX = prefersReducedMotion ? 0 : Math.cos(t * 0.95) * 0.012

    // Laser charging & anticipation kinematics
    const targetCharge = isActive ? 1.0 : isCursorActive ? 0.35 : 0.0
    chargeProgress.current = THREE.MathUtils.damp(
      chargeProgress.current,
      targetCharge,
      isActive ? 8.0 : 4.5,
      delta
    )
    const c = chargeProgress.current

    // Anticipation coil: Creature pulls back slightly during laser charge
    const anticipationZ = !prefersReducedMotion ? -0.028 * Math.sin(c * Math.PI) : 0
    const anticipationPitch = !prefersReducedMotion ? 0.045 * Math.sin(c * Math.PI) : 0

    // A. Creature Torso / Carapace Kinematics
    if (creatureBodyRef.current) {
      const targetBodyYaw = targetYaw * 0.35
      const targetBodyPitch = targetPitch * 0.20 + anticipationPitch
      bodyYaw.current = THREE.MathUtils.damp(
        bodyYaw.current,
        targetBodyYaw + idleNoiseY * 0.35,
        isActive ? 5.5 : 4.0,
        delta
      )
      bodyPitch.current = THREE.MathUtils.damp(
        bodyPitch.current,
        targetBodyPitch + idleNoiseX * 0.20,
        isActive ? 5.5 : 4.0,
        delta
      )
      creatureBodyRef.current.rotation.y = bodyYaw.current
      creatureBodyRef.current.rotation.x = bodyPitch.current
      creatureBodyRef.current.position.z = anticipationZ
    }

    // B. Articulated Head Kinematics + Curious Creature Z-Tilt (Roll)
    if (headGroupRef.current) {
      const targetHeadYaw = targetYaw
      const targetHeadPitch = targetPitch - anticipationPitch * 0.5
      // Creature head tilts slightly into its turn
      const targetHeadRoll = -targetYaw * 0.22

      headYaw.current = THREE.MathUtils.damp(
        headYaw.current,
        targetHeadYaw + idleNoiseY,
        isActive ? 8.5 : 6.0,
        delta
      )
      headPitch.current = THREE.MathUtils.damp(
        headPitch.current,
        targetHeadPitch + idleNoiseX,
        isActive ? 8.5 : 6.0,
        delta
      )
      headRoll.current = THREE.MathUtils.damp(
        headRoll.current,
        targetHeadRoll,
        isActive ? 7.0 : 5.0,
        delta
      )

      headGroupRef.current.rotation.y = headYaw.current
      headGroupRef.current.rotation.x = headPitch.current
      headGroupRef.current.rotation.z = headRoll.current
    }

    // C. Articulated Appendages Reactive Saccades
    if (leftArmRef.current && rightArmRef.current && !prefersReducedMotion) {
      leftArmRef.current.rotation.x = 0.08 + headPitch.current * 0.25
      rightArmRef.current.rotation.x = 0.08 + headPitch.current * 0.25
      leftArmRef.current.rotation.y = 0.05 + headYaw.current * 0.20
      rightArmRef.current.rotation.y = -0.05 + headYaw.current * 0.20
    }

    // 6. Laser Energy Glow & Ocular Emission
    const idlePulse = prefersReducedMotion ? 0 : Math.sin(t * 2.2) * 0.25
    const activeEmissive = 2.0 + idlePulse * (1 - c) + c * 3.4
    const activeLightIntensity = 1.4 + c * 3.6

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
      visorLightRef.current.intensity = c * 2.4
    }

    if (bodySpillLightRef.current) {
      bodySpillLightRef.current.intensity = c * 2.6
    }

    if (coreEmblemRef.current) {
      const mat = coreEmblemRef.current.material as THREE.MeshPhysicalMaterial
      if (mat && mat.emissiveIntensity !== undefined) {
        mat.emissiveIntensity = 0.35 + c * 0.75
      }
    }

    // 7. Mathematical 3D-to-2D Eye NDC Projection for Laser Origin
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
      {/* Organic Hover & Floating Creature Root */}
      <group ref={hoverGroupRef}>
        {/* =============================================================== */}
        {/* 1. COMPACT CYBERNETIC CREATURE TORSO & CARAPACE                 */}
        {/* =============================================================== */}
        <group ref={creatureBodyRef} position={[0, -0.04, 0]}>
          {/* Laser Spill Light onto Creature Chest */}
          <pointLight
            ref={bodySpillLightRef}
            color="#FF1A2A"
            intensity={0}
            distance={2.4}
            decay={2}
            position={[0, 0.18, 0.35]}
          />

          {/* --- A. ORGANIC CURVED TEARDROP CARAPACE (Main Body Shell) --- */}
          <mesh castShadow receiveShadow position={[0, 0.06, -0.02]}>
            {/* Smooth rounded organic torso capsule */}
            <capsuleGeometry args={[0.22, 0.24, 20, 32]} />
            <meshPhysicalMaterial
              color="#130F13"
              metalness={0.88}
              roughness={0.13}
              clearcoat={1.0}
              clearcoatRoughness={0.04}
              reflectivity={1.0}
              envMapIntensity={2.8}
            />
          </mesh>

          {/* --- B. CURVED DORSAL SHELL PLATES (Armored Creature Back) --- */}
          {/* Upper Dorsal Carapace Plate */}
          <mesh position={[0, 0.16, -0.12]} rotation={[-0.20, 0, 0]}>
            <sphereGeometry args={[0.20, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
            <meshPhysicalMaterial
              color="#191419"
              metalness={0.90}
              roughness={0.11}
              clearcoat={1.0}
              clearcoatRoughness={0.03}
            />
          </mesh>

          {/* Segmented Spinal Ridge Carapace Plates in Deep Burgundy */}
          {[-0.04, 0.04, 0.12, 0.20].map((yOffset, i) => (
            <group key={i} position={[0, yOffset, -0.18]} rotation={[-0.14 + i * 0.04, 0, 0]}>
              <mesh>
                <boxGeometry args={[0.08 - i * 0.01, 0.024, 0.045]} />
                <meshPhysicalMaterial
                  color="#4A1520"
                  metalness={0.86}
                  roughness={0.16}
                  clearcoat={0.92}
                />
              </mesh>
              {/* Amber Technical Index Micro-Pip */}
              <mesh position={[0, 0, -0.024]}>
                <boxGeometry args={[0.018, 0.008, 0.008]} />
                <meshStandardMaterial
                  color="#DDA066"
                  metalness={0.95}
                  roughness={0.12}
                  emissive="#DDA066"
                  emissiveIntensity={0.65}
                />
              </mesh>
            </group>
          ))}

          {/* --- C. CHEST PECTORAL SHIELD & BIO-MECHANICAL HEART EMBLEM --- */}
          <group position={[0, 0.08, 0.15]} rotation={[0.12, 0, 0]}>
            {/* Sculpted Glossy Chest Shield Plate */}
            <mesh castShadow receiveShadow>
              <sphereGeometry args={[0.16, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.45]} />
              <meshPhysicalMaterial
                color="#171216"
                metalness={0.90}
                roughness={0.12}
                clearcoat={1.0}
                clearcoatRoughness={0.04}
                reflectivity={1.0}
              />
            </mesh>

            {/* Inset Deep Burgundy Energy Emblem */}
            <mesh ref={coreEmblemRef} position={[0, -0.02, 0.03]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.05, 0.065, 0.022, 6]} />
              <meshPhysicalMaterial
                color="#4A1520"
                metalness={0.88}
                roughness={0.15}
                clearcoat={0.95}
                clearcoatRoughness={0.08}
                emissive="#3E111B"
                emissiveIntensity={0.35}
              />
            </mesh>

            {/* Amber Micro Power Conduit Notch */}
            <mesh position={[0, -0.02, 0.044]}>
              <boxGeometry args={[0.04, 0.012, 0.008]} />
              <meshStandardMaterial
                color="#DDA066"
                metalness={0.95}
                roughness={0.12}
                emissive="#DDA066"
                emissiveIntensity={0.85}
              />
            </mesh>
          </group>

          {/* --- D. ASYMMETRIC FLANK MARKINGS (Creature Character Detail) --- */}
          {/* Subtle Left Flank Data Crest (Organic Asymmetry) */}
          <group position={[-0.20, 0.02, 0.04]} rotation={[0, 0.4, -0.2]}>
            <mesh>
              <boxGeometry args={[0.016, 0.07, 0.09]} />
              <meshPhysicalMaterial color="#4A1520" metalness={0.88} roughness={0.16} clearcoat={0.9} />
            </mesh>
            <mesh position={[-0.01, 0, 0]}>
              <boxGeometry args={[0.008, 0.04, 0.06]} />
              <meshStandardMaterial color="#DDA066" metalness={0.95} roughness={0.12} emissive="#DDA066" emissiveIntensity={0.5} />
            </mesh>
          </group>

          {/* --- E. COMPACT ARTICULATED APPENDAGES (Creature Arms/Paddles) --- */}
          {/* Left Articulated Creature Appendage */}
          <group ref={leftArmRef} position={[-0.24, 0.04, 0.04]} rotation={[0.08, 0.08, 0.12]}>
            {/* Shoulder Ball Joint */}
            <mesh>
              <sphereGeometry args={[0.045, 16, 16]} />
              <meshStandardMaterial color="#5A3825" metalness={0.92} roughness={0.20} />
            </mesh>
            {/* Curved Armature */}
            <mesh position={[-0.02, -0.07, 0.02]} rotation={[0.16, 0, -0.10]}>
              <capsuleGeometry args={[0.030, 0.09, 12, 16]} />
              <meshPhysicalMaterial color="#171216" metalness={0.90} roughness={0.12} clearcoat={1.0} />
            </mesh>
            {/* Lower Claw / Stabilizer Paddle */}
            <mesh position={[-0.01, -0.14, 0.05]} rotation={[0.35, 0, 0]}>
              <boxGeometry args={[0.038, 0.045, 0.022]} />
              <meshPhysicalMaterial color="#4A1520" metalness={0.88} roughness={0.16} clearcoat={0.95} />
            </mesh>
          </group>

          {/* Right Articulated Creature Appendage */}
          <group ref={rightArmRef} position={[0.24, 0.04, 0.04]} rotation={[0.08, -0.08, -0.12]}>
            {/* Shoulder Ball Joint */}
            <mesh>
              <sphereGeometry args={[0.045, 16, 16]} />
              <meshStandardMaterial color="#5A3825" metalness={0.92} roughness={0.20} />
            </mesh>
            {/* Curved Armature */}
            <mesh position={[0.02, -0.07, 0.02]} rotation={[0.16, 0, 0.10]}>
              <capsuleGeometry args={[0.030, 0.09, 12, 16]} />
              <meshPhysicalMaterial color="#171216" metalness={0.90} roughness={0.12} clearcoat={1.0} />
            </mesh>
            {/* Lower Claw / Stabilizer Paddle */}
            <mesh position={[0.01, -0.14, 0.05]} rotation={[0.35, 0, 0]}>
              <boxGeometry args={[0.038, 0.045, 0.022]} />
              <meshPhysicalMaterial color="#4A1520" metalness={0.88} roughness={0.16} clearcoat={0.95} />
            </mesh>
          </group>

          {/* --- F. SEGMENTED CYBERNETIC TAIL STABILIZER --- */}
          <group ref={tailRef} position={[0, -0.18, -0.14]} rotation={[0.20, 0, 0]}>
            {/* Tail Base Ring in Bronze */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.065, 0.016, 12, 24]} />
              <meshStandardMaterial color="#5A3825" metalness={0.92} roughness={0.18} />
            </mesh>
            {/* Segment 1 */}
            <mesh position={[0, -0.06, -0.02]} rotation={[-0.25, 0, 0]}>
              <capsuleGeometry args={[0.042, 0.08, 12, 16]} />
              <meshPhysicalMaterial color="#161216" metalness={0.88} roughness={0.14} clearcoat={1.0} />
            </mesh>
            {/* Segment 2 */}
            <mesh position={[0, -0.14, -0.06]} rotation={[-0.45, 0, 0]}>
              <capsuleGeometry args={[0.032, 0.07, 12, 16]} />
              <meshPhysicalMaterial color="#161216" metalness={0.88} roughness={0.14} clearcoat={1.0} />
            </mesh>
            {/* Segment 3 Tip Fin in Burgundy */}
            <mesh position={[0, -0.21, -0.11]} rotation={[-0.60, 0, 0]}>
              <boxGeometry args={[0.022, 0.06, 0.05]} />
              <meshPhysicalMaterial color="#4A1520" metalness={0.86} roughness={0.16} clearcoat={0.95} />
            </mesh>
          </group>
        </group>

        {/* =============================================================== */}
        {/* 2. DEFINED MECHANICAL NECK GIMBAL (Connects Head & Body)         */}
        {/* =============================================================== */}
        <group ref={neckGroupRef} position={[0, 0.20, 0.01]}>
          {/* Dark Cervical Collar */}
          <mesh position={[0, 0.01, 0]}>
            <cylinderGeometry args={[0.08, 0.095, 0.10, 24]} />
            <meshStandardMaterial color="#201C1E" metalness={0.92} roughness={0.20} />
          </mesh>
          {/* Central Articulation Joint Sphere in Warm Bronze */}
          <mesh position={[0, 0.02, 0]}>
            <sphereGeometry args={[0.10, 24, 24]} />
            <meshStandardMaterial color="#5A3825" metalness={0.92} roughness={0.20} />
          </mesh>
          {/* Dual Flanking Hydraulic Actuator Struts */}
          <mesh position={[-0.09, 0.01, 0]} rotation={[0, 0, -0.16]}>
            <cylinderGeometry args={[0.018, 0.018, 0.09, 16]} />
            <meshPhysicalMaterial color="#4A1520" metalness={0.88} roughness={0.16} clearcoat={0.92} />
          </mesh>
          <mesh position={[0.09, 0.01, 0]} rotation={[0, 0, 0.16]}>
            <cylinderGeometry args={[0.018, 0.018, 0.09, 16]} />
            <meshPhysicalMaterial color="#4A1520" metalness={0.88} roughness={0.16} clearcoat={0.92} />
          </mesh>
        </group>

        {/* =============================================================== */}
        {/* 3. TAPERED LOWER LEVITATION CRADLE & GYROSCOPIC STATOR RING      */}
        {/* =============================================================== */}
        <group position={[0, -0.42, 0]}>
          {/* Bronze Anti-Gravity Emitter Hub */}
          <mesh position={[0, 0.06, 0]}>
            <cylinderGeometry args={[0.15, 0.20, 0.09, 32]} />
            <meshStandardMaterial color="#5A3825" metalness={0.90} roughness={0.22} />
          </mesh>
          {/* Ambient Amber Energy Core Glow */}
          <mesh position={[0, 0.02, 0]}>
            <cylinderGeometry args={[0.13, 0.13, 0.022, 32]} />
            <meshStandardMaterial
              color="#DDA066"
              emissive="#DDA066"
              emissiveIntensity={0.9}
              metalness={0.9}
              roughness={0.18}
            />
          </mesh>

          {/* Floating Outer Stator Ring with Gyroscopic Spin */}
          <group ref={baseRingRef}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.42, 0.024, 16, 48]} />
              <meshPhysicalMaterial
                color="#262226"
                metalness={0.90}
                roughness={0.16}
                clearcoat={0.95}
                clearcoatRoughness={0.08}
              />
            </mesh>
            {/* Amber Stator Calibration Teeth */}
            {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((angle, i) => (
              <mesh
                key={i}
                position={[Math.cos(angle) * 0.42, 0, Math.sin(angle) * 0.42]}
                rotation={[0, -angle, 0]}
              >
                <boxGeometry args={[0.05, 0.032, 0.032]} />
                <meshStandardMaterial
                  color="#DDA066"
                  metalness={0.95}
                  roughness={0.12}
                  emissive="#964C1E"
                  emissiveIntensity={0.45}
                />
              </mesh>
            ))}
          </group>
        </group>

        {/* =============================================================== */}
        {/* 4. SCULPTURAL CREATURE HEAD & CYCLOPEAN EYE ASSEMBLY            */}
        {/* =============================================================== */}
        <group ref={headGroupRef} position={[0, 0.38, 0.03]}>
          {/* Visor & Crown Laser Reflection Light */}
          <pointLight
            ref={visorLightRef}
            color="#FF2638"
            intensity={0}
            distance={2.2}
            decay={2}
            position={[0, 0.26, 0.32]}
          />

          {/* --- A. AERODYNAMIC CREATURE CRANIUM --- */}
          <mesh castShadow receiveShadow position={[0, 0.03, -0.01]} rotation={[-0.08, 0, 0]}>
            <capsuleGeometry args={[0.30, 0.24, 16, 32]} />
            <meshPhysicalMaterial
              color="#130F13"
              metalness={0.88}
              roughness={0.13}
              clearcoat={1.0}
              clearcoatRoughness={0.04}
              reflectivity={1.0}
              envMapIntensity={2.8}
            />
          </mesh>

          {/* --- B. SWEPT-BACK CREST / BROW RIDGE in Deep Burgundy --- */}
          <mesh position={[0, 0.22, 0.02]} rotation={[0.24, 0, 0]}>
            <boxGeometry args={[0.22, 0.055, 0.30]} />
            <meshPhysicalMaterial
              color="#4A1520"
              metalness={0.88}
              roughness={0.16}
              clearcoat={0.95}
              clearcoatRoughness={0.08}
            />
          </mesh>

          {/* Forehead Micro Amber Alignment Notch */}
          <mesh position={[0, 0.21, 0.19]}>
            <boxGeometry args={[0.08, 0.014, 0.018]} />
            <meshStandardMaterial
              color="#DDA066"
              metalness={0.95}
              roughness={0.12}
              emissive="#DDA066"
              emissiveIntensity={0.8}
            />
          </mesh>

          {/* --- C. ARTICULATED SENSOR EAR-FINS (Creature Profile) --- */}
          {/* Left Swept Sensor Fin */}
          <group position={[-0.32, 0.04, -0.04]} rotation={[0.1, 0, 0.22]}>
            <mesh>
              <cylinderGeometry args={[0.065, 0.08, 0.06, 24]} />
              <meshStandardMaterial color="#5A3825" metalness={0.88} roughness={0.22} />
            </mesh>
            <mesh position={[-0.035, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <ringGeometry args={[0.035, 0.065, 24]} />
              <meshStandardMaterial color="#DDA066" metalness={0.95} roughness={0.12} />
            </mesh>
          </group>

          {/* Right Swept Sensor Fin */}
          <group position={[0.32, 0.04, -0.04]} rotation={[0.1, 0, -0.22]}>
            <mesh>
              <cylinderGeometry args={[0.065, 0.08, 0.06, 24]} />
              <meshStandardMaterial color="#5A3825" metalness={0.88} roughness={0.22} />
            </mesh>
            <mesh position={[0.035, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <ringGeometry args={[0.035, 0.065, 24]} />
              <meshStandardMaterial color="#DDA066" metalness={0.95} roughness={0.12} />
            </mesh>
          </group>

          {/* ============================================================= */}
          {/* 5. THE SIGNATURE GLOWING RED CYCLOPEAN EYE (PRESERVED)         */}
          {/* ============================================================= */}
          <group position={[0, 0.04, 0.26]}>
            {/* Outer Stepped Bronze Bezel Housing */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.16, 0.028, 16, 48]} />
              <meshPhysicalMaterial
                color="#684530"
                metalness={0.90}
                roughness={0.18}
                clearcoat={0.7}
              />
            </mesh>

            {/* Amber Horizon Calibration Notches */}
            {[-0.16, 0.16].map((x, i) => (
              <mesh key={i} position={[x, 0, 0.01]}>
                <boxGeometry args={[0.030, 0.012, 0.012]} />
                <meshStandardMaterial
                  color="#DDA066"
                  metalness={0.96}
                  roughness={0.12}
                  emissive="#DDA066"
                  emissiveIntensity={0.65}
                />
              </mesh>
            ))}

            {/* Recessed Dark Ocular Well */}
            <mesh position={[0, 0, -0.035]}>
              <cylinderGeometry args={[0.13, 0.13, 0.055, 32]} />
              <meshStandardMaterial color="#0A0809" metalness={0.98} roughness={0.05} />
            </mesh>

            {/* Primary Glowing Red Ocular Core Lens */}
            <mesh ref={eyeLensRef} position={[0, 0, -0.01]}>
              <sphereGeometry args={[0.10, 32, 24]} />
              <meshStandardMaterial
                color="#FF1A2A"
                emissive="#FF0020"
                emissiveIntensity={2.0}
                roughness={0.08}
                metalness={0.2}
              />
            </mesh>

            {/* Convex Crystal Glass Lens Cap */}
            <mesh position={[0, 0, 0.025]}>
              <sphereGeometry args={[0.115, 32, 24]} />
              <meshPhysicalMaterial
                color="#FFFFFF"
                transparent
                opacity={0.35}
                roughness={0.04}
                metalness={0.1}
                clearcoat={1.0}
                clearcoatRoughness={0.02}
                transmission={0.70}
                ior={1.48}
              />
            </mesh>

            {/* Dedicated Red Point Light for Ocular Illumination */}
            <pointLight
              ref={eyeLightRef}
              color="#FF1A2A"
              intensity={1.4}
              distance={2.6}
              decay={2}
              position={[0, 0, 0.16]}
            />

            {/* World-space tracking anchor for laser beam origin */}
            <group ref={eyeAnchorRef} position={[0, 0, 0.05]} />
          </group>
        </group>
      </group>
    </group>
  )
}
export default ProceduralRobotCharacter
