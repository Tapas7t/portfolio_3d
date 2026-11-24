import * as THREE from 'three'

export type FlightMilestone = 'launch' | 'release' | 'midflight' | 'approach' | 'impact'

export interface FlightEvaluation {
  arrowPosition: THREE.Vector3
  arrowQuaternion: THREE.Quaternion
  arrowTangent: THREE.Vector3
  cameraPosition: THREE.Vector3
  cameraLookAt: THREE.Vector3
  impactProgress: number
  milestone: FlightMilestone
  bankAngle: number
}

// ============================================================================
// 1. 3D ARROW TRAJECTORY SPLINE WAYPOINTS
// ============================================================================
// Traversing real 3D space:
// Milestone 1 (Hero): Launch stance in upper right foreground
// Milestone 2 (Narrative/Release): Shoots down & left past the narrative
// Milestone 3 (About/Mid-Flight): Sweeping curve through right mid-depth
// Milestone 4 (Projects/Approach): Swoops center-left, aligning with destination
// Milestone 5 (Contact/Impact): Seats directly into the FuturisticTarget socket
export const ARROW_WAYPOINTS: THREE.Vector3[] = [
  new THREE.Vector3(0.35, 0.05, 0.2),    // 0.00: Hero Launch Stance
  new THREE.Vector3(0.15, -0.25, -0.8),  // 0.12: Initial Forward Acceleration
  new THREE.Vector3(-0.35, -0.85, -2.4), // 0.25: Milestone 2: Release & Left Bank
  new THREE.Vector3(0.10, -1.45, -4.0),  // 0.40: Transition to Right Sweeping Arc
  new THREE.Vector3(0.60, -2.20, -5.8),  // 0.55: Milestone 3: Mid-Flight Deep Arc
  new THREE.Vector3(0.15, -3.10, -7.8),  // 0.70: Entering Approach Corridor
  new THREE.Vector3(-0.25, -4.10, -9.8), // 0.85: Milestone 4: Terminal Target Alignment
  new THREE.Vector3(-0.08, -4.75, -11.2),// 0.94: Final Pre-Impact Glide
  new THREE.Vector3(0.0, -5.20, -12.5),  // 1.00: Milestone 5: Target Socket Impact
]

// Precomputed Centripetal Catmull-Rom Spline for the Arrow (prevents overshoot & loops)
export const arrowSpline = new THREE.CatmullRomCurve3(
  ARROW_WAYPOINTS,
  false,
  'centripetal',
  0.5
)

// ============================================================================
// 2. CINEMATIC CAMERA PURSUIT SPLINE WAYPOINTS
// ============================================================================
export const CAMERA_WAYPOINTS: THREE.Vector3[] = [
  new THREE.Vector3(0.35, 0.12, 4.4),   // 0.00: Hero Stance Framing
  new THREE.Vector3(0.05, -0.15, 2.6),  // 0.15: Transition to Pursuit
  new THREE.Vector3(-0.85, -0.65, 0.6), // 0.30: Tight Pursuit behind Arrow Left Bank
  new THREE.Vector3(1.45, -1.75, -2.8), // 0.55: Dynamic 3/4 Side Profile (Mid-Flight Arc)
  new THREE.Vector3(-1.10, -3.40, -6.5),// 0.80: Establishing Shot of Incoming Arrow & Target
  new THREE.Vector3(1.20, -4.40, -9.6), // 1.00: Dramatic Impact Framing
]

export const cameraSpline = new THREE.CatmullRomCurve3(
  CAMERA_WAYPOINTS,
  false,
  'centripetal',
  0.5
)

// Destination Target Position (Where the FuturisticTarget portal lives in world space)
export const TARGET_WORLD_POSITION = new THREE.Vector3(0.0, -5.20, -12.5)

// Destination Target Alignment Normal (Arrow enters facing directly down -Z)
export const TARGET_ARRIVAL_TANGENT = new THREE.Vector3(0.0, -0.28, -0.96).normalize()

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
 * Deterministically evaluates the arrow, camera, and impact state at any progress u ∈ [0, 1].
 * 100% reversible, continuous, and memory-efficient.
 */
export function evaluateFlightPath(rawProgress: number): FlightEvaluation {
  const u = Math.max(0, Math.min(1, rawProgress))

  // 1. Calculate Arrow Position along Spline
  arrowSpline.getPointAt(u, _pos)

  // 2. Calculate Flight Tangent Vector
  arrowSpline.getTangentAt(u, _tangent)
  _tangent.normalize()

  // Terminal trajectory snap: As u approaches 1.0 (last 6%), smoothly blend
  // the tangent into the target's normal vector to guarantee perfect broadhead seating
  if (u > 0.94) {
    const blend = (u - 0.94) / 0.06
    _tangent.lerp(TARGET_ARRIVAL_TANGENT, blend).normalize()
  }

  // 3. Natural Aerodynamic Banking around Flight Axis
  // Lateral curvature is cross product of tangent and world UP
  _lateral.crossVectors(_tangent, _up).normalize()
  // Banking angle proportional to lateral acceleration
  const bankAngle = _lateral.x * 0.45

  // 4. Base Forward Orientation (Aligning arrow's +Z with flight tangent)
  // Arrow model points along +Z in local coordinates
  _rotationMatrix.lookAt(new THREE.Vector3(0, 0, 0), _tangent, _up)
  _finalQuat.setFromRotationMatrix(_rotationMatrix)

  // Invert because Three.js lookAt points local -Z toward target,
  // whereas our arrow broadhead is modeled along local +Z
  const alignToPositiveZ = new THREE.Quaternion().setFromAxisAngle(_up, Math.PI)
  _finalQuat.multiply(alignToPositiveZ)

  // 5. Apply Aerodynamic Bank Angle around local flight axis
  _bankQuat.setFromAxisAngle(new THREE.Vector3(0, 0, 1), bankAngle)
  _finalQuat.multiply(_bankQuat)

  // 6. Longitudinal Rifling Spin (Arrow spins smoothly as it cuts through the air)
  // Only spins while in flight (damped at launch and locked at impact)
  const flightSpinRads = u < 0.95 ? u * Math.PI * 8 : (0.95 * Math.PI * 8)
  _spinQuat.setFromAxisAngle(new THREE.Vector3(0, 0, 1), flightSpinRads)
  _finalQuat.multiply(_spinQuat)

  // 7. Cinematic Camera Position & LookAt Target
  cameraSpline.getPointAt(u, _camPos)

  // Camera looks primarily at the arrow, with subtle leading bias towards the target
  _targetLook.copy(TARGET_WORLD_POSITION)
  _camLookAt.copy(_pos).lerp(_targetLook, u * 0.35)

  // 8. Reversible Impact Progress (Active during final 6% of flight: 0.94 -> 1.0)
  const impactProgress = u >= 0.94 ? Math.min(1, (u - 0.94) / 0.06) : 0

  // 9. Milestone Identification
  let milestone: FlightMilestone = 'launch'
  if (u < 0.15) milestone = 'launch'
  else if (u < 0.40) milestone = 'release'
  else if (u < 0.70) milestone = 'midflight'
  else if (u < 0.94) milestone = 'approach'
  else milestone = 'impact'

  return {
    arrowPosition: _pos.clone(),
    arrowQuaternion: _finalQuat.clone(),
    arrowTangent: _tangent.clone(),
    cameraPosition: _camPos.clone(),
    cameraLookAt: _camLookAt.clone(),
    impactProgress,
    milestone,
    bankAngle,
  }
}
