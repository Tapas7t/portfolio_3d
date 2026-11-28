import React, { useMemo, useRef, useEffect } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'

export interface ArrowTransform {
  position: THREE.Vector3
  quaternion: THREE.Quaternion
}

export interface ArcaneEmberArrowProps {
  scale?: number
  /** Inner energy core: Champagne white (#FFF1D0) */
  coreColor?: string
  /** Main energy body: Warm champagne gold (#E8B66F) */
  bodyColor?: string
  /** Secondary energy: Golden amber (#D99A54) */
  secondaryColor?: string
  /** Outer aura: Copper amber (#C87943) */
  auraColor?: string
  /** Accent energy: Burgundy (#8C3540) */
  accentColor?: string
  /** Shadow tones: Deep warm brown (#523828) */
  shadowColor?: string
  // Legacy aliases for backwards compatibility
  manaColor?: string
  idleSpin?: boolean
  spinSpeed?: number
  /**
   * Flexible 3D spline curve for the magical energy body.
   * Can be passed as a Curve instance or as a React RefObject for zero-re-render 60fps scroll updates.
   * If provided, the energy ribbon dynamically flows along this curve.
   * If omitted and animatedFollowThrough is false, falls back to a pristine straight arrow.
   */
  spineCurve?: THREE.Curve<THREE.Vector3> | null | React.RefObject<THREE.Curve<THREE.Vector3> | null>
  headTransform?: ArrowTransform | null | React.RefObject<ArrowTransform | null>
  tailTransform?: ArrowTransform | null | React.RefObject<ArrowTransform | null>
  /**
   * When true, the arrowhead flies autonomously on a 3D pursuit path,
   * and the flexible energy ribbon follows its exact trail history with fluid follow-through.
   */
  animatedFollowThrough?: boolean
  flightSpeed?: number
  showParticles?: boolean
  particleCount?: number
  opacity?: number
}

export type ArcaneVioletArrowProps = ArcaneEmberArrowProps

const BODY_LONGITUDINAL_SEGMENTS = 48
const BODY_RADIAL_SEGMENTS = 36
const ARROW_PHYSICAL_LENGTH = 1.70

// Radii at head junction (s = 1.0) and tail tip (s = 0.0)
const BODY_RADIUS_HEAD = 0.036
const BODY_RADIUS_TAIL = 0.005

const CORE_RADIUS_HEAD = 0.009
const CORE_RADIUS_TAIL = 0.0018

const AURA_RADIUS_HEAD = 0.064
const AURA_RADIUS_TAIL = 0.012

/**
 * Procedural 3D Arcane Ember Magical Energy Arrow Component
 * 
 * An enchanted, luminous energy projectile engineered with the portfolio's luxury palette:
 * - Layer 1 (Inner Core): Brilliant champagne-white (#FFF1D0) filament running down the center.
 * - Layer 2 (Main Energy Body): Flowing warm champagne-gold (#E8B66F) ribbon with golden amber (#D99A54) gradients and subtle burgundy (#8C3540) accents.
 * - Layer 3 (Outer Aura): Ethereal copper-amber (#C87943) halo with soft volumetric edge falloff.
 * - Layer 4 (Stardust Particles): Delicate champagne-gold, amber, and copper sparks drifting behind the tail.
 * 
 * Arrowhead:
 * - Forged Mana Prism: Sharp, faceted crystalline outer shell housing an intensely luminous inner diamond core.
 * - 100% rigid, always pointing forward along the flight vector.
 * - Seamlessly transitions into the flowing energy body without collars or physical mechanical steps.
 */
export const ArcaneEmberArrow: React.FC<ArcaneEmberArrowProps> = ({
  scale = 1,
  coreColor = '#FFF1D0',
  bodyColor = '#E8B66F',
  secondaryColor = '#D99A54',
  auraColor = '#C87943',
  accentColor = '#8C3540',
  shadowColor = '#523828',
  manaColor,
  idleSpin = false,
  spinSpeed = 0.5,
  spineCurve = null,
  headTransform = null,
  tailTransform: _tailTransform = null,
  animatedFollowThrough = false,
  flightSpeed = 1.0,
  showParticles = true,
  particleCount = 120,
  opacity = 1.0,
}) => {
  // Support legacy manaColor prop if passed
  const effectiveBodyColor = manaColor || bodyColor
  const rootGroupRef = useRef<THREE.Group>(null)
  const headGroupRef = useRef<THREE.Group>(null)
  const bodyMeshRef = useRef<THREE.Mesh>(null)
  const coreMeshRef = useRef<THREE.Mesh>(null)
  const auraMeshRef = useRef<THREE.Mesh>(null)
  const particlesRef = useRef<THREE.Points>(null)

  // ---------------------------------------------------------------------------
  // 1. CRYSTALLINE ARROWHEAD GEOMETRIES
  // ---------------------------------------------------------------------------
  // Outer faceted mana crystal shell (diamond needle with chamfered inner energy relief)
  const crystalShellGeometry = useMemo(() => {
    const shape = new THREE.Shape()
    // Sharp forward needle tip
    shape.moveTo(0, 0.28)
    // Swept right diamond cutting shoulder
    shape.lineTo(0.046, 0.08)
    // Chamfered inner energy barb
    shape.lineTo(0.030, 0.02)
    // Base junction to energy body (flush width 0.032)
    shape.lineTo(0.016, 0.00)
    shape.lineTo(-0.016, 0.00)
    // Symmetrical left side
    shape.lineTo(-0.030, 0.02)
    shape.lineTo(-0.046, 0.08)
    shape.closePath()

    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: 0.010,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.003,
      bevelThickness: 0.003,
    })
    geom.center()
    geom.rotateX(Math.PI / 2)
    geom.translate(0, 0, 0.14)
    return geom
  }, [])

  // Inner brilliant white-violet luminous power core (concentric diamond prism)
  const crystalCoreGeometry = useMemo(() => {
    const shape = new THREE.Shape()
    shape.moveTo(0, 0.22)
    shape.lineTo(0.026, 0.06)
    shape.lineTo(0.016, 0.02)
    shape.lineTo(0.008, 0.00)
    shape.lineTo(-0.008, 0.00)
    shape.lineTo(-0.016, 0.02)
    shape.lineTo(-0.026, 0.06)
    shape.closePath()

    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: 0.006,
      bevelEnabled: true,
      bevelSegments: 1,
      steps: 1,
      bevelSize: 0.0015,
      bevelThickness: 0.0015,
    })
    geom.center()
    geom.rotateX(Math.PI / 2)
    geom.translate(0, 0, 0.13)
    return geom
  }, [])

  // Flared trailing crystal mantle (wings wrapping smoothly into the energy body)
  const mantleGeometry = useMemo(() => {
    const geom = new THREE.CylinderGeometry(BODY_RADIUS_HEAD * 0.95, BODY_RADIUS_HEAD * 1.15, 0.08, 24, 1, true)
    geom.rotateX(Math.PI / 2)
    geom.translate(0, 0, 0.04)
    return geom
  }, [])

  // ---------------------------------------------------------------------------
  // 2. LAYERED FLOWING ENERGY BODY GEOMETRIES (DYNAMIC BUFFERGEOMETRIES)
  // ---------------------------------------------------------------------------
  // Creates a tapered tubular BufferGeometry with pre-allocated Float32Array buffers
  const createTaperedBufferGeometry = (
    N: number,
    M: number,
    rHead: number,
    rTail: number
  ) => {
    const vertCount = (N + 1) * (M + 1)
    const indexCount = N * M * 6

    const posArray = new Float32Array(vertCount * 3)
    const normArray = new Float32Array(vertCount * 3)
    const uvArray = new Float32Array(vertCount * 2)
    const indexArray = new Uint16Array(indexCount)

    let uvIdx = 0
    for (let i = 0; i <= N; i++) {
      const v = i / N // 0 at tail, 1 at head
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

    // Default straight initialization along Z from -0.85 (tail) to +0.85 (head)
    let pIdx = 0
    for (let i = 0; i <= N; i++) {
      const v = i / N
      const z = -0.85 + v * ARROW_PHYSICAL_LENGTH
      // Smooth non-linear taper (teardrop profile)
      const r = rTail + (rHead - rTail) * Math.pow(v, 0.80)

      for (let j = 0; j <= M; j++) {
        const phi = (j / M) * Math.PI * 2
        const nx = Math.cos(phi)
        const ny = Math.sin(phi)
        posArray[pIdx] = nx * r
        posArray[pIdx + 1] = ny * r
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

    return { geometry: geom, posAttr: posAttribute, normAttr: normAttribute }
  }

  // Pre-allocate Layer 1 (Core), Layer 2 (Main Body), Layer 3 (Aura)
  const coreBuffers = useMemo(
    () => createTaperedBufferGeometry(BODY_LONGITUDINAL_SEGMENTS, 24, CORE_RADIUS_HEAD, CORE_RADIUS_TAIL),
    []
  )
  const bodyBuffers = useMemo(
    () => createTaperedBufferGeometry(BODY_LONGITUDINAL_SEGMENTS, BODY_RADIAL_SEGMENTS, BODY_RADIUS_HEAD, BODY_RADIUS_TAIL),
    []
  )
  const auraBuffers = useMemo(
    () => createTaperedBufferGeometry(BODY_LONGITUDINAL_SEGMENTS, 24, AURA_RADIUS_HEAD, AURA_RADIUS_TAIL),
    []
  )

  // Clean up geometries on unmount
  useEffect(() => {
    return () => {
      coreBuffers.geometry.dispose()
      bodyBuffers.geometry.dispose()
      auraBuffers.geometry.dispose()
    }
  }, [coreBuffers, bodyBuffers, auraBuffers])

  // ---------------------------------------------------------------------------
  // 3. LAYER 4: DELICATE TRAILING STARDUST PARTICLES & BODY SPRINKLES
  // ---------------------------------------------------------------------------
  const particleState = useMemo(() => {
    const count = particleCount
    const positions = new Float32Array(count * 3)
    const alphas = new Float32Array(count)
    const colors = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    const lifetimes = new Float32Array(count)
    const velocities = new Float32Array(count * 3)
    const isBodySprinkle = new Uint8Array(count)
    const angles = new Float32Array(count)
    const radialDists = new Float32Array(count)
    const ringIndices = new Int32Array(count)

    // Palette:
    // 35% Brilliant champagne white (#FFF1D0)
    // 40% Warm champagne gold (#E8B66F)
    // 15% Golden amber (#D99A54)
    // 10% Copper sparks (#C87943)
    const palette = [
      new THREE.Color('#FFF1D0'),
      new THREE.Color('#E8B66F'),
      new THREE.Color('#D99A54'),
      new THREE.Color('#C87943'),
    ]

    const N = BODY_LONGITUDINAL_SEGMENTS

    for (let i = 0; i < count; i++) {
      lifetimes[i] = Math.random()
      alphas[i] = 0
      positions[i * 3] = 0
      positions[i * 3 + 1] = 0
      positions[i * 3 + 2] = -0.5
      velocities[i * 3] = (Math.random() - 0.5) * 0.08
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.08
      velocities[i * 3 + 2] = -0.15 - Math.random() * 0.15

      // 70% of particles are body sprinkles along the full length of the arrow;
      // 30% are trailing wake embers drifting behind the tail.
      const isSprinkle = Math.random() < 0.70 ? 1 : 0
      isBodySprinkle[i] = isSprinkle
      angles[i] = Math.random() * Math.PI * 2
      radialDists[i] = 0.008 + Math.random() * 0.024
      ringIndices[i] = isSprinkle
        ? Math.floor(Math.random() * (N - 2)) + 1
        : Math.floor(Math.random() * (N * 0.35))

      // Varied sprinkle size: fine stardust to luminous diamond ember glints
      sizes[i] = isSprinkle ? (14.0 + Math.random() * 16.0) : (18.0 + Math.random() * 12.0)

      const cRand = Math.random()
      const c = cRand < 0.35 ? palette[0] : cRand < 0.75 ? palette[1] : cRand < 0.90 ? palette[2] : palette[3]
      colors[i * 3] = c.r
      colors[i * 3 + 1] = c.g
      colors[i * 3 + 2] = c.b
    }

    const geom = new THREE.BufferGeometry()
    const posAttribute = new THREE.BufferAttribute(positions, 3)
    const alphaAttribute = new THREE.BufferAttribute(alphas, 1)
    const colorAttribute = new THREE.BufferAttribute(colors, 3)
    const sizeAttribute = new THREE.BufferAttribute(sizes, 1)
    posAttribute.setUsage(THREE.DynamicDrawUsage)
    alphaAttribute.setUsage(THREE.DynamicDrawUsage)

    geom.setAttribute('position', posAttribute)
    geom.setAttribute('alpha', alphaAttribute)
    geom.setAttribute('color', colorAttribute)
    geom.setAttribute('pSize', sizeAttribute)

    return {
      geometry: geom,
      posAttr: posAttribute,
      alphaAttr: alphaAttribute,
      lifetimes,
      velocities,
      isBodySprinkle,
      angles,
      radialDists,
      ringIndices,
      count,
    }
  }, [particleCount])

  useEffect(() => {
    return () => {
      particleState.geometry.dispose()
    }
  }, [particleState])

  // ---------------------------------------------------------------------------
  // 4. SHADERS AND ETHEREAL MATERIALS
  // ---------------------------------------------------------------------------
  // Main Arcane Ember Energy Body Shader (Fresnel edge glow + longitudinal amber wave)
  const bodyMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColorCore: { value: new THREE.Color(coreColor) },
        uColorBody: { value: new THREE.Color(effectiveBodyColor) },
        uColorSecondary: { value: new THREE.Color(secondaryColor) },
        uColorAura: { value: new THREE.Color(auraColor) },
        uColorAccent: { value: new THREE.Color(accentColor) },
        uColorShadow: { value: new THREE.Color(shadowColor) },
        uOpacity: { value: opacity },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        void main() {
          vUv = uv;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vViewPosition = -mvPosition.xyz;
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uColorCore;
        uniform vec3 uColorBody;
        uniform vec3 uColorSecondary;
        uniform vec3 uColorAura;
        uniform vec3 uColorAccent;
        uniform vec3 uColorShadow;
        uniform float uOpacity;
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewPosition;

        void main() {
          vec3 viewDir = normalize(vViewPosition);
          float fresnel = 1.0 - abs(dot(vNormal, viewDir));
          
          // Longitudinal coordinate: 0.0 at tail, 1.0 at head
          float s = vUv.y;
          
          // Flowing longitudinal ember energy wave surging backwards
          float wave = sin(s * 22.0 - uTime * 5.8) * 0.5 + 0.5;
          
          // Tapered energy brightness (brightest at head, soft fade at tail)
          float energyTaper = pow(s, 0.75);
          float edgeGlow = pow(fresnel, 1.8);
          float coreGlow = pow(1.0 - fresnel, 2.6) * energyTaper;

          // Warm champagne gold + golden amber base
          vec3 col = mix(uColorAura, uColorSecondary, wave * 0.40 + 0.60);
          col = mix(col, uColorBody, edgeGlow * 0.65 + 0.35);

          // Subtle burgundy accent on extreme grazing rim
          float burgundyAccent = pow(fresnel, 3.5) * (1.0 - energyTaper * 0.5);
          col = mix(col, uColorAccent, burgundyAccent * 0.28);

          // Deep warm brown shadow tone in deepest non-facing troughs
          float shadowFactor = pow(1.0 - edgeGlow, 3.0) * (1.0 - coreGlow);
          col = mix(col, uColorShadow, shadowFactor * 0.15);

          // Bright champagne-white inner core blend
          col = mix(col, uColorCore, coreGlow * 0.88);

          // Sparkling stardust micro-glints across the energy body surface
          vec2 sparkGrid = floor(vUv * vec2(28.0, 140.0));
          float sparkSeed = sin(dot(sparkGrid, vec2(12.9898, 78.233)) + floor(uTime * 5.0)) * 43758.5453;
          float isSpark = step(0.91, fract(sparkSeed));
          vec2 sparkCenter = fract(vUv * vec2(28.0, 140.0)) - 0.5;
          float sparkShape = clamp(1.0 - length(sparkCenter) * 2.8, 0.0, 1.0);
          float surfaceSprinkle = isSpark * pow(sparkShape, 2.5) * (energyTaper * 0.7 + 0.3);
          col += uColorCore * (surfaceSprinkle * 1.5) + uColorBody * (surfaceSprinkle * 0.8);

          float alpha = uOpacity * (energyTaper * 0.80 + 0.20) * (0.35 + 0.65 * edgeGlow + 0.30 * coreGlow);
          alpha += surfaceSprinkle * 0.45;
          gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
  }, [coreColor, effectiveBodyColor, secondaryColor, auraColor, accentColor, shadowColor, opacity])

  // Inner Core Material (pure brilliant champagne-white energy)
  const coreMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color(coreColor) },
        uOpacity: { value: opacity },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uOpacity;
        varying vec2 vUv;
        void main() {
          float s = vUv.y;
          float fade = pow(s, 0.65);
          gl_FragColor = vec4(uColor, uOpacity * (fade * 0.92 + 0.08));
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  }, [coreColor, opacity])

  // Outer Volumetric Aura Shader (soft copper-amber halo)
  const auraMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color(auraColor) },
        uOpacity: { value: opacity * 0.32 },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vViewPosition = -mvPosition.xyz;
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uOpacity;
        varying vec3 vNormal;
        varying vec3 vViewPosition;
        varying vec2 vUv;
        void main() {
          vec3 viewDir = normalize(vViewPosition);
          float fresnel = pow(1.0 - abs(dot(vNormal, viewDir)), 3.2);
          float s = vUv.y;
          float alpha = uOpacity * fresnel * pow(s, 0.50);
          gl_FragColor = vec4(uColor, alpha);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.BackSide,
    })
  }, [auraColor, opacity])

  // Crystal Arrowhead Materials
  const crystalShellMaterial = useMemo(() => {
    return new THREE.MeshPhysicalMaterial({
      color: effectiveBodyColor,
      emissive: secondaryColor,
      emissiveIntensity: 0.55,
      roughness: 0.06,
      metalness: 0.12,
      transparent: true,
      opacity: 0.76,
      depthWrite: false,
    })
  }, [effectiveBodyColor, secondaryColor])

  const crystalCoreMaterial = useMemo(() => {
    return new THREE.MeshBasicMaterial({
      color: coreColor,
      toneMapped: false,
      transparent: true,
      opacity: 1.0,
      depthWrite: false,
    })
  }, [coreColor])

  const mantleMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: secondaryColor,
      emissive: accentColor,
      emissiveIntensity: 0.50,
      roughness: 0.18,
      metalness: 0.35,
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
    })
  }, [secondaryColor, accentColor])

  // Particles Material (reads vertex color and pSize per particle, diamond star twinkle)
  const particlesMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: `
        attribute float alpha;
        attribute vec3 color;
        attribute float pSize;
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          vAlpha = alpha;
          vColor = color;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = (pSize / -mvPosition.z) * (0.65 + 0.35 * alpha);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          vec2 coord = gl_PointCoord - vec2(0.5);
          float dist = length(coord);
          if (dist > 0.5) discard;
          
          // 4-pointed diamond star sparkle flare
          float crossSpark = max(
            clamp(1.0 - abs(coord.x) * 6.5 - abs(coord.y) * 1.5, 0.0, 1.0),
            clamp(1.0 - abs(coord.y) * 6.5 - abs(coord.x) * 1.5, 0.0, 1.0)
          );
          float radial = pow(1.0 - dist * 2.0, 1.8);
          float spark = mix(radial, 1.0, crossSpark * 0.5);
          gl_FragColor = vec4(vColor, vAlpha * spark);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  }, [])

  // ---------------------------------------------------------------------------
  // 5. SCRATCH STRUCTURES & RMF PARALLEL TRANSPORT STATE
  // ---------------------------------------------------------------------------
  const rmfState = useMemo(() => {
    const N = BODY_LONGITUDINAL_SEGMENTS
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

  // History buffer for State 5 (Animated follow-through trail)
  const historyState = useMemo(() => {
    const maxSamples = 90
    const history: THREE.Vector3[] = []
    for (let i = 0; i < maxSamples; i++) {
      history.push(new THREE.Vector3(0, 0, 0))
    }
    return {
      history,
      currentIndex: 0,
      initialized: false,
      cumDist: new Float32Array(maxSamples),
    }
  }, [])

  // Straight arrow spine fallback
  const defaultStraightPoints = useMemo(() => {
    const N = BODY_LONGITUDINAL_SEGMENTS
    const pts: THREE.Vector3[] = []
    const halfL = ARROW_PHYSICAL_LENGTH * 0.5
    for (let i = 0; i <= N; i++) {
      const z = -halfL + (i / N) * ARROW_PHYSICAL_LENGTH
      pts.push(new THREE.Vector3(0, 0, z))
    }
    return pts
  }, [])

  // Helper function to update a tapered RMF buffer geometry in-place
  const updateTaperedLayer = (
    posAttr: THREE.BufferAttribute,
    normAttr: THREE.BufferAttribute,
    points: THREE.Vector3[],
    rHead: number,
    rTail: number,
    M: number
  ) => {
    const N = BODY_LONGITUDINAL_SEGMENTS
    const { normals, binormals } = rmfState
    const posArray = posAttr.array as Float32Array
    const normArray = normAttr.array as Float32Array
    let idx = 0

    for (let i = 0; i <= N; i++) {
      const v = i / N
      const center = points[i]
      const rVec = normals[i]
      const bVec = binormals[i]
      const radius = rTail + (rHead - rTail) * Math.pow(v, 0.80)

      for (let j = 0; j <= M; j++) {
        const phi = (j / M) * Math.PI * 2
        const cosP = Math.cos(phi)
        const sinP = Math.sin(phi)

        const nx = rVec.x * cosP + bVec.x * sinP
        const ny = rVec.y * cosP + bVec.y * sinP
        const nz = rVec.z * cosP + bVec.z * sinP

        posArray[idx] = center.x + nx * radius
        posArray[idx + 1] = center.y + ny * radius
        posArray[idx + 2] = center.z + nz * radius

        normArray[idx] = nx
        normArray[idx + 1] = ny
        normArray[idx + 2] = nz

        idx += 3
      }
    }

    posAttr.needsUpdate = true
    normAttr.needsUpdate = true
  }

  // ---------------------------------------------------------------------------
  // 6. ANIMATION & GEOMETRY UPDATE LOOP (ZERO HEAP ALLOCATIONS)
  // ---------------------------------------------------------------------------
  useFrame((state, delta) => {
    const time = state.clock.elapsedTime

    // Update shader uniforms
    bodyMaterial.uniforms.uTime.value = time
    coreMaterial.uniforms.uTime.value = time

    if (idleSpin && rootGroupRef.current) {
      rootGroupRef.current.rotation.z += delta * spinSpeed
    }

    // Determine current spine points:
    // Case A: Animated follow-through trail
    // Case B: Static / scroll-driven spineCurve
    // Case C: Pristine straight arrow fallback
    let points: THREE.Vector3[] | null = null
    const N = BODY_LONGITUDINAL_SEGMENTS

    if (animatedFollowThrough) {
      // Autonomous 3D pursuit flight path (figure-8 / infinity orbital glide)
      const t = time * flightSpeed
      const headX = Math.cos(t * 1.4) * 1.10
      const headY = Math.sin(t * 2.8) * 0.42
      const headZ = Math.sin(t * 1.4) * 0.70

      const currentHead = new THREE.Vector3(headX, headY, headZ)
      const { history, cumDist } = historyState

      if (!historyState.initialized) {
        for (let i = 0; i < history.length; i++) {
          history[i].copy(currentHead)
        }
        historyState.initialized = true
      } else {
        // Shift history forward
        for (let i = history.length - 1; i > 0; i--) {
          history[i].copy(history[i - 1])
        }
        history[0].copy(currentHead)
      }

      // Compute cumulative arc distances
      cumDist[0] = 0
      for (let i = 1; i < history.length; i++) {
        cumDist[i] = cumDist[i - 1] + history[i].distanceTo(history[i - 1])
      }
      const maxDist = cumDist[history.length - 1]

      // Sample N+1 points from tail (i = 0, distance L behind head) to head (i = N, distance 0)
      const sampledPts: THREE.Vector3[] = []
      for (let i = 0; i <= N; i++) {
        const targetDist = ((N - i) / N) * Math.min(ARROW_PHYSICAL_LENGTH, maxDist)
        let seg = 0
        while (seg < history.length - 2 && cumDist[seg + 1] < targetDist) {
          seg++
        }
        const span = Math.max(1e-5, cumDist[seg + 1] - cumDist[seg])
        const frac = (targetDist - cumDist[seg]) / span
        const pt = new THREE.Vector3().copy(history[seg]).lerp(history[seg + 1], frac)
        sampledPts.push(pt)
      }
      points = sampledPts

      // Update rigid head position & orientation to strictly match leading trajectory
      if (headGroupRef.current) {
        headGroupRef.current.position.copy(points[N])
        const flightTan = points[N].clone().sub(points[N - 1]).normalize()
        headGroupRef.current.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), flightTan)
      }
    } else {
      const resolvedCurve = (spineCurve && typeof spineCurve === 'object' && 'current' in spineCurve)
        ? (spineCurve as React.RefObject<THREE.Curve<THREE.Vector3> | null>).current
        : (spineCurve as THREE.Curve<THREE.Vector3> | null)

      const resolvedHeadTransform = (headTransform && typeof headTransform === 'object' && 'current' in headTransform)
        ? (headTransform as React.RefObject<ArrowTransform | null>).current
        : (headTransform as ArrowTransform | null)

      if (resolvedCurve) {
        points = resolvedCurve.getPoints(N)
        if (headGroupRef.current) {
          if (resolvedHeadTransform) {
            headGroupRef.current.position.copy(resolvedHeadTransform.position)
          } else {
            headGroupRef.current.position.copy(points[N])
          }
          const flightTan = points[N].clone().sub(points[N - 1]).normalize()
          headGroupRef.current.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), flightTan)
        }
      } else {
        points = defaultStraightPoints
        if (headGroupRef.current) {
          headGroupRef.current.position.set(0, 0, ARROW_PHYSICAL_LENGTH * 0.5)
          headGroupRef.current.quaternion.set(0, 0, 0, 1)
        }
      }
    }

    // Update 3D energy meshes when points are available
    if (points && points.length >= N + 1) {
      const { tangents, normals, binormals, upRef, altUpRef, crossVec, axis, scratchPt } = rmfState

      // 1. Compute unit tangents along the spine
      for (let i = 0; i <= N; i++) {
        if (i === 0) {
          tangents[0].subVectors(points[1], points[0]).normalize()
        } else if (i === N) {
          tangents[N].subVectors(points[N], points[N - 1]).normalize()
        } else {
          tangents[i].subVectors(points[i + 1], points[i - 1]).normalize()
        }
      }

      // 2. Initial reference frame at i = 0
      const t0 = tangents[0]
      const up = Math.abs(t0.dot(upRef)) > 0.95 ? altUpRef : upRef
      normals[0].crossVectors(t0, up).normalize()
      binormals[0].crossVectors(t0, normals[0]).normalize()

      // 3. Parallel transport frames (RMF) along the complete body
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

          scratchPt.crossVectors(axis, rPrev)
          const dotAR = axis.dot(rPrev)
          normals[i].copy(rPrev).multiplyScalar(cosA)
            .addScaledVector(scratchPt, sinA)
            .addScaledVector(axis, dotAR * (1 - cosA))

          normals[i].addScaledVector(tCurr, -tCurr.dot(normals[i])).normalize()
          binormals[i].crossVectors(tCurr, normals[i]).normalize()
        } else {
          normals[i].copy(rPrev).addScaledVector(tCurr, -tCurr.dot(rPrev)).normalize()
          binormals[i].crossVectors(tCurr, normals[i]).normalize()
        }
      }

      // 4. Update Layer 1 (Core), Layer 2 (Body), Layer 3 (Aura)
      updateTaperedLayer(coreBuffers.posAttr, coreBuffers.normAttr, points, CORE_RADIUS_HEAD, CORE_RADIUS_TAIL, 24)
      updateTaperedLayer(bodyBuffers.posAttr, bodyBuffers.normAttr, points, BODY_RADIUS_HEAD, BODY_RADIUS_TAIL, BODY_RADIAL_SEGMENTS)
      updateTaperedLayer(auraBuffers.posAttr, auraBuffers.normAttr, points, AURA_RADIUS_HEAD, AURA_RADIUS_TAIL, 24)

      coreBuffers.geometry.computeBoundingSphere()
      bodyBuffers.geometry.computeBoundingSphere()
      auraBuffers.geometry.computeBoundingSphere()

      // 5. Update Layer 4: Trailing Stardust Particles & Body Sprinkles
      if (showParticles && particlesRef.current) {
        const { posAttr, alphaAttr, lifetimes, velocities, isBodySprinkle, angles, radialDists, ringIndices, count } = particleState
        const posArr = posAttr.array as Float32Array
        const alphaArr = alphaAttr.array as Float32Array

        for (let i = 0; i < count; i++) {
          lifetimes[i] += delta * (isBodySprinkle[i] ? 1.4 : 1.1)
          if (lifetimes[i] >= 1.0) {
            lifetimes[i] = 0
            if (isBodySprinkle[i]) {
              ringIndices[i] = Math.floor(Math.random() * (N - 2)) + 1
              angles[i] = Math.random() * Math.PI * 2
              radialDists[i] = 0.008 + Math.random() * 0.024
            } else {
              ringIndices[i] = Math.floor(Math.random() * (N * 0.35))
              const spawnCenter = points[ringIndices[i]]
              posArr[i * 3] = spawnCenter.x + (Math.random() - 0.5) * 0.04
              posArr[i * 3 + 1] = spawnCenter.y + (Math.random() - 0.5) * 0.04
              posArr[i * 3 + 2] = spawnCenter.z + (Math.random() - 0.5) * 0.04
            }
          }

          const ringIdx = ringIndices[i]
          const center = points[ringIdx]

          if (isBodySprinkle[i]) {
            // Body sprinkle clings dynamically to curved spine and gently swirls & sparkles
            const norm = rmfState.normals[ringIdx]
            const binorm = rmfState.binormals[ringIdx]
            const ang = angles[i] + time * 1.6
            const baseR = BODY_RADIUS_TAIL + (BODY_RADIUS_HEAD - BODY_RADIUS_TAIL) * Math.pow(ringIdx / N, 0.8)
            const r = baseR + radialDists[i]
            posArr[i * 3] = center.x + (norm.x * Math.cos(ang) + binorm.x * Math.sin(ang)) * r
            posArr[i * 3 + 1] = center.y + (norm.y * Math.cos(ang) + binorm.y * Math.sin(ang)) * r
            posArr[i * 3 + 2] = center.z + (norm.z * Math.cos(ang) + binorm.z * Math.sin(ang)) * r
          } else {
            // Particle drifts backward and outward
            posArr[i * 3] += velocities[i * 3] * delta
            posArr[i * 3 + 1] += velocities[i * 3 + 1] * delta
            posArr[i * 3 + 2] += velocities[i * 3 + 2] * delta
          }

          // Gentle sinusoidal twinkle envelope
          const life = lifetimes[i]
          const twinkle = 0.75 + 0.25 * Math.sin(time * 14.0 + i * 2.39)
          alphaArr[i] = Math.sin(life * Math.PI) * 0.85 * twinkle
        }

        posAttr.needsUpdate = true
        alphaAttr.needsUpdate = true
      }
    }
  })

  // ---------------------------------------------------------------------------
  // 7. RENDER TREE
  // ---------------------------------------------------------------------------
  return (
    <group ref={rootGroupRef} scale={scale} dispose={null}>
      {/* 1. Rigid Crystalline Arrowhead */}
      <group ref={headGroupRef} position={[0, 0, 0.85]}>
        {/* Inner radiant champagne-white power core */}
        <mesh
          geometry={crystalCoreGeometry}
          material={crystalCoreMaterial}
        />
        {/* Outer translucent champagne gold crystal shell */}
        <mesh
          geometry={crystalShellGeometry}
          material={crystalShellMaterial}
          castShadow
        />
        {/* Flared trailing energy mantle transitioning into the body */}
        <mesh
          geometry={mantleGeometry}
          material={mantleMaterial}
        />
        {/* Subtle luminous point light emitted from the crystal core */}
        <pointLight color="#FFF1D0" intensity={2.2} distance={3.0} decay={2} />
      </group>

      {/* 2. Layer 3: Outer Lavender Aura (Volumetric soft halo) */}
      <mesh
        ref={auraMeshRef}
        geometry={auraBuffers.geometry}
        material={auraMaterial}
      />

      {/* 3. Layer 2: Main Arcane Violet Energy Body (Fresnel edge glow + mana wave) */}
      <mesh
        ref={bodyMeshRef}
        geometry={bodyBuffers.geometry}
        material={bodyMaterial}
      />

      {/* 4. Layer 1: Inner White-Violet Core Filament */}
      <mesh
        ref={coreMeshRef}
        geometry={coreBuffers.geometry}
        material={coreMaterial}
      />

      {/* 5. Layer 4: Delicate Trailing Stardust Particles */}
      {showParticles && (
        <points
          ref={particlesRef}
          geometry={particleState.geometry}
          material={particlesMaterial}
        />
      )}
    </group>
  )
}

export const ArcaneVioletArrow = ArcaneEmberArrow

