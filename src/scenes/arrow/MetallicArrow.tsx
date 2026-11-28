import React, { useMemo, useRef, useEffect } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'

export interface ArrowTransform {
  position: THREE.Vector3
  quaternion: THREE.Quaternion
}

export interface MetallicArrowProps {
  scale?: number
  accentColor?: string
  chromeColor?: string
  titaniumColor?: string
  idleSpin?: boolean
  spinSpeed?: number
  /**
   * Flexible 3D spline curve for the arrow shaft.
   * If provided, the arrow body dynamically bends along this curve.
   * If omitted, falls back to a rigid straight shaft for static previews.
   */
  spineCurve?: THREE.Curve<THREE.Vector3> | null
  headTransform?: ArrowTransform | null
  tailTransform?: ArrowTransform | null
  midRingTransforms?: ArrowTransform[] | null
}

const SHAFT_LONGITUDINAL_SEGMENTS = 48
const SHAFT_RADIAL_SEGMENTS = 48
const SHAFT_RADIUS = 0.022

/**
 * Procedural 3D Flexible Metallic Arrow Component (Stage 1 Refined)
 * 
 * Engineered with aerospace precision:
 * - Single continuous smooth metallic shaft using Rotation-Minimizing Frames (Parallel Transport)
 * - Ultra-high radial density (48 segments) for a perfectly rounded, non-faceted cylinder
 * - Curvature flows smoothly and monotonically across the entire body with zero sudden elbows or kinks
 * - Sleek, futuristic kinetic broadhead: elongated diamond razor chisel tip, flush ferrule junction (exact R=0.022 at Z=0)
 * - Minimal, subtle tail assembly: flush machined nock cap, recessed burgundy accent, ultra-low profile micro-strakes
 * - Zero decorative rings, zero collars, zero chopstick prongs, zero bulky cross-blades
 * - Refined PBR materials: smooth satin gunmetal titanium with continuous specular highlights that never break into bands
 * 
 * Coordinate Orientation:
 * - Longitudinal flight axis: Z (pointing forward towards +Z)
 */
export const MetallicArrow: React.FC<MetallicArrowProps> = ({
  scale = 1,
  accentColor = '#581B28',
  chromeColor = '#E8E8EE',
  titaniumColor = '#38343C',
  idleSpin = false,
  spinSpeed = 0.5,
  spineCurve = null,
  headTransform = null,
  tailTransform = null,
}) => {
  const groupRef = useRef<THREE.Group>(null)
  const shaftMeshRef = useRef<THREE.Mesh>(null)
  const headGroupRef = useRef<THREE.Group>(null)
  const tailGroupRef = useRef<THREE.Group>(null)

  // 1. Sleek Aerodynamic Kinetic Chisel Razor Blade (Single blade, NO bulky cross-blade, NO barbs)
  const bladeGeometry = useMemo(() => {
    const shape = new THREE.Shape()
    // Needle penetrator tip
    shape.moveTo(0, 0.26)
    // Sleek cutting edge tapering to slim shoulder (total width 0.050, just slightly wider than 0.044 shaft)
    shape.lineTo(0.025, 0.06)
    // Taper to flush ferrule junction base
    shape.lineTo(0.012, 0.00)
    shape.lineTo(-0.012, 0.00)
    shape.lineTo(-0.025, 0.06)
    shape.closePath()

    // Precision skeletonized aerodynamic relief slit
    const slit = new THREE.Path()
    slit.moveTo(0, 0.18)
    slit.lineTo(0.005, 0.04)
    slit.lineTo(0, 0.02)
    slit.lineTo(-0.005, 0.04)
    slit.closePath()
    shape.holes.push(slit)

    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: 0.004,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.001,
      bevelThickness: 0.001,
    })
    geom.center()
    geom.rotateX(Math.PI / 2)
    geom.translate(0, 0, 0.13)
    return geom
  }, [])

  // 2. Ultra-Low Profile Aerodynamic Stabilizer Strakes (Seated flush on shaft R=0.022)
  const strakeGeometry = useMemo(() => {
    const shape = new THREE.Shape()
    const r = SHAFT_RADIUS // 0.022 flush with shaft radius
    const h = 0.016 // sleek, low-profile height off shaft

    // Profile along shaft Z: x is along Z (length 0.22 units), y is radial height off centerline
    shape.moveTo(0, r)
    shape.lineTo(0.06, r + h * 0.70) // gentle aerodynamic upward sweep
    shape.lineTo(0.16, r + h)        // gentle top crest
    shape.lineTo(0.22, r + h * 0.80) // trailing knife-point
    shape.lineTo(0.20, r)            // undercut trailing edge back to shaft surface
    shape.closePath()

    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: 0.002,
      bevelEnabled: true,
      bevelSegments: 1,
      steps: 1,
      bevelSize: 0.0006,
      bevelThickness: 0.0006,
    })
    // Center depth along Z before rotation so thickness is centered on radial plane
    geom.computeBoundingBox()
    if (geom.boundingBox) {
      const midZ = (geom.boundingBox.min.z + geom.boundingBox.max.z) / 2
      geom.translate(0, 0, -midZ)
    }
    // Rotate so X profile aligns with flight axis Z
    geom.rotateY(-Math.PI / 2)
    return geom
  }, [])

  // 3. Broadhead Flush Ferrule Sleeve Geometry (Z = 0.00 to 0.16, R = 0.022 to 0.008)
  const ferruleGeometry = useMemo(() => {
    const geom = new THREE.CylinderGeometry(0.008, SHAFT_RADIUS, 0.16, 32)
    geom.rotateX(Math.PI / 2)
    geom.translate(0, 0, 0.08)
    return geom
  }, [])

  // 4. Broadhead Needle Tip Geometry (Z = 0.16 to 0.26)
  const penetratorGeometry = useMemo(() => {
    const geom = new THREE.ConeGeometry(0.008, 0.10, 24)
    geom.rotateX(Math.PI / 2)
    geom.translate(0, 0, 0.21)
    return geom
  }, [])

  // 5. Tail Machined Nock Geometry (Z = 0.00 to -0.06, R = 0.022 to 0.012)
  const nockGeometry = useMemo(() => {
    const geom = new THREE.CylinderGeometry(SHAFT_RADIUS, 0.012, 0.06, 32)
    geom.rotateX(Math.PI / 2)
    geom.translate(0, 0, -0.03)
    return geom
  }, [])

  // 6. Persistent Continuous Dynamic BufferGeometry for the Flexible Shaft
  const { shaftGeometry, posAttr, normAttr } = useMemo(() => {
    const N = SHAFT_LONGITUDINAL_SEGMENTS
    const M = SHAFT_RADIAL_SEGMENTS
    const vertCount = (N + 1) * (M + 1)
    const indexCount = N * M * 6

    const posArray = new Float32Array(vertCount * 3)
    const normArray = new Float32Array(vertCount * 3)
    const uvArray = new Float32Array(vertCount * 2)
    const indexArray = new Uint16Array(indexCount)

    // Pre-populate UV coordinates and face indices
    let uvIdx = 0
    for (let i = 0; i <= N; i++) {
      const v = i / N
      for (let j = 0; j <= M; j++) {
        const u = j / M
        uvArray[uvIdx++] = u
        uvArray[uvIdx++] = v
      }
    }

    let iIdx = 0
    for (let i = 0; i < N; i++) {
      for (let j = 0; j < M; j++) {
        const a = i * (M + 1) + j
        const b = (i + 1) * (M + 1) + j
        const c = (i + 1) * (M + 1) + (j + 1)
        const d = i * (M + 1) + (j + 1)

        indexArray[iIdx++] = a
        indexArray[iIdx++] = b
        indexArray[iIdx++] = d

        indexArray[iIdx++] = b
        indexArray[iIdx++] = c
        indexArray[iIdx++] = d
      }
    }

    // Default straight initialization along Z (-0.85 to +0.85)
    let pIdx = 0
    for (let i = 0; i <= N; i++) {
      const z = -0.85 + (i / N) * 1.70
      for (let j = 0; j <= M; j++) {
        const phi = (j / M) * Math.PI * 2
        const nx = Math.cos(phi)
        const ny = Math.sin(phi)
        posArray[pIdx] = nx * SHAFT_RADIUS
        posArray[pIdx + 1] = ny * SHAFT_RADIUS
        posArray[pIdx + 2] = z
        normArray[pIdx] = nx
        normArray[pIdx + 1] = ny
        normArray[pIdx + 2] = 0
        pIdx += 3
      }
    }

    const geom = new THREE.BufferGeometry()
    const posAttribute = new THREE.BufferAttribute(posArray, 3)
    const normAttribute = new THREE.BufferAttribute(normArray, 3)
    posAttribute.setUsage(THREE.DynamicDrawUsage)
    normAttribute.setUsage(THREE.DynamicDrawUsage)

    geom.setAttribute('position', posAttribute)
    geom.setAttribute('normal', normAttribute)
    geom.setAttribute('uv', new THREE.BufferAttribute(uvArray, 2))
    geom.setIndex(new THREE.BufferAttribute(indexArray, 1))
    geom.computeBoundingSphere()

    return { shaftGeometry: geom, posAttr: posAttribute, normAttr: normAttribute }
  }, [])

  // Clean up geometry on unmount
  useEffect(() => {
    return () => {
      shaftGeometry.dispose()
    }
  }, [shaftGeometry])

  // Fallback straight shaft geometry for static previews
  const defaultShaftGeometry = useMemo(() => {
    return new THREE.CylinderGeometry(SHAFT_RADIUS, SHAFT_RADIUS, 1.70, SHAFT_RADIAL_SEGMENTS, 1)
  }, [])

  // Reusable scratch structures for 0-allocation Parallel Transport in useFrame
  const rmfState = useMemo(() => {
    const N = SHAFT_LONGITUDINAL_SEGMENTS
    const tangents: THREE.Vector3[] = []
    const normals: THREE.Vector3[] = []
    const binormals: THREE.Vector3[] = []
    for (let i = 0; i <= N; i++) {
      tangents.push(new THREE.Vector3())
      normals.push(new THREE.Vector3())
      binormals.push(new THREE.Vector3())
    }
    return {
      tangents,
      normals,
      binormals,
      upRef: new THREE.Vector3(0, 1, 0),
      altUpRef: new THREE.Vector3(1, 0, 0),
      crossVec: new THREE.Vector3(),
      axis: new THREE.Vector3(),
      scratchPt: new THREE.Vector3(),
    }
  }, [])

  // Shared PBR materials: Polished gunmetal titanium with smooth, continuous specular highlights
  const shaftMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: titaniumColor,
        metalness: 0.90,
        roughness: 0.26,
        clearcoat: 0.75,
        clearcoatRoughness: 0.16,
        reflectivity: 0.90,
        envMapIntensity: 1.5,
      }),
    [titaniumColor]
  )

  const chromeBladeMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: chromeColor,
        metalness: 0.96,
        roughness: 0.12,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        reflectivity: 1.0,
        envMapIntensity: 2.2,
      }),
    [chromeColor]
  )

  const accentMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: accentColor,
        emissive: '#2A0810',
        emissiveIntensity: 0.4,
        metalness: 0.88,
        roughness: 0.20,
        clearcoat: 0.9,
      }),
    [accentColor]
  )

  // Dynamic Flexible Tube Geometry update loop with 0 allocations
  useFrame((_, delta) => {
    if (idleSpin && groupRef.current) {
      groupRef.current.rotation.z += delta * spinSpeed
    }

    if (spineCurve && shaftMeshRef.current) {
      const N = SHAFT_LONGITUDINAL_SEGMENTS
      const M = SHAFT_RADIAL_SEGMENTS
      const { tangents, normals, binormals, upRef, altUpRef, crossVec, axis, scratchPt } = rmfState

      // 1. Sample N+1 points along the smooth spline curve
      const points = spineCurve.getPoints(N)

      // 2. Compute smooth unit tangents along the curve
      for (let i = 0; i <= N; i++) {
        if (i === 0) {
          tangents[0].subVectors(points[1], points[0]).normalize()
        } else if (i === N) {
          tangents[N].subVectors(points[N], points[N - 1]).normalize()
        } else {
          tangents[i].subVectors(points[i + 1], points[i - 1]).normalize()
        }
      }

      // 3. Compute initial reference frame at i = 0
      const t0 = tangents[0]
      const up = Math.abs(t0.dot(upRef)) > 0.95 ? altUpRef : upRef
      normals[0].crossVectors(t0, up).normalize()
      binormals[0].crossVectors(t0, normals[0]).normalize()

      // 4. Parallel transport along the entire spine (Rotation-Minimizing Frames)
      for (let i = 1; i <= N; i++) {
        const tPrev = tangents[i - 1]
        const tCurr = tangents[i]
        const rPrev = normals[i - 1]

        crossVec.crossVectors(tPrev, tCurr)
        const vLen = crossVec.length()
        const dotVal = Math.max(-1, Math.min(1, tPrev.dot(tCurr)))

        if (vLen > 1e-6) {
          axis.copy(crossVec).multiplyScalar(1 / vLen)
          const angle = Math.acos(dotVal)
          const cosA = Math.cos(angle)
          const sinA = Math.sin(angle)

          // Rodrigues rotation formula for parallel transport
          scratchPt.crossVectors(axis, rPrev)
          const dotAR = axis.dot(rPrev)
          normals[i].copy(rPrev).multiplyScalar(cosA)
            .addScaledVector(scratchPt, sinA)
            .addScaledVector(axis, dotAR * (1 - cosA))

          // Gram-Schmidt re-orthogonalization
          normals[i].addScaledVector(tCurr, -tCurr.dot(normals[i])).normalize()
          binormals[i].crossVectors(tCurr, normals[i]).normalize()
        } else {
          normals[i].copy(rPrev).addScaledVector(tCurr, -tCurr.dot(rPrev)).normalize()
          binormals[i].crossVectors(tCurr, normals[i]).normalize()
        }
      }

      // 5. Update vertex positions and surface normals in-place (Float32Array buffer updates)
      const posArray = posAttr.array as Float32Array
      const normArray = normAttr.array as Float32Array
      let idx = 0

      for (let i = 0; i <= N; i++) {
        const center = points[i]
        const r = normals[i]
        const b = binormals[i]

        for (let j = 0; j <= M; j++) {
          const phi = (j / M) * Math.PI * 2
          const cosP = Math.cos(phi)
          const sinP = Math.sin(phi)

          const nx = r.x * cosP + b.x * sinP
          const ny = r.y * cosP + b.y * sinP
          const nz = r.z * cosP + b.z * sinP

          posArray[idx] = center.x + nx * SHAFT_RADIUS
          posArray[idx + 1] = center.y + ny * SHAFT_RADIUS
          posArray[idx + 2] = center.z + nz * SHAFT_RADIUS

          normArray[idx] = nx
          normArray[idx + 1] = ny
          normArray[idx + 2] = nz

          idx += 3
        }
      }

      posAttr.needsUpdate = true
      normAttr.needsUpdate = true
      shaftGeometry.computeBoundingSphere()
    }

    // High-performance continuous transform updates without React re-renders
    if (headTransform && headGroupRef.current) {
      headGroupRef.current.position.copy(headTransform.position)
      headGroupRef.current.quaternion.copy(headTransform.quaternion)
    }
    if (tailTransform && tailGroupRef.current) {
      tailGroupRef.current.position.copy(tailTransform.position)
      tailGroupRef.current.quaternion.copy(tailTransform.quaternion)
    }
  })

  // -------------------------------------------------------------------------
  // RENDER PATH A: FLEXIBLE BENDING ARROW (Driven by spineCurve & transforms)
  // -------------------------------------------------------------------------
  if (spineCurve && headTransform && tailTransform) {
    return (
      <group scale={scale}>
        {/* 1. Single Continuous Smooth Metallic Shaft (48x48 RMF Mesh, Zero Segment Joints) */}
        <mesh
          ref={shaftMeshRef}
          geometry={shaftGeometry}
          material={shaftMaterial}
          castShadow
          receiveShadow
        />

        {/* 2. Rigid Sleek Kinetic Broadhead (Mounted Seamlessly at Head Position) */}
        <group
          ref={headGroupRef}
          position={headTransform.position.toArray()}
          quaternion={headTransform.quaternion}
        >
          {/* Flush Tapered Ferrule Sleeve (Base Z=0, R=0.022 matches shaft exactly) */}
          <mesh
            geometry={ferruleGeometry}
            material={shaftMaterial}
            castShadow
          />

          {/* Sleek Diamond Razor Chisel Blade (Single blade, NO cross-blade, NO barbs) */}
          <mesh
            geometry={bladeGeometry}
            material={chromeBladeMaterial}
            castShadow
            receiveShadow
          />

          {/* Needle Penetrator Point Tip (Z=0.16 to 0.26) */}
          <mesh
            geometry={penetratorGeometry}
            material={chromeBladeMaterial}
            castShadow
          />
        </group>

        {/* 3. Minimal Stabilizer Strakes & Machined Nock (Mounted Seamlessly at Tail Position) */}
        <group
          ref={tailGroupRef}
          position={tailTransform.position.toArray()}
          quaternion={tailTransform.quaternion}
        >
          {/* Machined Titanium Nock Cap (Front Z=0, R=0.022 matches shaft exactly) */}
          <mesh
            geometry={nockGeometry}
            material={shaftMaterial}
            castShadow
          />

          {/* Recessed Burgundy Accent Groove */}
          <mesh position={[0, 0, -0.03]} rotation={[Math.PI / 2, 0, 0]} material={accentMaterial}>
            <torusGeometry args={[0.016, 0.0015, 16, 24]} />
          </mesh>

          {/* 3 Ultra-Low Profile Aerodynamic Strakes (120° Radial Offsets, Seated Flush on Shaft R=0.022) */}
          <group position={[0, 0, 0.02]}>
            <group rotation={[0, 0, 0]}>
              <mesh geometry={strakeGeometry} material={shaftMaterial} castShadow />
            </group>
            <group rotation={[0, 0, (Math.PI * 2) / 3]}>
              <mesh geometry={strakeGeometry} material={shaftMaterial} castShadow />
            </group>
            <group rotation={[0, 0, (Math.PI * 4) / 3]}>
              <mesh geometry={strakeGeometry} material={shaftMaterial} castShadow />
            </group>
          </group>
        </group>
      </group>
    )
  }

  // -------------------------------------------------------------------------
  // RENDER PATH B: STATIC FALLBACK (For modals, inspector, or unmounted curves)
  // -------------------------------------------------------------------------
  return (
    <group ref={groupRef} scale={scale} dispose={null}>
      {/* Broadhead */}
      <group position={[0, 0, 0.85]}>
        <mesh geometry={ferruleGeometry} material={shaftMaterial} castShadow />
        <mesh geometry={bladeGeometry} material={chromeBladeMaterial} castShadow receiveShadow />
        <mesh geometry={penetratorGeometry} material={chromeBladeMaterial} castShadow />
      </group>

      {/* Static Shaft */}
      <mesh geometry={defaultShaftGeometry} material={shaftMaterial} rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow />

      {/* Static Vanes & Nock */}
      <group position={[0, 0, -0.85]}>
        <mesh geometry={nockGeometry} material={shaftMaterial} castShadow />
        <mesh position={[0, 0, -0.03]} rotation={[Math.PI / 2, 0, 0]} material={accentMaterial}>
          <torusGeometry args={[0.016, 0.0015, 16, 24]} />
        </mesh>
        <group position={[0, 0, 0.02]}>
          <group rotation={[0, 0, 0]}>
            <mesh geometry={strakeGeometry} material={shaftMaterial} castShadow />
          </group>
          <group rotation={[0, 0, (Math.PI * 2) / 3]}>
            <mesh geometry={strakeGeometry} material={shaftMaterial} castShadow />
          </group>
          <group rotation={[0, 0, (Math.PI * 4) / 3]}>
            <mesh geometry={strakeGeometry} material={shaftMaterial} castShadow />
          </group>
        </group>
      </group>
    </group>
  )
}
