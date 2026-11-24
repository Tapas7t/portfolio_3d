import { useMemo } from 'react'
import * as THREE from 'three'
import {
  evaluateFlightPath,
  arrowSpline,
  cameraSpline,
  TARGET_WORLD_POSITION,
  type FlightEvaluation,
  type FlightMilestone,
} from './flightTrajectory'

export interface UseArrowFlightPathReturn {
  evaluate: (progress: number) => FlightEvaluation
  splinePoints: THREE.Vector3[]
  cameraPoints: THREE.Vector3[]
  targetPosition: THREE.Vector3
  milestones: {
    launch: number
    release: number
    midflight: number
    approach: number
    impact: number
  }
}

/**
 * useArrowFlightPath
 * 
 * Reusable 3D flight trajectory hook.
 * Encapsulates the mathematical Catmull-Rom spline calculations,
 * deterministic camera tracking, and milestone definitions.
 */
export function useArrowFlightPath(): UseArrowFlightPathReturn {
  // Pre-generate trajectory visual curve points (for debug or spline line rendering)
  const splinePoints = useMemo(() => {
    return arrowSpline.getPoints(120)
  }, [])

  const cameraPoints = useMemo(() => {
    return cameraSpline.getPoints(80)
  }, [])

  const milestones = useMemo(
    () => ({
      launch: 0.0,
      release: 0.25,
      midflight: 0.55,
      approach: 0.82,
      impact: 1.0,
    }),
    []
  )

  return {
    evaluate: evaluateFlightPath,
    splinePoints,
    cameraPoints,
    targetPosition: TARGET_WORLD_POSITION,
    milestones,
  }
}

export type { FlightEvaluation, FlightMilestone }
