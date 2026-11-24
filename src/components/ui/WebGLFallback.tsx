import React from 'react'

export const WebGLFallback: React.FC = () => {
  return (
    <div 
      className="w-full h-full flex flex-col items-center justify-center p-8 bg-[#100E10] border border-[#350D19]/40 text-center"
      role="img"
      aria-label="Abstract geometric sculpture visual representation"
    >
      <div className="w-32 h-32 rounded-full border border-[#581526] flex items-center justify-center mb-4 bg-gradient-to-tr from-[#350D19]/60 to-transparent">
        <div className="w-16 h-16 rounded-full border border-[#E8E6E4]/40 rotate-45" />
      </div>
      <p className="font-serif italic text-lg text-[#F7F5F2] mb-1">Architectural Form & Logic</p>
      <p className="font-sans text-xs uppercase tracking-widest text-[#858187]">3D Canvas Static Presentation</p>
    </div>
  )
}
