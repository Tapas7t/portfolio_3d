import React from 'react'
import { siteConfig } from '../../config/site'
import { HeroScene } from '../../scenes/hero/HeroScene'
import { ArrowDown } from 'lucide-react'

export const HeroSection: React.FC = () => {
  return (
    <section 
      id="hero" 
      className="relative min-h-screen w-full flex flex-col justify-between pt-24 pb-10 px-6 sm:px-12 max-w-[1440px] mx-auto overflow-hidden bg-gradient-to-b from-[#100E10] via-[#1A0910] to-[#100E10]"
      aria-label="Cinematic 3D Hero"
    >
      {/* 3D Sculpture Canvas - Right / Center-Right Composition */}
      <div 
        className="absolute inset-0 z-0 flex items-center justify-end pointer-events-auto"
        aria-hidden="true"
      >
        <div className="w-full lg:w-[62%] h-full max-h-[880px] relative translate-x-2 sm:translate-x-6 lg:translate-x-14 opacity-90 lg:opacity-100">
          <HeroScene className="w-full h-full" />
        </div>
      </div>

      {/* Top Metadata Line */}
      <div className="relative z-10 flex items-center justify-between pt-4">
        <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full border border-[#350D19] bg-[#100E10]/85 backdrop-blur-sm text-xs font-sans text-[#E8E6E4]">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>{siteConfig.developer.availabilityStatus}</span>
        </div>

        <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#858187] hidden sm:block">
          [ 01 / SCULPTURAL HERO ]
        </span>
      </div>

      {/* Lower-Left Headline & Supporting Text (GSAP Scrub Target) */}
      <div 
        data-animate="hero-content"
        className="relative z-10 mt-auto pt-20 pb-8 max-w-2xl pointer-events-none will-change-transform"
      >
        <p className="font-sans text-xs sm:text-sm uppercase tracking-[0.28em] text-[#858187] mb-4">
          Architectural Systems & Tactile Interfaces
        </p>
        
        {/* Oversized Italic Serif Headline */}
        <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-[#F7F5F2] font-normal leading-[0.93] tracking-tight drop-shadow-sm">
          Building <span className="italic text-[#FFFFFF] block sm:inline">beyond the</span> ordinary.
        </h1>

        {/* Supporting Copy */}
        <p className="font-sans text-base sm:text-lg text-[#E8E6E4] font-light mt-6 max-w-lg leading-relaxed">
          {siteConfig.developer.heroSupporting}
        </p>

        {/* Primary Focus Tags */}
        <div className="flex flex-wrap gap-2 pt-6 pointer-events-auto">
          {["Full-Stack Systems", "Interactive UI", "AI Workflows"].map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-mono tracking-tight text-[#858187] bg-[#100E10]/90 border border-[#350D19]/70 backdrop-blur-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Metadata & Scroll Indicator */}
      <div className="relative z-10 flex items-end justify-between pt-6 border-t border-[#350D19]/40 text-xs text-[#858187]">
        <div className="space-y-0.5">
          <p className="font-mono text-[10px] text-[#581526] uppercase tracking-wider">Coordinates</p>
          <p className="text-[#E8E6E4] font-sans">{siteConfig.developer.location}</p>
        </div>

        <a 
          href="#narrative" 
          className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#E8E6E4] hover:text-[#FFFFFF] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#581526]"
          aria-label="Scroll down to narrative section"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="w-3.5 h-3.5 text-[#581526] animate-bounce" />
        </a>
      </div>
    </section>
  )
}
