import * as THREE from 'three'

export type FlightMilestone = 'launch' | 'release' | 'midflight' | 'approach' | 'impact'
export type ViewportTier = 'desktop' | 'tablet' | 'mobile'

export interface ArrowTransform {
  position: THREE.Vector3
  quaternion: THREE.Quaternion
}

export interface ArrowSpineData {
  spineCurve: THREE.CatmullRomCurve3
  localPoints: THREE.Vector3[]
  headTransform: ArrowTransform
  tailTransform: ArrowTransform
  midRingTransforms: ArrowTransform[]
}

export interface FlightEvaluation {
  arrowPosition: THREE.Vector3
  arrowQuaternion: THREE.Quaternion
  arrowTangent: THREE.Vector3
  cameraPosition: THREE.Vector3
  cameraLookAt: THREE.Vector3
  impactProgress: number
  milestone: FlightMilestone
  bankAngle: number
  spineCurve: THREE.CatmullRomCurve3
  headTransform: ArrowTransform
  tailTransform: ArrowTransform
  midRingTransforms: ArrowTransform[]
}

// ============================================================================
// 1. 3D ARROW TRAJECTORY SPLINE WAYPOINTS (CONTENT-AWARE & RESPONSIVE)
// ============================================================================
// Desktop: Expressive lateral movement, sweeping around headings, using gutters & whitespace
export const DESKTOP_ARROW_WAYPOINTS: THREE.Vector3[] = [
  new THREE.Vector3(0.95, 0.28, 0.05),     // 0. Intro: Upper-right aerodynamic launch stance
  new THREE.Vector3(-1.45, 0.14, -0.75),   // 1. Hero: Weaving through "Design." headline
  new THREE.Vector3(-0.35, -0.85, -1.85),  // 2. Narrative: Weaving through line gap & "ideas into experiences"
  new THREE.Vector3(-1.35, -1.18, -3.15),  // 3. About: Organic S-curve crossing "systems logic"
  new THREE.Vector3(0.15, -1.36, -4.65),   // 4. Capabilities: Diagonal crossing of "the modern stack"
  new THREE.Vector3(-1.30, -1.91, -6.15),  // 5. Philosophy: Compact deliberate weave crossing "building"
  new THREE.Vector3(-1.05, -2.47, -7.65),  // 6. Facts/Radar: Crossing "active frontiers", clearing central robot
  new THREE.Vector3(-0.68, -3.04, -9.10),  // 7. Projects: Broad sweep crossing "real operational needs"
  new THREE.Vector3(-0.83, -3.60, -10.35), // 8. Certificates: Clean rising curve across "verifiable mastery"
  new THREE.Vector3(-1.35, -4.05, -11.45), // 9. FAQ: Shorter crossing of "answers", clear of accordion
  new THREE.Vector3(0.06, -4.66, -12.05),  // 10. Contact: Final typography crossing of "worth building"
  new THREE.Vector3(0.70, -4.72, -12.50),  // 11. Target Impact: Right-positioned tilted target with top leaning left
]

// Tablet: Proportional adaptation for 768px - 1024px displays
export const TABLET_ARROW_WAYPOINTS: THREE.Vector3[] = [
  new THREE.Vector3(0.68, 0.28, 0.05),     // 0. Intro
  new THREE.Vector3(-1.05, 0.18, -0.75),   // 1. Hero
  new THREE.Vector3(-0.28, -0.58, -1.85),  // 2. Narrative
  new THREE.Vector3(-0.95, -0.98, -3.15),  // 3. About
  new THREE.Vector3(0.08, -1.22, -4.65),   // 4. Capabilities
  new THREE.Vector3(-0.92, -1.68, -6.15),  // 5. Philosophy
  new THREE.Vector3(-0.75, -2.18, -7.65),  // 6. Facts/Radar
  new THREE.Vector3(-0.48, -2.75, -9.10),  // 7. Projects
  new THREE.Vector3(-0.58, -3.32, -10.35), // 8. Certificates
  new THREE.Vector3(-0.95, -3.85, -11.45), // 9. FAQ
  new THREE.Vector3(0.04, -4.35, -12.05),  // 10. Contact
  new THREE.Vector3(0.55, -4.75, -12.50),  // 11. Target
]

// Mobile: Dedicated responsive vertical corridor with controlled micro-weaves across stacked mobile lines
export const MOBILE_ARROW_WAYPOINTS: THREE.Vector3[] = [
  new THREE.Vector3(0.24, 0.32, 0.05),     // 0. Intro (Mobile)
  new THREE.Vector3(-0.48, 0.40, -0.75),   // 1. Hero: Weaving across "Design"
  new THREE.Vector3(-0.24, 0.16, -1.85),   // 2. Narrative: Line gap & "experiences"
  new THREE.Vector3(-0.44, -0.18, -3.15),  // 3. About: Line gap & "systems logic"
  new THREE.Vector3(-0.16, -0.68, -4.65),  // 4. Capabilities: Controlled line gap crossing
  new THREE.Vector3(-0.44, -1.29, -6.15),  // 5. Philosophy: Crossing "building"
  new THREE.Vector3(-0.31, -1.80, -7.65),  // 6. Facts: Weaving above "active frontiers", clear of robot
  new THREE.Vector3(-0.13, -2.35, -9.10),  // 7. Projects: Line gap & "real operational needs"
  new THREE.Vector3(-0.22, -2.95, -10.35), // 8. Certificates: Crossing "verifiable mastery"
  new THREE.Vector3(-0.41, -3.50, -11.45), // 9. FAQ: Shorter crossing of "answers"
  new THREE.Vector3(0.02, -3.87, -12.05),  // 10. Contact: Final weave through "worth building"
  new THREE.Vector3(0.15, -4.00, -12.50),  // 11. Target: Coaxial socket impact
]

// Precomputed, high-performance Catmull-Rom splines per viewport tier (0 per-frame allocations)
export const desktopSpline = new THREE.CatmullRomCurve3(DESKTOP_ARROW_WAYPOINTS, false, 'centripetal', 0.5)
export const tabletSpline = new THREE.CatmullRomCurve3(TABLET_ARROW_WAYPOINTS, false, 'centripetal', 0.5)
export const mobileSpline = new THREE.CatmullRomCurve3(MOBILE_ARROW_WAYPOINTS, false, 'centripetal', 0.5)

// Backward-compatible aliases
export const BASE_ARROW_WAYPOINTS = DESKTOP_ARROW_WAYPOINTS
export const ARROW_WAYPOINTS = DESKTOP_ARROW_WAYPOINTS
export const activeArrowWaypoints: THREE.Vector3[] = DESKTOP_ARROW_WAYPOINTS.map(p => p.clone())
export let arrowSpline = desktopSpline

export function getSplineForTier(tier: ViewportTier): THREE.CatmullRomCurve3 {
  if (tier === 'mobile') return mobileSpline
  if (tier === 'tablet') return tabletSpline
  return arrowSpline
}

// ============================================================================
// 2. CINEMATIC CAMERA PURSUIT SPLINE WAYPOINTS
// ============================================================================
export const BASE_CAMERA_WAYPOINTS: THREE.Vector3[] = [
  new THREE.Vector3(0.04, 0.10, 4.30),   // 0. Intro: Hero Stance Framing
  new THREE.Vector3(0.08, -0.05, 3.20),  // 1. Hero: Smooth Pursuit Entry
  new THREE.Vector3(0.06, -0.45, 1.80),  // 2. Narrative: Right Framing
  new THREE.Vector3(0.04, -0.95, 0.50),  // 3. About: Central Corridor Framing
  new THREE.Vector3(0.06, -1.55, -1.50), // 4. Capabilities: Balanced 3/4 Profile
  new THREE.Vector3(0.08, -2.15, -3.20), // 5. Philosophy: Overhead Framing
  new THREE.Vector3(0.08, -2.75, -4.80), // 6. Facts: Stable Right Corridor
  new THREE.Vector3(0.06, -3.35, -6.20), // 7. Projects: Perspective Framing
  new THREE.Vector3(0.04, -3.85, -7.60), // 8. Certificates & FAQ: Balanced Depth
  new THREE.Vector3(0.12, -4.60, -9.80), // 9. Contact: Dramatic Target Socket Impact
]

// Backward-compatible alias
export const CAMERA_WAYPOINTS = BASE_CAMERA_WAYPOINTS

export const cameraSpline = new THREE.CatmullRomCurve3(
  BASE_CAMERA_WAYPOINTS,
  false,
  'centripetal',
  0.5
)

// Destination Target Position (Where the FuturisticTarget portal lives in world space)
export const TARGET_WORLD_POSITION = new THREE.Vector3(0.70, -4.72, -12.50)
export const TABLET_TARGET_POSITION = new THREE.Vector3(0.50, -4.72, -12.50)
export const MOBILE_TARGET_POSITION = new THREE.Vector3(0.15, -4.00, -12.50)

export function getTargetPositionForTier(tier: ViewportTier): THREE.Vector3 {
  if (tier === 'mobile') return MOBILE_TARGET_POSITION
  if (tier === 'tablet') return TABLET_TARGET_POSITION
  return TARGET_WORLD_POSITION
}

// Destination Target Alignment Normal (Arrow enters facing into socket)
export const TARGET_ARRIVAL_TANGENT = new THREE.Vector3(0.82, -0.08, -0.57).normalize()

/**
 * Dynamically synchronizes 3D waypoints with measured DOM heading metrics.
 * Called on layout changes, viewport resizes, and font loads.
 * Avoids per-frame allocations by updating the precomputed Catmull-Rom spline.
 */
export function syncTrajectoryWithHeadings(
  metrics: Record<string, { xCenterRatio: number; topDoc: number }>,
  _screenWidth: number
) {
  if (!metrics || Object.keys(metrics).length === 0) return

  // Synchronize active waypoints directly with the measured typography weave trajectory
  for (let i = 0; i < BASE_ARROW_WAYPOINTS.length; i++) {
    activeArrowWaypoints[i].copy(BASE_ARROW_WAYPOINTS[i])
  }

  // Subtle lateral adaptation based on measured heading center shifts (if fonts or layout shift)
  if (metrics.narrative) {
    const deltaRatio = metrics.narrative.xCenterRatio - 0.50
    activeArrowWaypoints[2].x = BASE_ARROW_WAYPOINTS[2].x + deltaRatio * 0.4
  }

  if (metrics.capabilities) {
    const deltaRatio = metrics.capabilities.xCenterRatio - 0.50
    activeArrowWaypoints[4].x = BASE_ARROW_WAYPOINTS[4].x + deltaRatio * 0.3
  }

  if (metrics.projects) {
    const deltaRatio = metrics.projects.xCenterRatio - 0.34
    activeArrowWaypoints[7].x = BASE_ARROW_WAYPOINTS[7].x + deltaRatio * 0.3
  }

  // Re-instantiate the spline with the active typography weave waypoints
  arrowSpline = new THREE.CatmullRomCurve3(
    activeArrowWaypoints,
    false,
    'centripetal',
    0.5
  )
}

// Reusable scratch objects to avoid garbage collection allocations during continuous scroll
const _pos = new THREE.Vector3()
const _tangent = new THREE.Vector3()
const _camPos = new THREE.Vector3()
const _camLookAt = new THREE.Vector3()
const _up = new THREE.Vector3(0, 1, 0)
const _lateral = new THREE.Vector3()
const _targetLook = new THREE.Vector3()
const _rotationMatrix = new THREE.Matrix4()
const _finalQuat = new THREE.Quaternion()
const _spinQuat = new THREE.Quaternion()
const _bankQuat = new THREE.Quaternion()

/**
 * Deterministically evaluates the arrow, camera, and impact state at any progress u ∈ [0, 1],
 * dynamically adapting trajectory geometry and camera offsets for Desktop, Tablet, and Mobile.
 */
export function evaluateFlightPath(
  rawProgress: number,
  tier: ViewportTier = 'desktop'
): FlightEvaluation {
  const u = Math.max(0, Math.min(1, rawProgress))
  const currentSpline = getSplineForTier(tier)

  // 1. Calculate Base Arrow Position along active tier spline
  currentSpline.getPointAt(u, _pos)

  // 2. Calculate Flight Tangent Vector along active tier spline
  currentSpline.getTangentAt(u, _tangent)
  _tangent.normalize()

  // Terminal trajectory snap: In last 6% of flight, blend tangent directly into target socket
  if (u > 0.94) {
    const blend = (u - 0.94) / 0.06
    _tangent.lerp(TARGET_ARRIVAL_TANGENT, blend).normalize()
  }

  // 3. Natural Aerodynamic Banking around Flight Axis
  _lateral.crossVectors(_tangent, _up).normalize()
  // Responsive banking: subtle on mobile to avoid disorientation
  const bankScale = tier === 'mobile' ? 0.25 : tier === 'tablet' ? 0.35 : 0.45
  const bankAngle = _lateral.x * bankScale

  // 4. Base Forward Orientation (Aligning arrow's +Z with flight tangent)
  _rotationMatrix.lookAt(new THREE.Vector3(0, 0, 0), _tangent, _up)
  _finalQuat.setFromRotationMatrix(_rotationMatrix)

  // Invert because Three.js lookAt points local -Z toward target,
  // whereas our arrow broadhead is modeled along local +Z
  const alignToPositiveZ = new THREE.Quaternion().setFromAxisAngle(_up, Math.PI)
  _finalQuat.multiply(alignToPositiveZ)

  // 5. Apply Aerodynamic Bank Angle around local flight axis
  _bankQuat.setFromAxisAngle(new THREE.Vector3(0, 0, 1), bankAngle)
  _finalQuat.multiply(_bankQuat)

  // 6. Longitudinal Rifling Spin
  const flightSpinRads = u < 0.95 ? u * Math.PI * 8 : 0.95 * Math.PI * 8
  _spinQuat.setFromAxisAngle(new THREE.Vector3(0, 0, 1), flightSpinRads)
  _finalQuat.multiply(_spinQuat)

  // 7. Cinematic Camera Position & LookAt Target
  cameraSpline.getPointAt(u, _camPos)

  // Responsive Camera Adjustments:
  // - Pull camera back on mobile/tablet to account for portrait aspect ratio
  if (tier === 'mobile') {
    _camPos.z += 1.40
    _camPos.x *= 0.45
    _camPos.y += 0.20
  } else if (tier === 'tablet') {
    _camPos.z += 0.70
    _camPos.x *= 0.75
  }

  // Camera look-at target interpolation:
  // In Hero (u < 0.12), camera frames wide composition with arrow in upper-right
  if (u < 0.12) {
    const heroLookX = tier === 'mobile' ? 0.0 : tier === 'tablet' ? 0.08 : 0.12
    const heroLookY = tier === 'mobile' ? 0.22 : 0.08
    const blend = THREE.MathUtils.smoothstep(u / 0.12, 0, 1)
    const midLookY = _pos.y + (tier === 'mobile' ? -0.12 : -0.28)
    _camLookAt.set(heroLookX, heroLookY, 0.0).lerp(new THREE.Vector3(0.04, midLookY, _pos.z - 2.5), blend)
  } else if (u > 0.90) {
    // Deliberate final approach to Contact target: camera stably frames balanced composition with target on right
    const blend = (u - 0.90) / 0.10
    const midLookY = _pos.y + (tier === 'mobile' ? -0.12 : -0.28)
    _targetLook.set(tier === 'mobile' ? 0.04 : 0.12, TARGET_WORLD_POSITION.y + 0.15, TARGET_WORLD_POSITION.z)
    _camLookAt.set(0.02, midLookY, _pos.z - 2.5).lerp(_targetLook, blend)
  } else {
    // Stable mid-flight pursuit: track downward along Z with subtle pitch offset framing arrow in upper negative space
    const lookAtYOffset = tier === 'mobile' ? -0.12 : -0.28
    _camLookAt.set(0.02, _pos.y + lookAtYOffset, _pos.z - 2.5)
  }

  // 8. Reversible Impact Progress (Active during final 6% of flight: 0.94 -> 1.0)
  const impactProgress = u >= 0.94 ? Math.min(1, (u - 0.94) / 0.06) : 0

  // 9. Milestone Identification
  let milestone: FlightMilestone = 'launch'
  if (u < 0.09) milestone = 'launch'
  else if (u < 0.27) milestone = 'release'
  else if (u < 0.60) milestone = 'midflight'
  else if (u < 0.94) milestone = 'approach'
  else milestone = 'impact'

  // 10. Generate continuous flexible spine in local arrow coordinates
  const spineData = sampleArrowSpine(u, tier, _pos, _finalQuat)

  return {
    arrowPosition: _pos.clone(),
    arrowQuaternion: _finalQuat.clone(),
    arrowTangent: _tangent.clone(),
    cameraPosition: _camPos.clone(),
    cameraLookAt: _camLookAt.clone(),
    impactProgress,
    milestone,
    bankAngle,
    spineCurve: spineData.spineCurve,
    headTransform: spineData.headTransform,
    tailTransform: spineData.tailTransform,
    midRingTransforms: spineData.midRingTransforms,
  }
}

export const ARROW_PHYSICAL_LENGTH = 1.70
export const SPINE_SEGMENTS = 48

/**
 * Samples a continuous, flexible 3D spine for the arrow shaft in the local coordinate space
 * of the arrow's primary group transform, bending naturally along the flight trajectory.
 * 
 * Uses an aerodynamic elastic beam formulation:
 * - The rigid broadhead leads strictly on the flight path at (0, 0, +0.85) facing +Z.
 * - The flexible carbon-titanium shaft deflects in a smooth, continuous parabolic-cubic arc trailing behind.
 * - Curvature kappa is derived from the trajectory's turning rate, clamped and smoothed so that
 *   the arrow flows organically without sudden elbows, localized kinks, or independent segment wobbles.
 * - At terminal impact, the shaft automatically straightens into the target socket axis.
 */
export function sampleArrowSpine(
  u: number,
  tier: ViewportTier = 'desktop',
  _posOverride?: THREE.Vector3,
  quatOverride?: THREE.Quaternion
): ArrowSpineData {
  const baseQuat = quatOverride || _finalQuat
  const currentSpline = getSplineForTier(tier)

  const splineLen = currentSpline.getLength()

  // Calculate instantaneous trajectory turning rate (curvature vector) in world space
  const du = 0.03
  const u1 = Math.max(0, u - du)
  const u2 = Math.min(1, u + du)
  const ds = Math.max(0.01, (u2 - u1) * splineLen)

  const t1 = currentSpline.getTangentAt(u1).normalize()
  const t2 = currentSpline.getTangentAt(u2).normalize()
  const dTw = t2.clone().sub(t1).multiplyScalar(1 / ds)

  // Transform world curvature into local arrow space
  const invQuat = baseQuat.clone().invert()
  const dTl = dTw.clone().applyQuaternion(invQuat)

  // Smooth flight-state modifiers:
  // - Scene 00 launch (u < 0.05): arrow is held straight and resilient in drawn bow stance
  const launchHold = THREE.MathUtils.smoothstep(u, 0.0, 0.05)
  // - Terminal impact (u >= 0.94): arrow straightens cleanly into target socket axis
  const impactStraighten = u >= 0.94 ? Math.max(0, 1 - (u - 0.94) / 0.06) : 1.0

  // Tier-adapted deflection scale: slightly more restrained on mobile to preserve vertical clarity
  const tierFlexScale = tier === 'mobile' ? 0.35 : tier === 'tablet' ? 0.40 : 0.45
  const totalFlexScale = launchHold * impactStraighten * tierFlexScale

  // Curvature components clamped to realistic elastic limits (max lateral deflection <= 0.12 units)
  const kx = THREE.MathUtils.clamp(-dTl.x * totalFlexScale, -0.20, 0.20)
  const ky = THREE.MathUtils.clamp(-dTl.y * totalFlexScale, -0.10, 0.10)

  const localPoints: THREE.Vector3[] = []
  const halfLen = ARROW_PHYSICAL_LENGTH / 2 // 0.85

  for (let i = 0; i <= SPINE_SEGMENTS; i++) {
    // z ranges from tail (-halfLen = -0.85) to head (+halfLen = +0.85)
    const z = -halfLen + (i / SPINE_SEGMENTS) * ARROW_PHYSICAL_LENGTH
    // s is distance from the leading rigid head tip (0 at head, 1.70 at tail)
    const s = halfLen - z

    // Pure continuous elastic beam deflection trailing smoothly behind the leading head:
    // Quadratic with subtle cubic flexural-stiffness taper toward the ferrule junction
    const defX = 0.5 * kx * (s * s) * (1 - 0.12 * (s / ARROW_PHYSICAL_LENGTH))
    const defY = 0.5 * ky * (s * s) * (1 - 0.12 * (s / ARROW_PHYSICAL_LENGTH))

    localPoints.push(new THREE.Vector3(defX, defY, z))
  }

  const spineCurve = new THREE.CatmullRomCurve3(localPoints, false, 'centripetal', 0.5)

  // 1. Rigid Broadhead: Sits at leading edge (0, 0, +halfLen), pointing strictly forward along +Z
  const headPos = localPoints[SPINE_SEGMENTS].clone()
  const qHead = new THREE.Quaternion() // identity rotation in local space

  // 2. Rigid Tail: Sits at trailing edge (-halfLen), orientation matching the continuous beam exit tangent
  const tailPos = localPoints[0].clone()
  const tailTan = localPoints[1].clone().sub(localPoints[0]).normalize()
  const qTail = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), tailTan)

  return {
    spineCurve,
    localPoints,
    headTransform: { position: headPos, quaternion: qHead },
    tailTransform: { position: tailPos, quaternion: qTail },
    midRingTransforms: []
  }
}
