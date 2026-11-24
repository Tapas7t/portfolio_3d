import React, { useState, useRef, useEffect, Suspense, useMemo } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Line } from '@react-three/drei'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import {
  X,
  Play,
  Pause,
  RotateCcw,
  Camera,
  Compass,
  Gauge,
  Navigation,
} from 'lucide-react'
import { MetallicArrow } from './MetallicArrow'
import { FuturisticTarget } from '../target/FuturisticTarget'
import { useArrowFlightPath, type FlightMilestone } from './useArrowFlightPath'

interface FlightJourneyPreviewModalProps {
  isOpen: boolean
  onClose: () => void
}

type CameraMode = 'cinematic' | 'orbit'

/**
 * 3D Flight Scene Renderer
 */
interface FlightSceneProps {
  progress: number
  cameraMode: CameraMode
  showSpline: boolean
}

const FlightScene: React.FC<FlightSceneProps> = ({ progress, cameraMode, showSpline }) => {
  const { evaluate, splinePoints, targetPosition } = useArrowFlightPath()
  const arrowGroupRef = useRef<THREE.Group>(null)
  const orbitRef = useRef<OrbitControlsImpl>(null)

  // Current flight evaluation state at scrub progress
  const evalData = useMemo(() => evaluate(progress), [evaluate, progress])

  useFrame((state) => {
    if (arrowGroupRef.current) {
      arrowGroupRef.current.position.copy(evalData.arrowPosition)
      arrowGroupRef.current.quaternion.copy(evalData.arrowQuaternion)
    }

    if (cameraMode === 'cinematic') {
      state.camera.position.lerp(evalData.cameraPosition, 0.15)
      state.camera.lookAt(evalData.cameraLookAt)
    }
  })

  return (
    <>
      {cameraMode === 'orbit' && (
        <OrbitControls
          ref={orbitRef}
          enableDamping
          dampingFactor={0.06}
          minDistance={1.0}
          maxDistance={25.0}
        />
      )}

      {/* Trajectory Lighting Rig following scene depth */}
      <ambientLight intensity={0.65} />
      <directionalLight position={[6, 8, 4]} intensity={2.2} color="#FFFFFF" />
      <directionalLight position={[-6, -4, -8]} intensity={1.2} color="#858187" />
      <pointLight position={[2, -2, -3]} intensity={2.0} color="#581526" distance={10} />
      <pointLight position={[0, -5.0, -11.0]} intensity={3.5} color="#E8305A" distance={8} />

      {/* 1. The 3D Trajectory Spline Line */}
      {showSpline && (
        <Line
          points={splinePoints}
          color="#851C34"
          lineWidth={2.5}
          dashed={false}
          transparent
          opacity={0.7}
        />
      )}

      {/* 2. The 3D Metallic Arrow in Flight */}
      <group ref={arrowGroupRef}>
        <MetallicArrow scale={0.82} />
      </group>

      {/* 3. The Futuristic Target at Terminal Milestone */}
      <group position={targetPosition.toArray()} rotation={[0.28, 0, 0]}>
        <FuturisticTarget
          scale={1.2}
          impactProgress={evalData.impactProgress}
          idleRotation={progress < 0.94}
        />
      </group>
    </>
  )
}

/**
 * Stage 3: FlightJourneyPreviewModal
 * 
 * Interactive studio for scrubbing, playing, and testing the 3D Arrow Flight Controller:
 * - 5 Distinct Flight Milestones
 * - Continuous deterministic progress scrubbing (0.00 to 1.00)
 * - Cinematic pursuit camera vs Free Orbit camera
 * - Reversible impact synchronization with the FuturisticTarget
 */
export const FlightJourneyPreviewModal: React.FC<FlightJourneyPreviewModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [progress, setProgress] = useState(0.0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(0.2) // Speed: duration ~5s for full flight
  const [cameraMode, setCameraMode] = useState<CameraMode>('cinematic')
  const [showSpline, setShowSpline] = useState(true)

  const { evaluate, milestones } = useArrowFlightPath()
  const animFrameRef = useRef<number | null>(null)
  const lastTimeRef = useRef<number>(performance.now())

  // ESC key listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  // Play/Pause loop animation
  useEffect(() => {
    if (!isPlaying) {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current)
      return
    }

    lastTimeRef.current = performance.now()

    const loop = (now: number) => {
      const delta = (now - lastTimeRef.current) / 1000
      lastTimeRef.current = now

      setProgress((prev) => {
        const next = prev + delta * playbackSpeed
        if (next >= 1.0) {
          setIsPlaying(false)
          return 1.0
        }
        return next
      })

      animFrameRef.current = requestAnimationFrame(loop)
    }

    animFrameRef.current = requestAnimationFrame(loop)
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current)
    }
  }, [isPlaying, playbackSpeed])

  if (!isOpen) return null

  const currentEval = evaluate(progress)

  const milestoneLabels: { id: FlightMilestone; label: string; u: number }[] = [
    { id: 'launch', label: '1. Launch', u: milestones.launch },
    { id: 'release', label: '2. Release', u: milestones.release },
    { id: 'midflight', label: '3. Mid-Flight', u: milestones.midflight },
    { id: 'approach', label: '4. Approach', u: milestones.approach },
    { id: 'impact', label: '5. Impact', u: milestones.impact },
  ]

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#100E10]/95 backdrop-blur-md animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="3D Arrow Flight Controller Inspector"
    >
      {/* Container Card */}
      <div className="relative w-full max-w-6xl h-[92vh] max-h-[880px] bg-[#161318] border border-[#350D19]/80 rounded-2xl overflow-hidden flex flex-col shadow-2xl shadow-[#100E10]">
        {/* Header Bar */}
        <div className="flex items-center justify-between px-5 sm:px-8 py-3.5 border-b border-[#350D19]/60 bg-[#100E10]/80">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#581526] animate-pulse" />
            <div>
              <h2 className="font-serif text-lg sm:text-xl text-[#F7F5F2] font-normal tracking-wide">
                3D Arrow Flight Controller <span className="text-xs font-mono text-[#858187] uppercase tracking-widest sm:inline hidden">/ Stage 3 Trajectory</span>
              </h2>
              <p className="text-[11px] font-mono text-[#858187]">
                [ STAGE 3 ARTIFACT ] Real 3D Catmull-Rom spline • Tangent alignment • Reversible impact
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg border border-[#350D19] bg-[#100E10] text-[#E8E6E4] hover:text-[#FFFFFF] hover:border-[#581526] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#581526] cursor-pointer"
            aria-label="Close Inspector"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 3D Canvas Viewport */}
        <div className="relative flex-1 w-full h-full bg-gradient-to-b from-[#100E10] via-[#180A12] to-[#100E10] overflow-hidden">
          <Canvas
            dpr={[1, 1.75]}
            camera={{ position: [0.35, 0.15, 4.4], fov: 38 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            className="w-full h-full cursor-grab active:cursor-grabbing"
          >
            <Suspense fallback={null}>
              <FlightScene
                progress={progress}
                cameraMode={cameraMode}
                showSpline={showSpline}
              />
            </Suspense>
          </Canvas>

          {/* Top-Left: Milestone Jump Controls */}
          <div className="absolute top-4 left-4 flex flex-wrap gap-1.5 max-w-lg bg-[#100E10]/90 p-2 rounded-xl border border-[#350D19]/60 backdrop-blur-md">
            <span className="text-[10px] font-mono text-[#858187] uppercase tracking-wider px-2 py-1 flex items-center gap-1">
              <Navigation className="w-3 h-3 text-[#581526]" /> Milestone:
            </span>
            {milestoneLabels.map((m) => {
              const isActive = currentEval.milestone === m.id
              return (
                <button
                  key={m.id}
                  onClick={() => {
                    setIsPlaying(false)
                    setProgress(m.u)
                  }}
                  className={`px-2.5 py-1 text-xs font-mono rounded-lg transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#581526] text-white border border-[#721D32]'
                      : 'text-[#E8E6E4] hover:bg-[#1E1922] border border-transparent'
                  }`}
                >
                  {m.label}
                </button>
              )
            })}
          </div>

          {/* Top-Right: Camera Mode & Trajectory Toggles */}
          <div className="absolute top-4 right-4 flex items-center gap-2 bg-[#100E10]/90 p-1.5 rounded-xl border border-[#350D19]/60 backdrop-blur-md">
            <button
              onClick={() => setCameraMode(cameraMode === 'cinematic' ? 'orbit' : 'cinematic')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono transition-colors border cursor-pointer ${
                cameraMode === 'cinematic'
                  ? 'bg-[#581526]/30 text-white border-[#581526]'
                  : 'text-[#858187] border-[#350D19] hover:text-white'
              }`}
            >
              <Camera className="w-3.5 h-3.5 text-[#581526]" />
              <span>Camera: {cameraMode === 'cinematic' ? 'Pursuit' : 'Free Orbit'}</span>
            </button>

            <button
              onClick={() => setShowSpline(!showSpline)}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono transition-colors border cursor-pointer ${
                showSpline
                  ? 'bg-[#581526]/30 text-white border-[#581526]'
                  : 'text-[#858187] border-[#350D19] hover:text-white'
              }`}
            >
              <Compass className="w-3.5 h-3.5 text-[#581526]" />
              <span>Spline: {showSpline ? 'ON' : 'OFF'}</span>
            </button>
          </div>

          {/* Bottom Control Bar: Scrubber, Playback & Speed */}
          <div className="absolute bottom-4 left-4 right-4 max-w-2xl mx-auto flex flex-col gap-2.5 bg-[#100E10]/90 p-3 sm:p-4 rounded-xl border border-[#350D19]/70 backdrop-blur-md shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono bg-[#581526] hover:bg-[#721D32] text-white border border-[#721D32] transition-colors cursor-pointer"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-white" />
                      <span>Play Flight</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => {
                    setIsPlaying(false)
                    setProgress(0)
                  }}
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-mono text-[#858187] hover:text-white border border-[#350D19] hover:border-[#581526] transition-colors cursor-pointer"
                  title="Reset to Launch"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>

              {/* Speed Buttons */}
              <div className="flex items-center gap-1 bg-[#161318] p-1 rounded-lg border border-[#350D19]/50 text-[11px] font-mono">
                {[
                  { label: '0.5x', val: 0.1 },
                  { label: '1.0x', val: 0.2 },
                  { label: '2.0x', val: 0.4 },
                ].map((s) => (
                  <button
                    key={s.label}
                    onClick={() => setPlaybackSpeed(s.val)}
                    className={`px-2 py-0.5 rounded transition-colors cursor-pointer ${
                      playbackSpeed === s.val
                        ? 'bg-[#581526] text-white'
                        : 'text-[#858187] hover:text-white'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              <div className="font-mono text-xs text-[#E8E6E4]">
                Progress: <span className="text-[#581526] font-semibold">{(progress * 100).toFixed(1)}%</span>
              </div>
            </div>

            {/* Continuous Deterministic Flight Scrubber */}
            <div className="space-y-1">
              <input
                type="range"
                min="0"
                max="1"
                step="0.001"
                value={progress}
                onChange={(e) => {
                  setIsPlaying(false)
                  setProgress(parseFloat(e.target.value))
                }}
                className="w-full accent-[#581526] cursor-pointer h-2 bg-[#221B26] rounded-lg appearance-none"
              />
              <div className="flex justify-between text-[10px] font-mono text-[#858187]">
                <span>01. Launch (0%)</span>
                <span>02. Release (25%)</span>
                <span>03. Mid-Flight (55%)</span>
                <span>04. Approach (82%)</span>
                <span>05. Impact (100%)</span>
              </div>
            </div>
          </div>

          {/* Real-time Telemetry HUD Card (Bottom-Right on larger screens) */}
          <div className="absolute bottom-24 right-4 hidden lg:block max-w-xs bg-[#100E10]/90 p-3.5 rounded-xl border border-[#350D19]/60 backdrop-blur-md text-xs space-y-1.5">
            <div className="flex items-center gap-2 text-[#F7F5F2] font-mono text-[11px] font-semibold border-b border-[#350D19]/60 pb-1">
              <Gauge className="w-3.5 h-3.5 text-[#581526]" />
              <span>Flight Telemetry HUD</span>
            </div>
            <div className="font-mono text-[10px] space-y-0.5 text-[#858187]">
              <p>
                <span className="text-[#E8E6E4]">Milestone:</span>{' '}
                <span className="text-white uppercase font-bold">{currentEval.milestone}</span>
              </p>
              <p>
                <span className="text-[#E8E6E4]">Position [X,Y,Z]:</span>{' '}
                {currentEval.arrowPosition.x.toFixed(2)}, {currentEval.arrowPosition.y.toFixed(2)},{' '}
                {currentEval.arrowPosition.z.toFixed(2)}
              </p>
              <p>
                <span className="text-[#E8E6E4]">Tangent [X,Y,Z]:</span>{' '}
                {currentEval.arrowTangent.x.toFixed(2)}, {currentEval.arrowTangent.y.toFixed(2)},{' '}
                {currentEval.arrowTangent.z.toFixed(2)}
              </p>
              <p>
                <span className="text-[#E8E6E4]">Aerodynamic Bank:</span>{' '}
                {(currentEval.bankAngle * (180 / Math.PI)).toFixed(1)}°
              </p>
              <p>
                <span className="text-[#E8E6E4]">Target Impact Sync:</span>{' '}
                <span className={currentEval.impactProgress > 0 ? 'text-[#E8305A] font-bold' : ''}>
                  {(currentEval.impactProgress * 100).toFixed(0)}%
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
