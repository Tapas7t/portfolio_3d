import React, { useState, Suspense, useRef, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import { X, Play, RotateCcw, Eye, Sparkles, Layers, Zap } from 'lucide-react'
import { FuturisticTarget } from './FuturisticTarget'
import { MetallicArrow } from '../arrow/MetallicArrow'

interface TargetPreviewModalProps {
  isOpen: boolean
  onClose: () => void
}

type TargetPreset = 'overview' | 'core' | 'rings' | 'with-arrow'

export const TargetPreviewModal: React.FC<TargetPreviewModalProps> = ({ isOpen, onClose }) => {
  const [impactProgress, setImpactProgress] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [showArrow, setShowArrow] = useState(false)
  const [idleRotation, setIdleRotation] = useState(true)
  const [activePreset, setActivePreset] = useState<TargetPreset>('overview')
  const controlsRef = useRef<OrbitControlsImpl>(null)
  const animFrameRef = useRef<number | null>(null)

  // ESC key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  // Play realistic impact pulse animation
  const triggerImpactAnimation = () => {
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current)
    setIsPlaying(true)
    const startTime = performance.now()
    const duration = 1200 // 1.2s impact and settle cycle

    const animate = (now: number) => {
      const elapsed = now - startTime
      const t = Math.min(1, elapsed / duration)

      // Elastic easing curve for mechanical impact shock and damping
      setImpactProgress(t)

      if (t < 1) {
        animFrameRef.current = requestAnimationFrame(animate)
      } else {
        setIsPlaying(false)
        // Reset to 0 after settle
        setTimeout(() => setImpactProgress(0), 400)
      }
    }

    animFrameRef.current = requestAnimationFrame(animate)
  }

  if (!isOpen) return null

  const applyPreset = (preset: TargetPreset) => {
    setActivePreset(preset)
    if (!controlsRef.current) return

    switch (preset) {
      case 'overview':
        controlsRef.current.object.position.set(2.2, 1.4, 2.8)
        controlsRef.current.target.set(0, 0, 0)
        setShowArrow(false)
        break
      case 'core':
        controlsRef.current.object.position.set(0.4, 0.2, 1.1)
        controlsRef.current.target.set(0, 0, 0)
        setShowArrow(false)
        break
      case 'rings':
        controlsRef.current.object.position.set(1.8, 0.8, 0.9)
        controlsRef.current.target.set(0, 0, 0)
        setShowArrow(false)
        break
      case 'with-arrow':
        controlsRef.current.object.position.set(1.6, 1.0, 2.2)
        controlsRef.current.target.set(0, 0, 0.2)
        setShowArrow(true)
        break
    }
    controlsRef.current.update()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#100E10]/95 backdrop-blur-md animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="3D Futuristic Target Interactive Inspector"
    >
      {/* Container Card */}
      <div className="relative w-full max-w-6xl h-[92vh] max-h-[850px] bg-[#161318] border border-[#350D19]/80 rounded-2xl overflow-hidden flex flex-col shadow-2xl shadow-[#100E10]">
        {/* Header Bar */}
        <div className="flex items-center justify-between px-5 sm:px-8 py-4 border-b border-[#350D19]/60 bg-[#100E10]/80">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#581526] animate-pulse" />
            <div>
              <h2 className="font-serif text-lg sm:text-xl text-[#F7F5F2] font-normal tracking-wide">
                Abstract 3D Futuristic Target <span className="text-xs font-mono text-[#858187] uppercase tracking-widest sm:inline hidden">/ Stage 2 Inspector</span>
              </h2>
              <p className="text-[11px] font-mono text-[#858187]">
                [ STAGE 2 ARTIFACT ] Concentric kinetic rings • Translucent burgundy core • Reversible impact pulse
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
        <div className="relative flex-1 w-full h-full bg-gradient-to-b from-[#100E10] via-[#1A0A12] to-[#100E10] overflow-hidden">
          <Canvas
            dpr={[1, 2]}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            className="w-full h-full cursor-grab active:cursor-grabbing"
          >
            <PerspectiveCamera makeDefault position={[2.2, 1.4, 2.8]} fov={38} />
            <OrbitControls
              ref={controlsRef}
              enableDamping
              dampingFactor={0.06}
              minDistance={0.7}
              maxDistance={7.0}
            />

            {/* Studio Lighting */}
            <ambientLight intensity={0.65} />
            <directionalLight position={[4, 5, 4]} intensity={2.4} color="#FFFFFF" castShadow />
            <directionalLight position={[-4, 2, -2]} intensity={0.9} color="#CCD8E8" />
            <directionalLight position={[0, -3, 3]} intensity={1.3} color="#E8D5DD" />
            <pointLight position={[2, -1, 1]} intensity={2.5} color="#721D32" distance={6} />

            <Suspense fallback={null}>
              {/* The Futuristic Target */}
              <FuturisticTarget
                scale={1.1}
                idleRotation={idleRotation}
                impactProgress={impactProgress}
              />

              {/* Optional Arrow Seated in Impact Socket (Preview final landing) */}
              {showArrow && (
                <group
                  position={[0, 0, 1.15 - impactProgress * 0.15]}
                  rotation={[0, 0, 0]}
                >
                  <MetallicArrow scale={0.75} />
                </group>
              )}
            </Suspense>
          </Canvas>

          {/* Floating Camera Presets Toolbar (Top-Left) */}
          <div className="absolute top-4 left-4 flex flex-wrap gap-1.5 max-w-md bg-[#100E10]/85 p-1.5 rounded-xl border border-[#350D19]/60 backdrop-blur-md">
            <span className="text-[10px] font-mono text-[#858187] uppercase tracking-wider px-2 py-1 flex items-center gap-1">
              <Eye className="w-3 h-3 text-[#581526]" /> Preset:
            </span>
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'core', label: 'Energy Core' },
              { id: 'rings', label: 'Stator Rings' },
              { id: 'with-arrow', label: 'Arrow Seated' },
            ].map((p) => (
              <button
                key={p.id}
                onClick={() => applyPreset(p.id as TargetPreset)}
                className={`px-2.5 py-1 text-xs font-mono rounded-lg transition-colors cursor-pointer ${
                  activePreset === p.id
                    ? 'bg-[#581526] text-white border border-[#721D32]'
                    : 'text-[#E8E6E4] hover:bg-[#1E1922] border border-transparent'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Impact Control Bar (Bottom-Left) */}
          <div className="absolute bottom-4 left-4 flex flex-col gap-2.5 bg-[#100E10]/90 p-3 rounded-xl border border-[#350D19]/60 backdrop-blur-md max-w-sm">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[11px] font-mono text-[#F7F5F2] font-semibold flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-[#581526]" />
                Impact Animation Simulator
              </span>
              <span className="text-[10px] font-mono text-[#858187]">
                Progress: {(impactProgress * 100).toFixed(0)}%
              </span>
            </div>

            {/* Impact Trigger Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={triggerImpactAnimation}
                disabled={isPlaying}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-[#581526] hover:bg-[#721D32] text-white border border-[#721D32] transition-colors shadow-sm disabled:opacity-50 cursor-pointer"
              >
                <Play className="w-3 h-3 fill-white" />
                <span>Trigger Impact Pulse</span>
              </button>

              <button
                onClick={() => setImpactProgress(0)}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-mono text-[#858187] hover:text-white border border-[#350D19] hover:border-[#581526] transition-colors cursor-pointer"
                title="Reset to Idle"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>

              <button
                onClick={() => setShowArrow(!showArrow)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-mono transition-colors border cursor-pointer ${
                  showArrow
                    ? 'bg-[#581526]/30 text-white border-[#581526]'
                    : 'text-[#858187] border-[#350D19] hover:text-white'
                }`}
              >
                Arrow: {showArrow ? 'ON' : 'OFF'}
              </button>

              <button
                onClick={() => setIdleRotation(!idleRotation)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-mono transition-colors border cursor-pointer ${
                  idleRotation
                    ? 'bg-[#581526]/30 text-white border-[#581526]'
                    : 'text-[#858187] border-[#350D19] hover:text-white'
                }`}
              >
                Kinetic: {idleRotation ? 'ON' : 'OFF'}
              </button>
            </div>

            {/* Manual Scrub Slider (Demonstrating deterministic reversibility) */}
            <div className="space-y-1 pt-1">
              <div className="flex justify-between text-[10px] font-mono text-[#858187]">
                <span>Idle (0.0)</span>
                <span>Peak Shock (0.5)</span>
                <span>Settled (1.0)</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={impactProgress}
                onChange={(e) => setImpactProgress(parseFloat(e.target.value))}
                className="w-full accent-[#581526] cursor-pointer h-1.5 bg-[#221B26] rounded-lg appearance-none"
              />
            </div>
          </div>

          {/* Engineering Specifications Card (Bottom-Right) */}
          <div className="absolute bottom-4 right-4 hidden md:block max-w-xs bg-[#100E10]/90 p-4 rounded-xl border border-[#350D19]/60 backdrop-blur-md text-xs space-y-2">
            <div className="flex items-center gap-2 text-[#F7F5F2] font-mono text-[11px] font-semibold border-b border-[#350D19]/60 pb-1.5">
              <Layers className="w-3.5 h-3.5 text-[#581526]" />
              <span>Futuristic Target Kinetic Architecture</span>
            </div>
            <div className="space-y-1 font-mono text-[10px] text-[#858187]">
              <p><span className="text-[#E8E6E4]">Core:</span> Translucent burgundy aperture + tungsten arrestor</p>
              <p><span className="text-[#E8E6E4]">Iris:</span> 12-segment radial titanium blades</p>
              <p><span className="text-[#E8E6E4]">Inner Ring:</span> Torus with 8 calibrated tick marks (Clockwise)</p>
              <p><span className="text-[#E8E6E4]">Mid Ring:</span> 4 floating segmented arcs with lightguides (CCW)</p>
              <p><span className="text-[#E8E6E4]">Outer Ring:</span> Heavy stator + 6 magnetic containment pods</p>
              <p><span className="text-[#E8E6E4]">Shockwave:</span> Dynamic outward expanding pulse torus</p>
            </div>
            <div className="flex items-center gap-1.5 pt-1 text-[10px] text-[#581526] font-mono">
              <Sparkles className="w-3 h-3" />
              <span>Deterministic & 100% Scroll-Reversible</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
