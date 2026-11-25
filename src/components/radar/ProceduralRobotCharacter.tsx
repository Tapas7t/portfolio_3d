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
 * ProceduralRobotCharacter
 * 
 * High-craft, sculptural robotic mascot with interactive targeting:
 * - Smooth mechanical head yaw and pitch toward active category
 * - Restrained charging sequence (200-300ms) amplifying the red cyclopean eye
 * - Ocular lens anchoring providing mathematical 3D-to-2D projection for the laser beam
 * - Respects prefers-reduced-motion preferences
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
  const torsoGroupRef = useRef<THREE.Group>(null)
  const neckGroupRef = useRef<THREE.Group>(null)
  const headGroupRef = useRef<THREE.Group>(null)
  const baseRingRef = useRef<THREE.Group>(null)
  const chestPlateRef = useRef<THREE.Mesh>(null)

  const eyeLightRef = useRef<THREE.PointLight>(null)
  const visorLightRef = useRef<THREE.PointLight>(null)
  const torsoSpillLightRef = useRef<THREE.PointLight>(null)
  const eyeLensRef = useRef<THREE.Mesh>(null)
  const eyeAnchorRef = useRef<THREE.Group>(null)

  // Tracking state for coordinated multi-segment mechanical kinematics
  const torsoYaw = useRef(0)
  const torsoPitch = useRef(0)
  const neckYaw = useRef(0)
  const neckPitch = useRef(0)
  const headYaw = useRef(0)
  const headPitch = useRef(0)

  const chargeProgress = useRef(0)
  const worldPosScratch = useRef(new THREE.Vector3())

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const isActive = activeCategory !== null

    // 1. Organic Grounded Hover (gentle, unified micro-breathing)
    if (hoverGroupRef.current) {
      if (!prefersReducedMotion) {
        hoverGroupRef.current.position.y = Math.sin(t * 1.2) * 0.015
        hoverGroupRef.current.rotation.z = Math.sin(t * 0.6) * 0.006
      } else {
        hoverGroupRef.current.position.y = 0
        hoverGroupRef.current.rotation.z = 0
      }
    }

    // 2. Slow base stator ring gyroscopic counter-rotation
    if (baseRingRef.current && !prefersReducedMotion) {
      baseRingRef.current.rotation.y += delta * 0.18
    }

    // 3. Full-Body Coordinated Mechanical Movement Hierarchy:
    // (Head leads target -> Neck coordinates -> Torso & Shoulders turn with mechanical mass)
    let targetYaw = 0
    let targetPitch = 0

    if (!prefersReducedMotion) {
      if (isActive && targetNormalized) {
        // Priority 1: Actively targeted category
        targetYaw = targetNormalized.dx * 0.24 // ~13.7 deg
        targetPitch = targetNormalized.dy * 0.12 // ~6.8 deg
      } else if (isCursorActive && cursorNormalized) {
        // Priority 2: Natural cursor following when inside radar area
        targetYaw = cursorNormalized.dx * 0.20 // ~11.5 deg
        targetPitch = cursorNormalized.dy * 0.10 // ~5.7 deg
      }
    }

    const idleHoverRotY = prefersReducedMotion ? 0 : Math.sin(t * 0.65) * 0.025
    const idleHoverRotX = prefersReducedMotion ? 0 : Math.cos(t * 0.85) * 0.012

    // A. Torso Yaw & Pitch (Subtle rotation ~3-4 deg, anchored with mechanical mass)
    if (torsoGroupRef.current) {
      const targetTorsoYaw = targetYaw * 0.28
      const targetTorsoPitch = targetPitch * 0.16
      torsoYaw.current = THREE.MathUtils.damp(
        torsoYaw.current,
        targetTorsoYaw + idleHoverRotY * 0.28,
        isActive ? 5.2 : 3.8,
        delta
      )
      torsoPitch.current = THREE.MathUtils.damp(
        torsoPitch.current,
        targetTorsoPitch + idleHoverRotX * 0.16,
        isActive ? 5.2 : 3.8,
        delta
      )
      torsoGroupRef.current.rotation.y = torsoYaw.current
      torsoGroupRef.current.rotation.x = torsoPitch.current
    }

    // B. Articulated Neck Gimbal (Intermediate adjustment ~7-9 deg)
    if (neckGroupRef.current) {
      const targetNeckYaw = targetYaw * 0.60
      const targetNeckPitch = targetPitch * 0.45
      neckYaw.current = THREE.MathUtils.damp(
        neckYaw.current,
        targetNeckYaw + idleHoverRotY * 0.60,
        isActive ? 6.5 : 4.8,
        delta
      )
      neckPitch.current = THREE.MathUtils.damp(
        neckPitch.current,
        targetNeckPitch + idleHoverRotX * 0.45,
        isActive ? 6.5 : 4.8,
        delta
      )
      neckGroupRef.current.rotation.y = neckYaw.current
      neckGroupRef.current.rotation.x = neckPitch.current
    }

    // C. Sculptural Head Unit (Prominent leading rotation ~12-15 deg)
    if (headGroupRef.current) {
      const targetHeadYaw = targetYaw
      const targetHeadPitch = targetPitch
      headYaw.current = THREE.MathUtils.damp(
        headYaw.current,
        targetHeadYaw + idleHoverRotY,
        isActive ? 8.0 : 5.8,
        delta
      )
      headPitch.current = THREE.MathUtils.damp(
        headPitch.current,
        targetHeadPitch + idleHoverRotX,
        isActive ? 8.0 : 5.8,
        delta
      )
      headGroupRef.current.rotation.y = headYaw.current
      headGroupRef.current.rotation.x = headPitch.current
    }

    // 4. Laser Energy Surface Glow & Dynamic Crimson Spill Lights
    const targetCharge = isActive ? 1.0 : isCursorActive ? 0.35 : 0.0
    chargeProgress.current = THREE.MathUtils.damp(
      chargeProgress.current,
      targetCharge,
      isActive ? 7.5 : 4.0,
      delta
    )

    const c = chargeProgress.current
    const idlePulse = prefersReducedMotion ? 0 : Math.sin(t * 2.2) * 0.25

    // Ocular emissive intensity ramps up to 5.2 when laser fires
    const activeEmissive = 2.0 + idlePulse * (1 - c) + c * 3.2
    const activeLightIntensity = 1.4 + c * 3.4

    if (eyeLensRef.current) {
      const mat = eyeLensRef.current.material as THREE.MeshStandardMaterial
      if (mat.emissiveIntensity !== undefined) {
        mat.emissiveIntensity = activeEmissive
      }
    }

    // Dedicated Red Point Light for Ocular Illumination
    if (eyeLightRef.current) {
      eyeLightRef.current.intensity = activeLightIntensity
    }

    // Red light spill around eye housing
    if (visorLightRef.current) {
      visorLightRef.current.intensity = c * 2.2
    }

    // Subtle red reflections on neck, shoulders, and upper body
    if (torsoSpillLightRef.current) {
      torsoSpillLightRef.current.intensity = c * 2.4
    }

    // Warm burgundy glow on chest armor plate
    if (chestPlateRef.current) {
      const mat = chestPlateRef.current.material as THREE.MeshPhysicalMaterial
      if (mat && mat.emissiveIntensity !== undefined) {
        mat.emissiveIntensity = 0.35 + c * 0.65
      }
    }

    // 5. Mathematical 3D Eye Projection to Canvas NDC
    // Automatically accounts for full-body (torso + neck + head) kinetic chain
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
      {/* ================================================================= */}
      {/* COMPACT HUMANOID ROBOT BODY (OPTION A)                            */}
      {/* ================================================================= */}
      <group ref={hoverGroupRef}>
        {/* =============================================================== */}
        {/* 1. SCULPTED HUMANOID TORSO, SHOULDERS & COMPACT ARMS            */}
        {/* =============================================================== */}
        <group ref={torsoGroupRef} position={[0, -0.06, 0]}>
          {/* Upper Torso & Shoulder Crimson Laser Spill Light */}
          <pointLight
            ref={torsoSpillLightRef}
            color="#FF1A2A"
            intensity={0}
            distance={2.6}
            decay={2}
            position={[0, 0.20, 0.36]}
          />

          {/* --- A. TAPERED HUMANOID THORACIC CORE --- */}
          {/* Upper Chest Chassis Core (Broad, tapered downward) */}
          <mesh castShadow receiveShadow position={[0, 0.12, 0]}>
            <cylinderGeometry args={[0.26, 0.20, 0.22, 32]} />
            <meshPhysicalMaterial
              color="#1A161A"
              metalness={0.88}
              roughness={0.14}
              clearcoat={1.0}
              clearcoatRoughness={0.04}
              reflectivity={1.0}
              envMapIntensity={2.8}
            />
          </mesh>

          {/* Lower Waist Core (Narrow athletic waist) */}
          <mesh castShadow receiveShadow position={[0, -0.05, 0]}>
            <cylinderGeometry args={[0.20, 0.16, 0.16, 32]} />
            <meshPhysicalMaterial
              color="#161416"
              metalness={0.88}
              roughness={0.15}
              clearcoat={0.95}
              clearcoatRoughness={0.06}
            />
          </mesh>

          {/* --- B. SCULPTED PECTORAL CHEST ARMOR PLATES --- */}
          {/* Left Pectoral Armor Plate */}
          <group position={[-0.12, 0.14, 0.13]} rotation={[0.12, 0.14, -0.04]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[0.19, 0.13, 0.06]} />
              <meshPhysicalMaterial
                color="#1A161A"
                metalness={0.90}
                roughness={0.12}
                clearcoat={1.0}
                clearcoatRoughness={0.04}
                reflectivity={1.0}
              />
            </mesh>
            {/* Burgundy lower chamfer trim */}
            <mesh position={[0, -0.055, 0.02]}>
              <boxGeometry args={[0.18, 0.02, 0.025]} />
              <meshPhysicalMaterial
                color="#4A1520"
                metalness={0.86}
                roughness={0.16}
                clearcoat={0.92}
                clearcoatRoughness={0.08}
              />
            </mesh>
          </group>

          {/* Right Pectoral Armor Plate */}
          <group position={[0.12, 0.14, 0.13]} rotation={[0.12, -0.14, 0.04]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[0.19, 0.13, 0.06]} />
              <meshPhysicalMaterial
                color="#1A161A"
                metalness={0.90}
                roughness={0.12}
                clearcoat={1.0}
                clearcoatRoughness={0.04}
                reflectivity={1.0}
              />
            </mesh>
            {/* Burgundy lower chamfer trim */}
            <mesh position={[0, -0.055, 0.02]}>
              <boxGeometry args={[0.18, 0.02, 0.025]} />
              <meshPhysicalMaterial
                color="#4A1520"
                metalness={0.86}
                roughness={0.16}
                clearcoat={0.92}
                clearcoatRoughness={0.08}
              />
            </mesh>
          </group>

          {/* --- C. CENTRAL STERNUM REACTOR & MECHANICAL POWER CORE --- */}
          <group position={[0, 0.08, 0.16]} rotation={[0.14, 0, 0]}>
            {/* Dark Graphite Hexagonal Sternum Housing */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.07, 0.08, 0.035, 6]} />
              <meshStandardMaterial color="#252125" metalness={0.92} roughness={0.18} />
            </mesh>
            {/* Inset Burgundy Reactor Core Plate (Laser Heat Response) */}
            <mesh ref={chestPlateRef} position={[0, 0, 0.012]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.052, 0.052, 0.03, 6]} />
              <meshPhysicalMaterial
                color="#4A1520"
                metalness={0.88}
                roughness={0.16}
                clearcoat={0.95}
                clearcoatRoughness={0.08}
                emissive="#3E111B"
                emissiveIntensity={0.35}
              />
            </mesh>
            {/* Central Glowing Amber Micro Power Cell */}
            <mesh position={[0, 0, 0.03]}>
              <boxGeometry args={[0.075, 0.014, 0.012]} />
              <meshStandardMaterial
                color="#DDA066"
                metalness={0.95}
                roughness={0.12}
                emissive="#DDA066"
                emissiveIntensity={0.75}
              />
            </mesh>
          </group>

          {/* --- D. SEGMENTED ABDOMINAL ARMOR PLATES & HYDRAULIC RIBS --- */}
          {/* Upper Abdominal Plate */}
          <mesh position={[0, -0.01, 0.12]} rotation={[0.06, 0, 0]}>
            <boxGeometry args={[0.24, 0.065, 0.05]} />
            <meshPhysicalMaterial
              color="#1A161A"
              metalness={0.88}
              roughness={0.14}
              clearcoat={1.0}
            />
          </mesh>
          {/* Mid Abdominal Plate */}
          <mesh position={[0, -0.08, 0.10]} rotation={[0.02, 0, 0]}>
            <boxGeometry args={[0.20, 0.055, 0.045]} />
            <meshPhysicalMaterial
              color="#1A161A"
              metalness={0.88}
              roughness={0.14}
              clearcoat={1.0}
            />
          </mesh>
          {/* Dual Flanking Hydraulic Oblique Actuators */}
          <mesh position={[-0.14, -0.04, 0.07]} rotation={[0, 0, -0.12]}>
            <cylinderGeometry args={[0.022, 0.022, 0.14, 16]} />
            <meshStandardMaterial color="#5A3825" metalness={0.92} roughness={0.18} />
          </mesh>
          <mesh position={[0.14, -0.04, 0.07]} rotation={[0, 0, 0.12]}>
            <cylinderGeometry args={[0.022, 0.022, 0.14, 16]} />
            <meshStandardMaterial color="#5A3825" metalness={0.92} roughness={0.18} />
          </mesh>

          {/* --- E. DORSAL SPINE & SCAPULAR BACK ARMOR --- */}
          {/* Left Scapular Armor Plate */}
          <mesh position={[-0.13, 0.10, -0.13]} rotation={[-0.08, -0.12, 0.04]}>
            <boxGeometry args={[0.18, 0.16, 0.04]} />
            <meshPhysicalMaterial color="#1A161A" metalness={0.88} roughness={0.14} clearcoat={0.95} />
          </mesh>
          {/* Right Scapular Armor Plate */}
          <mesh position={[0.13, 0.10, -0.13]} rotation={[-0.08, 0.12, -0.04]}>
            <boxGeometry args={[0.18, 0.16, 0.04]} />
            <meshPhysicalMaterial color="#1A161A" metalness={0.88} roughness={0.14} clearcoat={0.95} />
          </mesh>
          {/* Spinal Vertebrae Micro Heat Sinks */}
          {[-0.06, 0.02, 0.10].map((yOffset, i) => (
            <mesh key={i} position={[0, yOffset, -0.16]}>
              <boxGeometry args={[0.16, 0.022, 0.06]} />
              <meshStandardMaterial
                color="#6E4B35"
                metalness={0.92}
                roughness={0.20}
                emissive="#DDA066"
                emissiveIntensity={0.25}
              />
            </mesh>
          ))}

          {/* ============================================================= */}
          {/* --- F. DEFINED BROAD SHOULDERS (PAULDRONS) ---                */}
          {/* ============================================================= */}
          {/* Left Shoulder Assembly */}
          <group position={[-0.32, 0.15, 0.02]}>
            {/* Glenohumeral Articulation Joint Sphere */}
            <mesh>
              <sphereGeometry args={[0.07, 24, 24]} />
              <meshStandardMaterial color="#362C30" metalness={0.92} roughness={0.22} />
            </mesh>
            {/* Polished Bronze Joint Ring */}
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <torusGeometry args={[0.065, 0.012, 12, 32]} />
              <meshStandardMaterial color="#5A3825" metalness={0.95} roughness={0.14} />
            </mesh>
            {/* Sculpted Deltoid Pauldron Armor Cap */}
            <group position={[-0.03, 0.03, 0]} rotation={[0, 0, 0.20]}>
              <mesh castShadow receiveShadow>
                <capsuleGeometry args={[0.085, 0.13, 16, 24]} />
                <meshPhysicalMaterial
                  color="#1A161A"
                  metalness={0.90}
                  roughness={0.12}
                  clearcoat={1.0}
                  clearcoatRoughness={0.04}
                  reflectivity={1.0}
                />
              </mesh>
              {/* Burgundy Lower Flange Trim */}
              <mesh position={[0, -0.06, 0.01]}>
                <boxGeometry args={[0.15, 0.022, 0.13]} />
                <meshPhysicalMaterial
                  color="#4A1520"
                  metalness={0.88}
                  roughness={0.16}
                  clearcoat={0.92}
                />
              </mesh>
              {/* Amber Technical Index Notch */}
              <mesh position={[-0.04, 0.06, 0.04]}>
                <boxGeometry args={[0.035, 0.012, 0.016]} />
                <meshStandardMaterial color="#DDA066" metalness={0.95} roughness={0.12} />
              </mesh>
            </group>
          </group>

          {/* Right Shoulder Assembly */}
          <group position={[0.32, 0.15, 0.02]}>
            {/* Glenohumeral Articulation Joint Sphere */}
            <mesh>
              <sphereGeometry args={[0.07, 24, 24]} />
              <meshStandardMaterial color="#362C30" metalness={0.92} roughness={0.22} />
            </mesh>
            {/* Polished Bronze Joint Ring */}
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <torusGeometry args={[0.065, 0.012, 12, 32]} />
              <meshStandardMaterial color="#5A3825" metalness={0.95} roughness={0.14} />
            </mesh>
            {/* Sculpted Deltoid Pauldron Armor Cap */}
            <group position={[0.03, 0.03, 0]} rotation={[0, 0, -0.20]}>
              <mesh castShadow receiveShadow>
                <capsuleGeometry args={[0.085, 0.13, 16, 24]} />
                <meshPhysicalMaterial
                  color="#1A161A"
                  metalness={0.90}
                  roughness={0.12}
                  clearcoat={1.0}
                  clearcoatRoughness={0.04}
                  reflectivity={1.0}
                />
              </mesh>
              {/* Burgundy Lower Flange Trim */}
              <mesh position={[0, -0.06, 0.01]}>
                <boxGeometry args={[0.15, 0.022, 0.13]} />
                <meshPhysicalMaterial
                  color="#4A1520"
                  metalness={0.88}
                  roughness={0.16}
                  clearcoat={0.92}
                />
              </mesh>
              {/* Amber Technical Index Notch */}
              <mesh position={[0.04, 0.06, 0.04]}>
                <boxGeometry args={[0.035, 0.012, 0.016]} />
                <meshStandardMaterial color="#DDA066" metalness={0.95} roughness={0.12} />
              </mesh>
            </group>
          </group>

          {/* ============================================================= */}
          {/* --- G. COMPACT MECHANICAL ARMS (CLUSTERED AT SIDES) ---       */}
          {/* ============================================================= */}
          {/* Left Arm Assembly */}
          <group position={[-0.36, 0.06, 0.02]} rotation={[0.06, 0, 0.08]}>
            {/* Upper Arm Bicep Armature */}
            <mesh position={[0, -0.06, 0]}>
              <cylinderGeometry args={[0.042, 0.040, 0.13, 16]} />
              <meshStandardMaterial color="#252125" metalness={0.90} roughness={0.22} />
            </mesh>
            {/* Upper Arm Obsidian Armor Plate */}
            <mesh position={[-0.015, -0.06, 0.015]}>
              <boxGeometry args={[0.065, 0.11, 0.075]} />
              <meshPhysicalMaterial color="#1A161A" metalness={0.88} roughness={0.14} clearcoat={1.0} />
            </mesh>
            {/* Articulated Elbow Hinge Joint */}
            <mesh position={[0, -0.13, 0.01]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.038, 0.038, 0.048, 20]} />
              <meshStandardMaterial color="#5A3825" metalness={0.92} roughness={0.18} />
            </mesh>
            {/* Tapered Forearm & Gauntlet Sleeve (Tucked in close to waist) */}
            <group position={[0, -0.22, 0.03]} rotation={[-0.14, 0, 0.04]}>
              <mesh>
                <cylinderGeometry args={[0.038, 0.030, 0.14, 16]} />
                <meshPhysicalMaterial color="#1A161A" metalness={0.88} roughness={0.14} clearcoat={0.95} />
              </mesh>
              {/* Mechanical Manipulator Cuff */}
              <mesh position={[0, -0.07, 0]}>
                <boxGeometry args={[0.048, 0.035, 0.052]} />
                <meshStandardMaterial color="#252125" metalness={0.90} roughness={0.22} />
              </mesh>
              {/* Bronze Wrist Joint Accent */}
              <mesh position={[0, -0.05, 0]}>
                <torusGeometry args={[0.033, 0.007, 10, 24]} />
                <meshStandardMaterial color="#6E4B35" metalness={0.92} roughness={0.20} />
              </mesh>
            </group>
          </group>

          {/* Right Arm Assembly */}
          <group position={[0.36, 0.06, 0.02]} rotation={[0.06, 0, -0.08]}>
            {/* Upper Arm Bicep Armature */}
            <mesh position={[0, -0.06, 0]}>
              <cylinderGeometry args={[0.042, 0.040, 0.13, 16]} />
              <meshStandardMaterial color="#252125" metalness={0.90} roughness={0.22} />
            </mesh>
            {/* Upper Arm Obsidian Armor Plate */}
            <mesh position={[0.015, -0.06, 0.015]}>
              <boxGeometry args={[0.065, 0.11, 0.075]} />
              <meshPhysicalMaterial color="#1A161A" metalness={0.88} roughness={0.14} clearcoat={1.0} />
            </mesh>
            {/* Articulated Elbow Hinge Joint */}
            <mesh position={[0, -0.13, 0.01]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.038, 0.038, 0.048, 20]} />
              <meshStandardMaterial color="#5A3825" metalness={0.92} roughness={0.18} />
            </mesh>
            {/* Tapered Forearm & Gauntlet Sleeve (Tucked in close to waist) */}
            <group position={[0, -0.22, 0.03]} rotation={[-0.14, 0, -0.04]}>
              <mesh>
                <cylinderGeometry args={[0.038, 0.030, 0.14, 16]} />
                <meshPhysicalMaterial color="#1A161A" metalness={0.88} roughness={0.14} clearcoat={0.95} />
              </mesh>
              {/* Mechanical Manipulator Cuff */}
              <mesh position={[0, -0.07, 0]}>
                <boxGeometry args={[0.048, 0.035, 0.052]} />
                <meshStandardMaterial color="#252125" metalness={0.90} roughness={0.22} />
              </mesh>
              {/* Bronze Wrist Joint Accent */}
              <mesh position={[0, -0.05, 0]}>
                <torusGeometry args={[0.033, 0.007, 10, 24]} />
                <meshStandardMaterial color="#6E4B35" metalness={0.92} roughness={0.20} />
              </mesh>
            </group>
          </group>
        </group>

        {/* =============================================================== */}
        {/* 2. DEFINED MECHANICAL NECK GIMBAL (Connects Head & Torso)       */}
        {/* =============================================================== */}
        <group ref={neckGroupRef} position={[0, 0.22, 0.02]}>
          {/* Dark Metallic Cervical Column */}
          <mesh position={[0, 0.01, 0]}>
            <cylinderGeometry args={[0.085, 0.10, 0.13, 24]} />
            <meshStandardMaterial color="#221E20" metalness={0.92} roughness={0.20} />
          </mesh>
          {/* Central Articulation Joint Sphere in Warm Bronze */}
          <mesh position={[0, 0.02, 0]}>
            <sphereGeometry args={[0.11, 24, 24]} />
            <meshStandardMaterial color="#5A3825" metalness={0.92} roughness={0.20} />
          </mesh>
          {/* Dual Angled Hydraulic Actuators */}
          <group position={[-0.11, 0.01, 0]} rotation={[0, 0, -0.20]}>
            <mesh>
              <cylinderGeometry args={[0.026, 0.026, 0.11, 16]} />
              <meshPhysicalMaterial color="#4A1520" metalness={0.88} roughness={0.16} clearcoat={0.92} />
            </mesh>
            <mesh position={[0, 0.055, 0]}>
              <cylinderGeometry args={[0.015, 0.015, 0.05, 16]} />
              <meshStandardMaterial color="#8A5E44" metalness={0.95} roughness={0.12} />
            </mesh>
          </group>
          <group position={[0.11, 0.01, 0]} rotation={[0, 0, 0.20]}>
            <mesh>
              <cylinderGeometry args={[0.026, 0.026, 0.11, 16]} />
              <meshPhysicalMaterial color="#4A1520" metalness={0.88} roughness={0.16} clearcoat={0.92} />
            </mesh>
            <mesh position={[0, 0.055, 0]}>
              <cylinderGeometry args={[0.015, 0.015, 0.05, 16]} />
              <meshStandardMaterial color="#8A5E44" metalness={0.95} roughness={0.12} />
            </mesh>
          </group>
          {/* Upper Cervical Collar Flange under the Head */}
          <mesh position={[0, 0.08, 0.01]}>
            <cylinderGeometry args={[0.15, 0.13, 0.022, 32]} />
            <meshPhysicalMaterial color="#1A161A" metalness={0.88} roughness={0.14} clearcoat={1.0} />
          </mesh>
          {/* Subtle Burgundy Collar Trim */}
          <mesh position={[0, 0.07, 0.01]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.135, 0.008, 10, 32]} />
            <meshPhysicalMaterial color="#4A1520" metalness={0.86} roughness={0.18} />
          </mesh>
        </group>

        {/* =============================================================== */}
        {/* 3. TAPERED LOWER PELVIC WAIST & LEVITATION STATOR BASE           */}
        {/* =============================================================== */}
        {/* Tapered Pelvic Waist Collar */}
        <mesh position={[0, -0.34, 0]}>
          <cylinderGeometry args={[0.18, 0.23, 0.11, 32]} />
          <meshPhysicalMaterial color="#1A161A" metalness={0.88} roughness={0.14} clearcoat={0.95} />
        </mesh>
        {/* Amber Waist Accent Pinstripe */}
        <mesh position={[0, -0.30, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.20, 0.009, 12, 48]} />
          <meshStandardMaterial color="#DDA066" metalness={0.95} roughness={0.12} />
        </mesh>

        {/* Anti-Gravity Emitter Core */}
        <group position={[0, -0.48, 0]}>
          <mesh position={[0, 0.06, 0]}>
            <cylinderGeometry args={[0.18, 0.24, 0.10, 32]} />
            <meshStandardMaterial color="#5A3825" metalness={0.90} roughness={0.22} />
          </mesh>
          {/* Ambient Amber Energy Ring */}
          <mesh position={[0, 0.01, 0]}>
            <cylinderGeometry args={[0.15, 0.15, 0.024, 32]} />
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
              <torusGeometry args={[0.46, 0.028, 16, 48]} />
              <meshPhysicalMaterial
                color="#2A262A"
                metalness={0.90}
                roughness={0.16}
                clearcoat={0.95}
                clearcoatRoughness={0.08}
              />
            </mesh>
            {/* Amber Stator Registration Teeth */}
            {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((angle, i) => (
              <mesh
                key={i}
                position={[Math.cos(angle) * 0.46, 0, Math.sin(angle) * 0.46]}
                rotation={[0, -angle, 0]}
              >
                <boxGeometry args={[0.06, 0.038, 0.038]} />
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
        {/* 4. SCULPTURAL HEAD UNIT & CYCLOPEAN EYE ASSEMBLY                 */}
        {/* =============================================================== */}
        <group ref={headGroupRef} position={[0, 0.44, 0.04]}>
          {/* Visor & Crown Laser Reflection Light */}
          <pointLight
            ref={visorLightRef}
            color="#FF2638"
            intensity={0}
            distance={2.2}
            decay={2}
            position={[0, 0.28, 0.35]}
          />
          {/* Main Aerodynamic Helmet Pod */}
          <mesh castShadow receiveShadow position={[0, 0.04, -0.02]} rotation={[-0.06, 0, 0]}>
            <capsuleGeometry args={[0.34, 0.28, 16, 32]} />
            <meshPhysicalMaterial
              color="#1A161A"
              metalness={0.88}
              roughness={0.14}
              clearcoat={1.0}
              clearcoatRoughness={0.04}
              reflectivity={1.0}
              envMapIntensity={2.8}
            />
          </mesh>

          {/* Burgundy Crown Fin / Brow Ridge */}
          <mesh position={[0, 0.26, 0.04]} rotation={[0.22, 0, 0]}>
            <boxGeometry args={[0.26, 0.06, 0.32]} />
            <meshPhysicalMaterial
              color="#4A1520"
              metalness={0.88}
              roughness={0.16}
              clearcoat={0.92}
              clearcoatRoughness={0.08}
            />
          </mesh>

          {/* Forehead Micro Amber Indicator Bar */}
          <mesh position={[0, 0.24, 0.22]}>
            <boxGeometry args={[0.09, 0.016, 0.02]} />
            <meshStandardMaterial
              color="#DDA066"
              metalness={0.95}
              roughness={0.12}
              emissive="#DDA066"
              emissiveIntensity={0.8}
            />
          </mesh>

          {/* Left Lateral Sensor Ear Pod */}
          <group position={[-0.36, 0.02, -0.04]} rotation={[0, 0, 0.12]}>
            <mesh>
              <cylinderGeometry args={[0.09, 0.09, 0.08, 24]} />
              <meshStandardMaterial color="#6E4B35" metalness={0.88} roughness={0.25} />
            </mesh>
            <mesh position={[-0.045, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <ringGeometry args={[0.04, 0.08, 24]} />
              <meshStandardMaterial color="#DDA066" metalness={0.95} roughness={0.12} />
            </mesh>
          </group>

          {/* Right Lateral Sensor Ear Pod */}
          <group position={[0.36, 0.02, -0.04]} rotation={[0, 0, -0.12]}>
            <mesh>
              <cylinderGeometry args={[0.09, 0.09, 0.08, 24]} />
              <meshStandardMaterial color="#6E4B35" metalness={0.88} roughness={0.25} />
            </mesh>
            <mesh position={[0.045, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <ringGeometry args={[0.04, 0.08, 24]} />
              <meshStandardMaterial color="#DDA066" metalness={0.95} roughness={0.12} />
            </mesh>
          </group>

          {/* ============================================================= */}
          {/* 5. THE GLOWING RED CYCLOPEAN EYE (CENTRAL FOCAL POINT)         */}
          {/* ============================================================= */}
          <group position={[0, 0.05, 0.30]}>
            {/* Outer Stepped Bezel Housing in Deep Bronze */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.18, 0.032, 16, 48]} />
              <meshPhysicalMaterial
                color="#684530"
                metalness={0.90}
                roughness={0.18}
                clearcoat={0.7}
              />
            </mesh>

            {/* Amber Horizon Alignment Notches */}
            {[-0.18, 0.18].map((x, i) => (
              <mesh key={i} position={[x, 0, 0.01]}>
                <boxGeometry args={[0.035, 0.014, 0.015]} />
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
            <mesh position={[0, 0, -0.04]}>
              <cylinderGeometry args={[0.15, 0.15, 0.06, 32]} />
              <meshStandardMaterial color="#0A0809" metalness={0.98} roughness={0.05} />
            </mesh>

            {/* Primary Glowing Red Ocular Core Lens */}
            <mesh ref={eyeLensRef} position={[0, 0, -0.01]}>
              <sphereGeometry args={[0.11, 32, 24]} />
              <meshStandardMaterial
                color="#FF1A2A"
                emissive="#FF0020"
                emissiveIntensity={2.0}
                roughness={0.08}
                metalness={0.2}
              />
            </mesh>

            {/* Convex Crystal Glass Lens Cap */}
            <mesh position={[0, 0, 0.03]}>
              <sphereGeometry args={[0.125, 32, 24]} />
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
              position={[0, 0, 0.18]}
            />

            {/* World-space tracking anchor for laser beam origin */}
            <group ref={eyeAnchorRef} position={[0, 0, 0.06]} />
          </group>
        </group>
      </group>
    </group>
  )
}
