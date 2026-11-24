import React from 'react'

export const WebGLFallback: React.FC = () => {
  return (
    <div 
      className="w-full h-full min-h-[460px] flex flex-col items-center justify-center p-6 sm:p-12 text-center select-none"
      role="img"
      aria-label="Abstract metallic sculpture static editorial visualization"
    >
      {/* Editorial Vector Silhouette of the Abstract Sculpture */}
      <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center mb-6">
        {/* Ambient Burgundy Glow Backdrop */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#350D19]/40 via-transparent to-[#581526]/25 blur-2xl" />

        {/* Primary Intersecting Elliptical Rings */}
        <div className="absolute w-56 h-56 rounded-full border border-[#E8E6E4]/30 rotate-12 scale-y-75" />
        <div className="absolute w-48 h-48 rounded-full border border-[#581526]/80 -rotate-45 scale-x-90" />
        <div className="absolute w-60 h-60 rounded-full border border-[#350D19]/60 rotate-45 scale-y-50" />

        {/* Central Core Metallic Graphic */}
        <div className="relative z-10 w-28 h-28 rounded-full bg-gradient-to-br from-[#E8E6E4] via-[#1A0A10] to-[#581526] p-px shadow-2xl flex items-center justify-center">
          <div className="w-full h-full rounded-full bg-[#100E10] flex flex-col items-center justify-center p-3 text-center">
            <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#581526]">FORM</span>
            <span className="font-serif italic text-lg text-[#F7F5F2] leading-tight">Sculpture</span>
            <span className="font-mono text-[8px] uppercase tracking-widest text-[#858187]">Obsidian</span>
          </div>
        </div>

        {/* Specular Satellite Points */}
        <div className="absolute top-6 right-8 w-3 h-3 rounded-full bg-[#FFFFFF] shadow-lg shadow-white/50" />
        <div className="absolute bottom-10 left-6 w-4 h-4 rounded-full bg-[#581526] shadow-md shadow-[#581526]/50" />
      </div>

      <div className="space-y-1">
        <p className="font-serif italic text-xl text-[#F7F5F2]">
          Architectural Symmetry & Curved Form
        </p>
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#858187]">
          Static Editorial Composition
        </p>
      </div>
    </div>
  )
}
