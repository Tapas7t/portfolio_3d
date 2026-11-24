import React from 'react'
import { siteConfig } from '../../config/site'
import { useTextReveal } from '../../hooks/useTextReveal'
import { useCardGridReveal } from '../../hooks/useCardGridReveal'

export const AboutSection: React.FC = () => {
  const aboutLeftRef = useTextReveal<HTMLDivElement>({
    start: 'top 85%',
    toggleActions: 'play reverse play reverse',
  })
  const aboutRightRef = useTextReveal<HTMLDivElement>({
    start: 'top 82%',
    toggleActions: 'play reverse play reverse',
  })
  const pillarsRef = useCardGridReveal<HTMLDivElement>({
    start: 'top 88%',
    stagger: 0.09,
    yDistance: 20,
    scaleFrom: 0.98,
  })

  return (
    <section 
      id="about" 
      className="py-24 sm:py-36 px-5 sm:px-12 bg-[#F7F5F2] text-[#100E10] scroll-mt-16 transition-colors duration-500 overflow-hidden"
      aria-label="About and Background"
    >
      <div className="max-w-[1360px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Oversized Serif Headline with Line Reveals */}
          <div ref={aboutLeftRef} className="lg:col-span-5 space-y-5 sm:space-y-6">
            {/* Section Label in Warm Tone */}
            <div data-reveal="label" className="inline-flex items-center gap-3 font-sans text-xs uppercase tracking-[0.2em] text-[#581526] mb-2 sm:mb-4 will-change-transform">
              <span className="font-mono font-medium">[03]</span>
              <span className="w-8 h-px bg-[#581526]/30" aria-hidden="true" />
              <span>About / Background</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl xl:text-7xl text-[#100E10] font-normal leading-[1.04] tracking-tight break-words">
              <span className="block overflow-hidden py-0.5">
                <span
                  data-reveal="line"
                  className="inline-block will-change-transform"
                >
                  Bridging the gap between
                </span>
              </span>
              <span className="block overflow-hidden py-0.5">
                <span
                  data-reveal="line"
                  className="italic text-[#581526] inline-block will-change-transform"
                >
                  systems logic
                </span>
              </span>
              <span className="block overflow-hidden py-0.5">
                <span
                  data-reveal="line"
                  className="inline-block will-change-transform"
                >
                  and user intuition.
                </span>
              </span>
            </h2>
            <p
              data-reveal="paragraph"
              className="font-sans text-xs sm:text-sm text-[#581526] uppercase tracking-wider font-semibold will-change-transform"
            >
              {siteConfig.developer.aboutStatement}
            </p>
          </div>

          {/* Right Column: Narrative Paragraphs & Focus Pillars */}
          <div ref={aboutRightRef} className="lg:col-span-7 space-y-6 sm:space-y-8 font-sans">
            <div className="space-y-4 text-sm sm:text-base lg:text-lg text-[#350D19]/90 font-light leading-relaxed">
              {siteConfig.developer.aboutBio.map((paragraph, idx) => (
                <p
                  key={idx}
                  data-reveal="paragraph"
                  className="will-change-transform"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* 3 Core Engineering Pillars */}
            <div
              ref={pillarsRef}
              className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 sm:pt-8 border-t border-[#350D19]/15"
            >
              <div data-reveal="card" className="group space-y-2 will-change-transform p-3 -m-3 rounded transition-all duration-300 hover:bg-[#581526]/5 hover:-translate-y-0.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#581526] font-medium">[ 01 / FRONTEND ]</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#581526]/20 group-hover:bg-[#581526] transition-colors" />
                </div>
                <h4 className="font-serif italic text-xl text-[#100E10] group-hover:text-[#581526] transition-colors">Interface Precision</h4>
                <p className="text-xs text-[#350D19]/80 leading-relaxed font-light">
                  React, Next.js, and TypeScript architectures centered around responsive state, layout stability, and accessibility.
                </p>
              </div>

              <div data-reveal="card" className="group space-y-2 will-change-transform p-3 -m-3 rounded transition-all duration-300 hover:bg-[#581526]/5 hover:-translate-y-0.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#581526] font-medium">[ 02 / BACKEND ]</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#581526]/20 group-hover:bg-[#581526] transition-colors" />
                </div>
                <h4 className="font-serif italic text-xl text-[#100E10] group-hover:text-[#581526] transition-colors">Dependable Core</h4>
                <p className="text-xs text-[#350D19]/80 leading-relaxed font-light">
                  Node.js and Express REST APIs with predictable validation, normalized MongoDB/SQLite models, and explicit security rules.
                </p>
              </div>

              <div data-reveal="card" className="group space-y-2 will-change-transform p-3 -m-3 rounded transition-all duration-300 hover:bg-[#581526]/5 hover:-translate-y-0.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#581526] font-medium">[ 03 / AI ]</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#581526]/20 group-hover:bg-[#581526] transition-colors" />
                </div>
                <h4 className="font-serif italic text-xl text-[#100E10] group-hover:text-[#581526] transition-colors">Intelligent Utility</h4>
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
