import * as THREE from 'three'

/**
 * Procedural generation for an asymmetrical, fluid curved metallic form.
 * Constructs an interconnected architectural ribbon with variable sweep and organic curvature.
 */
export function createAsymmetricalRibbonCurve(): THREE.CatmullRomCurve3 {
  const points = [
    new THREE.Vector3(-1.4, -0.9, 0.4),
    new THREE.Vector3(-0.9, 0.8, -0.6),
    new THREE.Vector3(0.2, 1.4, 0.5),
    new THREE.Vector3(1.1, 0.6, -0.4),
    new THREE.Vector3(1.5, -0.5, 0.7),
    new THREE.Vector3(0.6, -1.3, -0.5),
    new THREE.Vector3(-0.5, -0.8, 0.6),
    new THREE.Vector3(-1.1, 0.3, -0.2),
  ]

  return new THREE.CatmullRomCurve3(points, true, 'centripetal', 0.5)
}

export function createSecondaryRibbonCurve(): THREE.CatmullRomCurve3 {
  const points = [
    new THREE.Vector3(0.8, -1.2, 0.6),
    new THREE.Vector3(-0.6, -0.7, -0.8),
    new THREE.Vector3(-1.3, 0.5, 0.3),
    new THREE.Vector3(-0.4, 1.3, -0.4),
    new THREE.Vector3(0.9, 0.9, 0.5),
    new THREE.Vector3(1.4, -0.2, -0.6),
  ]

  return new THREE.CatmullRomCurve3(points, true, 'catmullrom', 0.5)
}
