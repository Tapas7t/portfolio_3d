import React, { useState, Suspense, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import { X, RotateCw, Eye, Sparkles, Layers, Compass } from 'lucide-react'
import { MetallicArrow } from './MetallicArrow'

interface ArrowInspectorModalProps {
  isOpen: boolean
  onClose: () => void
}

type CameraPreset = 'overview' | 'broadhead' | 'shaft' | 'fins' | 'nock'

export const ArrowInspectorModal: React.FC<ArrowInspectorModalProps> = ({ isOpen, onClose }) => {
  const [autoSpin, setAutoSpin] = useState(true)
  const [accentGlow, setAccentGlow] = useState(true)
  const [activePreset, setActivePreset] = useState<CameraPreset>('overview')
  const controlsRef = useRef<OrbitControlsImpl>(null)

  if (!isOpen) return null

  const applyPreset = (preset: CameraPreset) => {
    setActivePreset(preset)
    if (!controlsRef.current) return

    switch (preset) {
      case 'overview':
        controlsRef.current.object.position.set(2.4, 1.2, 2.6)
        controlsRef.current.target.set(0, 0, 0)
        break
      case 'broadhead':
        controlsRef.current.object.position.set(0.6, 0.3, 1.9)
        controlsRef.current.target.set(0, 0, 1.3)
        break
      case 'shaft':
        controlsRef.current.object.position.set(1.4, 0.4, 0.2)
        controlsRef.current.target.set(0, 0, 0.1)
        break
      case 'fins':
        controlsRef.current.object.position.set(1.0, 0.6, -0.4)
        controlsRef.current.target.set(0, 0, -0.7)
        break
      case 'nock':
        controlsRef.current.object.position.set(0.6, 0.2, -1.5)
        controlsRef.current.target.set(0, 0, -1.15)
        break
    }
    controlsRef.current.update()
  }

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#100E10]/95 backdrop-blur-md animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="3D Metallic Arrow Interactive Inspector"
    >
      {/* Container Card */}
      <div className="relative w-full max-w-6xl h-[92vh] max-h-[850px] bg-[#161318] border border-[#350D19]/80 rounded-2xl overflow-hidden flex flex-col shadow-2xl shadow-[#100E10]">
        {/* Header Bar */}
        <div className="flex items-center justify-between px-5 sm:px-8 py-4 border-b border-[#350D19]/60 bg-[#100E10]/80">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#581526] animate-pulse" />
            <div>
              <h2 className="font-serif text-lg sm:text-xl text-[#F7F5F2] font-normal tracking-wide">
                Procedural 3D Metallic Arrow <span className="text-xs font-mono text-[#858187] uppercase tracking-widest sm:inline hidden">/ Studio Inspector</span>
              </h2>
              <p className="text-[11px] font-mono text-[#858187]">
                [ STEP 1 ARTIFACT ] Drag to orbit • Scroll to zoom • Inspect procedural anatomy
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg border border-[#350D19] bg-[#100E10] text-[#E8E6E4] hover:text-[#FFFFFF] hover:border-[#581526] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#581526]"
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
            <PerspectiveCamera makeDefault position={[2.4, 1.2, 2.6]} fov={36} />
            <OrbitControls
              ref={controlsRef}
              enableDamping
              dampingFactor={0.06}
              minDistance={0.6}
              maxDistance={6.5}
            />

            {/* Lighting Studio */}
            <ambientLight intensity={0.6} />
            {/* Primary Key Light */}
            <directionalLight position={[4, 5, 4]} intensity={2.2} color="#FFFFFF" castShadow />
            {/* Soft Fill Light */}
            <directionalLight position={[-4, 2, -2]} intensity={0.9} color="#CCD8E8" />
            {/* Crisp Rim Light */}
            <directionalLight position={[0, -3, 3]} intensity={1.2} color="#E8D5DD" />
            {/* Deep Burgundy Reflection Accent */}
            <pointLight position={[2, -1, 1]} intensity={accentGlow ? 3.5 : 0} color="#721D32" distance={6} />
            <pointLight position={[-1, 2, 2]} intensity={accentGlow ? 2.0 : 0} color="#581526" distance={5} />

            <Suspense fallback={null}>
              <MetallicArrow
                scale={0.92}
                idleSpin={autoSpin}
                spinSpeed={0.35}
                accentColor={accentGlow ? '#581526' : '#2D2930'}
              />
            </Suspense>
          </Canvas>

          {/* Floating Camera Presets Toolbar */}
          <div className="absolute top-4 left-4 flex flex-wrap gap-1.5 max-w-md bg-[#100E10]/85 p-1.5 rounded-xl border border-[#350D19]/60 backdrop-blur-md">
            <span className="text-[10px] font-mono text-[#858187] uppercase tracking-wider px-2 py-1 flex items-center gap-1">
              <Eye className="w-3 h-3 text-[#581526]" /> Preset:
            </span>
            {[
              { id: 'overview', label: '3/4 Overview' },
              { id: 'broadhead', label: 'Chisel Head' },
              { id: 'shaft', label: 'Titanium Shaft' },
              { id: 'fins', label: '120° Fins' },
              { id: 'nock', label: 'Machined Nock' },
            ].map((p) => (
              <button
                key={p.id}
                onClick={() => applyPreset(p.id as CameraPreset)}
                className={`px-2.5 py-1 text-xs font-mono rounded-lg transition-colors ${
                  activePreset === p.id
                    ? 'bg-[#581526] text-white border border-[#721D32]'
                    : 'text-[#E8E6E4] hover:bg-[#1E1922] border border-transparent'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Interactive Controls Overlay (Bottom-Left) */}
          <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-[#100E10]/85 p-2 rounded-xl border border-[#350D19]/60 backdrop-blur-md">
            <button
              onClick={() => setAutoSpin(!autoSpin)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-colors border ${
                autoSpin
                  ? 'bg-[#581526]/30 text-white border-[#581526]'
                  : 'text-[#858187] border-[#350D19] hover:text-white'
              }`}
            >
              <RotateCw className={`w-3.5 h-3.5 ${autoSpin ? 'animate-spin' : ''}`} />
              <span>Spin: {autoSpin ? 'ON' : 'OFF'}</span>
            </button>

            <button
              onClick={() => setAccentGlow(!accentGlow)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-colors border ${
                accentGlow
                  ? 'bg-[#581526]/30 text-white border-[#581526]'
                  : 'text-[#858187] border-[#350D19] hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#581526]" />
              <span>Burgundy Rings: {accentGlow ? 'ON' : 'OFF'}</span>
            </button>
          </div>

          {/* Engineering Specifications Card (Bottom-Right) */}
          <div className="absolute bottom-4 right-4 hidden md:block max-w-xs bg-[#100E10]/90 p-4 rounded-xl border border-[#350D19]/60 backdrop-blur-md text-xs space-y-2">
            <div className="flex items-center gap-2 text-[#F7F5F2] font-mono text-[11px] font-semibold border-b border-[#350D19]/60 pb-1.5">
              <Layers className="w-3.5 h-3.5 text-[#581526]" />
              <span>Procedural Anatomy Specs</span>
            </div>
            <div className="space-y-1 font-mono text-[10px] text-[#858187]">
              <p><span className="text-[#E8E6E4]">Arrowhead:</span> Razor-ground chisel broadhead + vents</p>
              <p><span className="text-[#E8E6E4]">Shaft:</span> Slender carbon-titanium (2.24 length, 0.024 radius)</p>
              <p><span className="text-[#E8E6E4]">Stabilizers:</span> 3x low-profile aerospace vanes (120° offsets)</p>
              <p><span className="text-[#E8E6E4]">Accents:</span> Deep burgundy specular clearcoat (#581526)</p>
              <p><span className="text-[#E8E6E4]">Flight Axis:</span> Longitudinal +Z vector</p>
            </div>
            <div className="flex items-center gap-1.5 pt-1 text-[10px] text-[#581526] font-mono">
              <Compass className="w-3 h-3" />
              <span>Aligned for GSAP Spline Trajectory</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
