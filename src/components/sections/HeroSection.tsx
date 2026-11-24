import React from 'react'
import { siteConfig } from '../../config/site'
import { HeroScene } from '../../scenes/hero/HeroScene'
import { SectionLabel } from '../ui/SectionLabel'
import { ArrowDown } from 'lucide-react'

export const HeroSection: React.FC = () => {
  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-12 px-6 sm:px-12 max-w-[1360px] mx-auto overflow-hidden"
      aria-label="Introduction and Overview"
    >
      {/* 3D Scene Layer - Fixed or absolute backdrop with pointer interaction */}
      <div 
        className="absolute inset-0 top-16 z-0 flex items-center justify-center opacity-90 lg:opacity-100 pointer-events-auto"
        aria-hidden="true"
      >
        <HeroScene className="w-full h-full max-w-5xl mx-auto" />
      </div>

      {/* Top Metadata Line */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4">
        <SectionLabel number="01" label="Overview / Introduction" />
        <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full border border-[#350D19] bg-[#100E10]/80 backdrop-blur-sm text-xs font-sans text-[#E8E6E4]">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>{siteConfig.developer.availabilityStatus}</span>
        </div>
      </div>

      {/* Main Editorial Hero Headline */}
      <div className="relative z-10 my-auto py-12 max-w-3xl pointer-events-none">
        <p className="font-sans text-xs sm:text-sm uppercase tracking-[0.3em] text-[#858187] mb-4">
          Architectural Systems & Interactive Engineering
        </p>
        <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl text-[#F7F5F2] font-normal leading-[0.98] tracking-tight">
          Crafting <span className="italic text-[#FFFFFF] underline decoration-[#581526]/80 decoration-wavy underline-offset-8">modern</span> web systems & interfaces.
        </h1>
        <p className="font-sans text-base sm:text-lg text-[#E8E6E4] font-light mt-6 max-w-xl leading-relaxed">
          {siteConfig.developer.headline}
        </p>

        {/* Primary Interests Tags */}
        <div className="flex flex-wrap gap-2 pt-8 pointer-events-auto">
          {siteConfig.developer.primaryInterests.map((interest) => (
            <span
              key={interest}
              className="px-3 py-1 text-xs font-sans tracking-wide text-[#E8E6E4] bg-[#100E10]/90 border border-[#350D19]/60 backdrop-blur-sm"
            >
              {interest}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Metadata & Scroll Indicator */}
      <div className="relative z-10 flex items-end justify-between pt-8 border-t border-[#350D19]/40 text-xs text-[#858187]">
        <div className="space-y-1">
          <p className="font-mono text-[11px] text-[#581526] uppercase">Location</p>
          <p className="text-[#E8E6E4] font-sans">{siteConfig.developer.location}</p>
        </div>

        <a 
          href="#projects" 
          className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#E8E6E4] hover:text-[#FFFFFF] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#581526]"
          aria-label="Scroll down to projects section"
        >
          <span>Explore Works</span>
          <ArrowDown className="w-4 h-4 text-[#581526] animate-bounce" />
        </a>
      </div>
    </section>
  )
}
