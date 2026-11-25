import React from 'react'
import { ArrowDown } from 'lucide-react'

/**
 * Scene 00 — Arrow-Only Intro (Prologue)
 * 
 * Full-screen (100svh) dedicated visual intro showcasing the persistent 3D metallic arrow
 * in clean negative space before transitioning into Scene 01 (Hero).
 * 
 * - Zero cards, zero clutter, zero hero headlines.
 * - Negative space centered on the suspended metallic arrow.
 * - Minimal editorial metadata with warm palette typography.
 * - Hands over seamlessly to the scroll-driven flight journey upon downward scroll.
 */
export const IntroSection: React.FC = () => {
  return (
    <section
      id="intro"
      className="relative min-h-[100svh] w-full flex flex-col justify-between pt-8 sm:pt-10 pb-8 sm:pb-10 px-6 sm:px-12 max-w-[1440px] mx-auto overflow-hidden bg-transparent text-[#191615] select-none pointer-events-none"
      aria-label="Scene 00: 3D Arrow Prologue"
    >
      {/* Top Editorial Micro-Label */}
      <div
        data-animate="intro-content"
        className="relative z-10 flex items-center justify-between pt-2 sm:pt-4 text-xs font-mono will-change-transform pointer-events-auto"
      >
        <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full border border-[#E0D5C1] bg-[#FBF8F3]/90 backdrop-blur-sm shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C88A58] animate-pulse" aria-hidden="true" />
          <span className="font-sans text-[11px] sm:text-xs tracking-wider uppercase text-[#523828] font-medium">
            Scene 00 / Prologue
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-[#73503B]/70 tracking-[0.25em] uppercase text-[10px]">
          <span>[ PERSISTENT 3D TRAJECTORY ]</span>
        </div>
      </div>

      {/* Center Field: Pure negative space reserved for the 3D Metallic Arrow */}
      <div className="relative z-0 flex-1 flex items-center justify-center my-auto">
        {/* Intentionally left clear — the 3D Canvas renders the suspended arrow here */}
      </div>

      {/* Bottom Editorial Scroll Prompt */}
      <div
        data-animate="intro-content"
        className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#73503B]/20 text-xs text-[#73503B] will-change-transform pointer-events-auto"
      >
        <div className="hidden sm:flex items-center gap-2.5">
          <span className="font-mono text-[10px] text-[#C88A58] uppercase tracking-wider font-semibold">
            Status
          </span>
          <span className="w-4 h-px bg-[#73503B]/30" aria-hidden="true" />
          <span className="font-sans text-[11px] text-[#523828]">
            Aerodynamic launch stance • Ready for flight
          </span>
        </div>

        <a
          href="#hero"
          className="group inline-flex items-center gap-2.5 min-h-[44px] px-5 py-2 rounded-full border border-[#E0D5C1] bg-[#FBF8F3]/90 hover:bg-[#FBF8F3] hover:border-[#461B22] text-xs font-sans uppercase tracking-widest text-[#523828] hover:text-[#461B22] transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#461B22] cursor-pointer"
          aria-label="Scroll down to explore portfolio"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="w-3.5 h-3.5 text-[#C88A58] transition-transform duration-300 group-hover:translate-y-0.5 animate-bounce" />
        </a>
      </div>
    </section>
  )
}
