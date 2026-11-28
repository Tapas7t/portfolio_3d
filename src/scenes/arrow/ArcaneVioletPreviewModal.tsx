import React, { useState, useMemo, useRef, useEffect, Suspense } from 'react'
import * as THREE from 'three'
import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import {
  X,
  RotateCw,
  Sparkles,
  Compass,
  Monitor,
  Smartphone,
  Sun,
  Moon,
  Flame,
  Info,
} from 'lucide-react'
import { ArcaneEmberArrow } from './ArcaneVioletArrow'

export type DemonstrationState = 1 | 2 | 3 | 4 | 5
export type CameraPreset = 'overview' | 'arrowhead' | 'body' | 'particles' | 'top'
export type CanvasTheme = 'dark' | 'cream' | 'burgundy'

interface CameraRigProps {
  preset: CameraPreset
  controlsRef: React.RefObject<OrbitControlsImpl | null>
}

const CameraRig: React.FC<CameraRigProps> = ({ preset, controlsRef }) => {
  const { camera } = useThree()

  useEffect(() => {
    let eye = new THREE.Vector3(2.4, 1.2, 2.2)
    let tgt = new THREE.Vector3(0, 0, 0)

    if (preset === 'arrowhead') {
      // Intimate macro closeup on the sharp crystal prism arrowhead at Z ~ +0.85
      eye = new THREE.Vector3(0.55, 0.28, 1.45)
      tgt = new THREE.Vector3(0, 0, 1.02)
    } else if (preset === 'body') {
      // Focused on middle energy body
      eye = new THREE.Vector3(0.75, 0.22, 0.20)
      tgt = new THREE.Vector3(0, 0, 0.05)
    } else if (preset === 'particles') {
      // Focused on tail stardust sparks
      eye = new THREE.Vector3(0.55, 0.22, -0.95)
      tgt = new THREE.Vector3(0, 0, -0.65)
    } else if (preset === 'top') {
      eye = new THREE.Vector3(0, 2.8, 0.01)
      tgt = new THREE.Vector3(0, 0, 0)
    }

    camera.position.copy(eye)
    if (controlsRef.current) {
      controlsRef.current.target.copy(tgt)
      controlsRef.current.update()
    }
  }, [preset, camera, controlsRef])

  return null
}

interface ArcaneEmberPreviewModalProps {
  isOpen: boolean
  onClose: () => void
  initialState?: DemonstrationState
}

export const ArcaneEmberPreviewModal: React.FC<ArcaneEmberPreviewModalProps> = ({
  isOpen,
  onClose,
  initialState = 1,
}) => {
  const [activeState, setActiveState] = useState<DemonstrationState>(() => {
    if (typeof window !== 'undefined') {
      const p = new URLSearchParams(window.location.search)
      const s = parseInt(p.get('state') || '', 10)
      if (s >= 1 && s <= 5) return s as DemonstrationState
    }
    return initialState
  })
  const [activePreset, setActivePreset] = useState<CameraPreset>(() => {
    if (typeof window !== 'undefined') {
      const p = new URLSearchParams(window.location.search)
      const v = p.get('view')
      if (v === 'arrowhead' || v === 'body' || v === 'particles' || v === 'top' || v === 'overview') {
        return v as CameraPreset
      }
    }
    return 'overview'
  })
  const [autoSpin, setAutoSpin] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const p = new URLSearchParams(window.location.search)
      if (p.get('spin') === '1') return true
      if (p.get('spin') === '0') return false
    }
    return false
  })
  const spinSpeed = 0.6
  const [showParticles, setShowParticles] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const p = new URLSearchParams(window.location.search)
      if (p.get('particles') === '0') return false
    }
    return true
  })
  const [canvasTheme, setCanvasTheme] = useState<CanvasTheme>(() => {
    if (typeof window !== 'undefined') {
      const p = new URLSearchParams(window.location.search)
      const t = p.get('theme')
      if (t === 'cream') return 'cream'
      if (t === 'burgundy') return 'burgundy'
    }
    return 'dark'
  })
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>(() => {
    if (typeof window !== 'undefined') {
      const p = new URLSearchParams(window.location.search)
      if (p.get('mode') === 'mobile') return 'mobile'
    }
    return 'desktop'
  })

  const controlsRef = useRef<OrbitControlsImpl>(null)

  // ---------------------------------------------------------------------------
  // 1. CURVES FOR DEMONSTRATION STATES 1-4
  // ---------------------------------------------------------------------------
  const demoCurves = useMemo(() => {
    // State 1: Straight arrow
    const straightCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, -0.85),
      new THREE.Vector3(0, 0, -0.28),
      new THREE.Vector3(0, 0, 0.28),
      new THREE.Vector3(0, 0, 0.85),
    ])

    // State 2: Gentle curved arrow (smooth parabolic camber)
    const gentleCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.0, 0.0, -0.85),
      new THREE.Vector3(0.12, 0.03, -0.30),
      new THREE.Vector3(0.20, 0.05, 0.25),
      new THREE.Vector3(0.08, 0.02, 0.85),
    ], false, 'centripetal')

    // State 3: Smooth S-shaped arrow (continuous organic inflection, zero kinks)
    const sCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.22, 0.0, -0.85),
      new THREE.Vector3(0.12, 0.04, -0.42),
      new THREE.Vector3(0.0, 0.0, 0.0),
      new THREE.Vector3(-0.16, -0.04, 0.42),
      new THREE.Vector3(-0.06, 0.0, 0.85),
    ], false, 'centripetal')

    // State 4: Moderate turn arrow (sweeping ~50 degree continuous turn)
    const turnCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.45, 0.0, -0.75),
      new THREE.Vector3(-0.25, 0.04, -0.25),
      new THREE.Vector3(0.05, 0.06, 0.25),
      new THREE.Vector3(0.48, 0.02, 0.65),
    ], false, 'centripetal')

    return {
      straight: straightCurve,
      gentle: gentleCurve,
      sCurve,
      turn: turnCurve,
    }
  }, [])

  if (!isOpen) return null

  // ---------------------------------------------------------------------------
  // 2. CAMERA PRESET LOGIC
  // ---------------------------------------------------------------------------
  const applyPreset = (preset: CameraPreset) => {
    setActivePreset(preset)
  }

  // Active spline for states 1-4
  const currentSpineCurve =
    activeState === 1
      ? demoCurves.straight
      : activeState === 2
      ? demoCurves.gentle
      : activeState === 3
      ? demoCurves.sCurve
      : activeState === 4
      ? demoCurves.turn
      : null

  const isAnimatedFlight = activeState === 5

  // Cycle background themes: dark -> cream -> burgundy -> dark
  const cycleTheme = () => {
    setCanvasTheme((prev) => (prev === 'dark' ? 'cream' : prev === 'cream' ? 'burgundy' : 'dark'))
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/90 backdrop-blur-xl animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Arcane Ember Magical Energy Arrow Inspector"
    >
      {/* Studio Modal Frame */}
      <div
        className={`relative w-full ${
          viewportMode === 'mobile' ? 'max-w-[420px]' : 'max-w-6xl'
        } h-[94vh] max-h-[900px] flex flex-col rounded-2xl overflow-hidden border border-[#8C3540]/40 shadow-2xl transition-all duration-300 ${
          canvasTheme === 'dark'
            ? 'bg-[#0B0813] text-[#FFF1D0] shadow-black/60'
            : canvasTheme === 'cream'
            ? 'bg-[#F0E6D6] text-[#191615] shadow-stone-800/25'
            : 'bg-[#461B22] text-[#FBF8F3] shadow-stone-950/40'
        }`}
      >
        {/* Top Control Bar */}
        <header className="px-4 py-3 sm:px-6 flex items-center justify-between border-b border-[#8C3540]/30 bg-[#1A0D11]/60 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#8C3540] via-[#D99A54] to-[#E8B66F] flex items-center justify-center shadow-lg shadow-[#8C3540]/30">
              <Sparkles className="w-4 h-4 text-[#FFF1D0] animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm sm:text-base font-semibold tracking-wider uppercase bg-gradient-to-r from-[#FFF1D0] via-[#E8B66F] to-[#D99A54] bg-clip-text text-transparent">
                  Arcane Ember
                </h2>
                <span className="text-[10px] px-2 py-0.5 rounded-full font-mono font-medium tracking-tight bg-[#8C3540]/25 text-[#E8B66F] border border-[#D99A54]/40">
                  Prototype V2 • Ember
                </span>
              </div>
              <p className="text-[11px] text-[#D99A54]/80 hidden sm:block">
                Magical Energy Arrow • Champagne Gold & Amber Luminescence • Fluid Follow-Through Trail
              </p>
            </div>
          </div>

          {/* Quick Header Actions */}
          <div className="flex items-center gap-2">
            {/* Viewport Scale Mode */}
            <div className="flex items-center bg-[#2A151B]/70 border border-[#8C3540]/50 rounded-lg p-0.5 text-xs">
              <button
                onClick={() => setViewportMode('desktop')}
                className={`p-1.5 rounded flex items-center gap-1 transition-colors ${
                  viewportMode === 'desktop' ? 'bg-[#8C3540] text-[#FFF1D0]' : 'text-[#D99A54] hover:text-[#FFF1D0]'
                }`}
                title="Desktop View (1440px framing)"
              >
                <Monitor className="w-3.5 h-3.5" />
                <span className="hidden md:inline text-[11px]">Desktop</span>
              </button>
              <button
                onClick={() => setViewportMode('mobile')}
                className={`p-1.5 rounded flex items-center gap-1 transition-colors ${
                  viewportMode === 'mobile' ? 'bg-[#8C3540] text-[#FFF1D0]' : 'text-[#D99A54] hover:text-[#FFF1D0]'
                }`}
                title="Mobile View (390px framing)"
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span className="hidden md:inline text-[11px]">Mobile</span>
              </button>
            </div>

            {/* Background Theme Cycle (Dark -> Cream -> Burgundy) */}
            <button
              onClick={cycleTheme}
              className="p-1.5 rounded-lg bg-[#2A151B]/70 border border-[#8C3540]/50 text-[#D99A54] hover:text-[#FFF1D0] transition-colors flex items-center gap-1"
              title={`Canvas Background: ${canvasTheme.toUpperCase()} (Click to cycle)`}
            >
              {canvasTheme === 'dark' && <Moon className="w-4 h-4 text-[#D99A54]" />}
              {canvasTheme === 'cream' && <Sun className="w-4 h-4 text-[#C87943]" />}
              {canvasTheme === 'burgundy' && <Flame className="w-4 h-4 text-[#E8B66F]" />}
              <span className="text-[10px] hidden sm:inline uppercase font-mono font-semibold">{canvasTheme}</span>
            </button>

            {/* Close Modal */}
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-[#2A151B]/70 border border-[#8C3540]/50 text-[#D99A54] hover:text-[#FFF1D0] hover:bg-[#8C3540]/50 transition-colors"
              aria-label="Close Inspector"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* State Selector Navigation (5 Demonstration States) */}
        <div className="px-3 sm:px-6 py-2 border-b border-[#8C3540]/20 bg-[#1A0D11]/30 flex items-center gap-1.5 sm:gap-2 overflow-x-auto scrollbar-none">
          <span className="text-[11px] font-mono text-[#D99A54] font-semibold uppercase tracking-wider mr-1 hidden sm:inline">
            Flexibility:
          </span>
          {[
            { id: 1, label: '1. Straight', desc: 'Pristine Axis' },
            { id: 2, label: '2. Gentle Curve', desc: 'Aerodynamic Camber' },
            { id: 3, label: '3. S-Curve', desc: 'Double Inflection' },
            { id: 4, label: '4. Moderate Turn', desc: '50° Sweeping Turn' },
            { id: 5, label: '5. Dynamic Flight', desc: 'Trail Follow-Through' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveState(item.id as DemonstrationState)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap flex items-center gap-1.5 border ${
                activeState === item.id
                  ? 'bg-[#8C3540] text-[#FFF1D0] border-[#D99A54] shadow-md shadow-[#8C3540]/40 scale-[1.02]'
                  : 'bg-[#2A151B]/30 text-[#D99A54] border-[#8C3540]/40 hover:bg-[#3D1E25]/50 hover:border-[#D99A54]/60'
              }`}
            >
              <span>{item.label}</span>
              {item.id === 5 && (
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E8B66F] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FFF1D0]"></span>
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Main 3D Canvas Viewport */}
        <div className="relative flex-1 w-full h-full min-h-[360px] overflow-hidden">
          <Canvas
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            camera={{ position: [2.4, 1.2, 2.2], fov: 42 }}
            className="w-full h-full"
          >
            <Suspense fallback={null}>
              <PerspectiveCamera makeDefault position={[2.4, 1.2, 2.2]} fov={42} />
              <CameraRig preset={activePreset} controlsRef={controlsRef} />
              <OrbitControls
                ref={controlsRef}
                enableDamping
                dampingFactor={0.06}
                minDistance={0.5}
                maxDistance={8}
                maxPolarAngle={Math.PI - 0.05}
              />

              {/* Balanced Cinematic Lighting tailored for Champagne & Amber Luminescence */}
              <ambientLight intensity={canvasTheme === 'dark' ? 0.38 : canvasTheme === 'burgundy' ? 0.45 : 0.85} />
              <directionalLight position={[4, 5, 3]} intensity={canvasTheme === 'cream' ? 1.6 : 1.3} color="#FFF7EB" />
              <directionalLight position={[-4, 2, -3]} intensity={canvasTheme === 'cream' ? 0.8 : 0.7} color="#FDE8CD" />
              <pointLight position={[0, -2, 0]} intensity={0.5} color="#D99A54" />

              {/* Visual Guidance Reference Plane (Burgundy & Amber Grid) */}
              <gridHelper
                args={[
                  6,
                  24,
                  canvasTheme === 'burgundy' ? '#D99A54' : '#8C3540',
                  canvasTheme === 'cream' ? '#D5C4AA' : '#30181C',
                ]}
                position={[0, -0.65, 0]}
              />

              {/* The Arcane Ember Magical Energy Arrow */}
              <ArcaneEmberArrow
                idleSpin={autoSpin}
                spinSpeed={spinSpeed}
                spineCurve={currentSpineCurve}
                animatedFollowThrough={isAnimatedFlight}
                flightSpeed={1.0}
                showParticles={showParticles}
                particleCount={128}
              />
            </Suspense>
          </Canvas>

          {/* Floating Camera Presets HUD (Top-Left of Canvas) */}
          <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#1A0D11]/75 border border-[#8C3540]/50 backdrop-blur-md text-xs shadow-lg">
            <span className="text-[10px] uppercase font-mono px-1.5 text-[#E8B66F] font-bold flex items-center gap-1">
              <Compass className="w-3 h-3 text-[#E8B66F]" /> View:
            </span>
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'arrowhead', label: 'Arrowhead' },
              { id: 'body', label: 'Energy Body' },
              { id: 'particles', label: 'Ember Sparks' },
              { id: 'top', label: 'Top Plane' },
            ].map((preset) => (
              <button
                key={preset.id}
                onClick={() => applyPreset(preset.id as CameraPreset)}
                className={`px-2 py-1 rounded-md text-[11px] font-medium transition-colors ${
                  activePreset === preset.id
                    ? 'bg-[#8C3540] text-[#FFF1D0] font-semibold shadow'
                    : 'text-[#D99A54] hover:text-[#FFF1D0] hover:bg-[#3D1E25]/60'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          {/* Interactive Inspection Guide (Bottom-Left overlay) */}
          <div className="absolute bottom-3 left-3 p-2.5 rounded-xl bg-[#1A0D11]/80 border border-[#8C3540]/50 backdrop-blur-md text-[11px] max-w-xs pointer-events-none shadow-lg">
            <div className="flex items-center gap-1.5 text-[#FFF1D0] font-semibold mb-1">
              <Info className="w-3.5 h-3.5 text-[#E8B66F]" />
              <span>
                {activeState === 1 && 'State 1: Pristine Straight Projectile'}
                {activeState === 2 && 'State 2: Gentle Curved Camber'}
                {activeState === 3 && 'State 3: Smooth S-Curve Inflection'}
                {activeState === 4 && 'State 4: Moderate Turn (50° Sweep)'}
                {activeState === 5 && 'State 5: Autonomous Flight (Follow-Through)'}
              </span>
            </div>
            <p className="text-[#D99A54]/85 leading-relaxed text-[10px]">
              {activeState === 1 && 'Zero-curvature baseline. Radiant champagne-white core centered inside tapered gold mana body.'}
              {activeState === 2 && 'Smooth aerodynamic curve showing continuous RMF frame transport with no geometric kinks.'}
              {activeState === 3 && 'Organic S-curve inflection. Arrowhead rigidly orients to tangent while ribbon fluidly transitions curvature.'}
              {activeState === 4 && 'Moderate 50° turn verifying zero pinching or cross-section collapse along inner arc.'}
              {activeState === 5 && 'Autonomous 3D pursuit loop. Arrowhead leads while body samples 90-frame history wake with natural inertia.'}
            </p>
          </div>

          {/* Canvas Floating Utility Controls (Bottom-Right overlay) */}
          <div className="absolute bottom-3 right-3 flex items-center gap-1.5 p-1.5 rounded-xl bg-[#1A0D11]/80 border border-[#8C3540]/50 backdrop-blur-md shadow-lg text-xs">
            {/* Auto Spin */}
            <button
              onClick={() => setAutoSpin(!autoSpin)}
              className={`p-1.5 rounded-lg flex items-center gap-1 transition-colors ${
                autoSpin ? 'bg-[#8C3540] text-[#FFF1D0]' : 'text-[#D99A54] hover:text-[#FFF1D0]'
              }`}
              title="Toggle Auto-Spin Rotation"
            >
              <RotateCw className={`w-3.5 h-3.5 ${autoSpin ? 'animate-spin' : ''}`} />
              <span className="text-[10px]">{autoSpin ? 'Spinning' : 'Static'}</span>
            </button>

            {/* Particle Sparks Toggle */}
            <button
              onClick={() => setShowParticles(!showParticles)}
              className={`p-1.5 rounded-lg flex items-center gap-1 transition-colors ${
                showParticles ? 'bg-[#8C3540] text-[#FFF1D0]' : 'text-[#D99A54] hover:text-[#FFF1D0]'
              }`}
              title="Toggle Ember Sparks"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="text-[10px]">{showParticles ? 'Sparks ON' : 'Sparks OFF'}</span>
            </button>
          </div>
        </div>

        {/* Footer Technical Architecture Info */}
        <footer className="px-4 py-2.5 sm:px-6 border-t border-[#8C3540]/30 bg-[#1A0D11]/50 flex flex-wrap items-center justify-between text-[11px] text-[#D99A54]/80">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#FFF1D0] shadow-sm shadow-[#FFF1D0]"></span>
              <span className="font-mono text-[#FFF1D0]">L1: Champagne Core (#FFF1D0)</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#E8B66F] shadow-sm shadow-[#E8B66F]"></span>
              <span className="font-mono text-[#E8B66F]">L2: Gold Body (#E8B66F)</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#C87943] border border-[#D99A54]"></span>
              <span className="font-mono text-[#C87943]">L3: Copper Aura (#C87943)</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#8C3540] border border-[#D99A54]"></span>
              <span className="font-mono text-[#8C3540]">Accent: Burgundy (#8C3540)</span>
            </span>
          </div>

          <div className="font-mono text-[10px] text-[#D99A54]">
            0 Heap Allocations/Frame • Procedural Extrusion • Balanced Glow
          </div>
        </footer>
      </div>
    </div>
  )
}

export const ArcaneVioletPreviewModal = ArcaneEmberPreviewModal
