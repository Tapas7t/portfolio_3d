import React from 'react'
import { siteConfig } from '../../config/site'

export const AboutSection: React.FC = () => {
  return (
    <section 
      id="about" 
      className="py-24 sm:py-36 px-5 sm:px-12 bg-[#F7F5F2] text-[#100E10] scroll-mt-16 transition-colors duration-500 overflow-hidden"
      aria-label="About and Background"
    >
      <div className="max-w-[1360px] mx-auto">
        {/* Section Label in Warm Tone */}
        <div className="inline-flex items-center gap-3 font-sans text-xs uppercase tracking-[0.2em] text-[#581526] mb-8 sm:mb-12">
          <span className="font-mono font-medium">[03]</span>
          <span className="w-8 h-px bg-[#581526]/30" aria-hidden="true" />
          <span>About / Background</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Oversized Serif Headline */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6">
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl xl:text-7xl text-[#100E10] font-normal leading-[1.04] tracking-tight break-words">
              Bridging the gap between{' '}
              <span className="italic text-[#581526] block sm:inline">
                systems logic
              </span>{' '}
              and user intuition.
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#581526] uppercase tracking-wider font-semibold">
              {siteConfig.developer.aboutStatement}
            </p>
          </div>

          {/* Right Column: Narrative Paragraphs & Focus Pillars */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 font-sans">
            <div className="space-y-4 text-sm sm:text-base lg:text-lg text-[#350D19]/90 font-light leading-relaxed">
              {siteConfig.developer.aboutBio.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* 3 Core Engineering Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 sm:pt-8 border-t border-[#350D19]/15">
              <div className="space-y-2">
                <span className="font-mono text-xs text-[#581526] font-medium">[ 01 / FRONTEND ]</span>
                <h4 className="font-serif italic text-xl text-[#100E10]">Interface Precision</h4>
                <p className="text-xs text-[#350D19]/80 leading-relaxed font-light">
                  React, Next.js, and TypeScript architectures centered around responsive state, layout stability, and accessibility.
                </p>
              </div>

              <div className="space-y-2">
                <span className="font-mono text-xs text-[#581526] font-medium">[ 02 / BACKEND ]</span>
                <h4 className="font-serif italic text-xl text-[#100E10]">Dependable Core</h4>
                <p className="text-xs text-[#350D19]/80 leading-relaxed font-light">
                  Node.js and Express REST APIs with predictable validation, normalized MongoDB/SQLite models, and explicit security rules.
                </p>
              </div>

              <div className="space-y-2">
                <span className="font-mono text-xs text-[#581526] font-medium">[ 03 / AI ]</span>
                <h4 className="font-serif italic text-xl text-[#100E10]">Intelligent Utility</h4>
                <p className="text-xs text-[#350D19]/80 leading-relaxed font-light">
                  Integrating Python/FastAPI workflows and LLM reasoning into practical software that saves users genuine time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
