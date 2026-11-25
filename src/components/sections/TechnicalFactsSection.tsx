import React from 'react'
import { SectionLabel } from '../ui/SectionLabel'
import { EditorialHeading } from '../ui/EditorialHeading'
import { useCinematicSectionTransition } from '../../hooks/useCinematicSectionTransition'
import { TechnologyRadar } from '../radar/TechnologyRadar'
import { useRadarDarkState } from '../radar/radarState'
import { ENCLOSED_BACKGROUND_EXPERIMENT } from '../radar/radarConfig'

export const TechnicalFactsSection: React.FC = () => {
  const { isDark } = useRadarDarkState()

  const sectionRef = useCinematicSectionTransition<HTMLElement>({
    start: 'top 75%',
    end: 'bottom 40%',
    headingScale: 1.40,
    headingOrigin: 'left center',
    entranceStyle: 'ruled',
    cardSelector: '[data-cinematic="card"]',
    headerSelector: '[data-cinematic="header"]',
    titleSelector: '[data-cinematic="title"]',
    subtitleSelector: '[data-cinematic="subtitle"]',
    scrub: 1.0,
    motionScale: 1.05,
    visibilityFirst: true,
  })

  const isEnclosed = ENCLOSED_BACKGROUND_EXPERIMENT

  return (
    <section 
      id="facts" 
      ref={sectionRef}
      className={`relative z-20 overflow-hidden scroll-mt-20 transition-colors duration-700 ease-out ${
        isEnclosed
          ? `w-full py-24 sm:py-36 border-t border-b ${
              isDark
                ? 'bg-[#160B0E] border-[#73503B]/35 text-[#FBF8F3]'
                : 'bg-[#F4ECE1] border-[#73503B]/20 text-[#191615]'
            }`
          : `py-24 sm:py-36 px-4 sm:px-12 max-w-[1440px] mx-auto border-t transition-colors duration-500 ${
              isDark
                ? 'border-[#461B22]/40 text-[#FBF8F3]'
                : 'border-[#73503B]/20 text-[#191615]'
            }`
      }`}
      aria-label="Technical Facts and Stack"
    >
      {/* 1. Fully Opaque Multi-Layered Enclosed Background (Blocks Persistent 3D Arrow) */}
      {isEnclosed && (
        <>
          {/* A. Idle Light Theme Opaque Radial Depth Layer */}
          <div
            className={`absolute inset-0 pointer-events-none z-0 transition-opacity duration-700 ease-out ${
              isDark ? 'opacity-0' : 'opacity-100'
            }`}
            style={{
              background:
                'radial-gradient(circle at 50% 55%, #FBF8F3 0%, #F4ECE1 55%, #ECE1D2 100%)',
            }}
            aria-hidden="true"
          />

          {/* B. Laser-Impact Dark Theme Opaque Atmosphere Layer */}
          <div
            className={`absolute inset-0 pointer-events-none z-0 transition-opacity duration-700 ease-out ${
              isDark ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              background:
                'linear-gradient(180deg, #1C0D12 0%, #160B0E 35%, #13080A 75%, #100608 100%)',
            }}
            aria-hidden="true"
          />

          {/* C. Central Radial Ambient Lighting: Illuminates space behind the central radar mascot in dark state */}
          <div
            className={`absolute inset-0 pointer-events-none z-0 transition-opacity duration-700 ease-out ${
              isDark ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              background:
                'radial-gradient(circle at 50% 60%, rgba(88, 30, 42, 0.40) 0%, rgba(42, 16, 23, 0.22) 42%, transparent 75%)',
            }}
            aria-hidden="true"
          />
        </>
      )}

      {/* 2. Structured Section Content Container */}
      <div className={isEnclosed ? 'relative z-10 max-w-[1440px] mx-auto px-4 sm:px-12' : ''}>
        {/* Cinematic Heading Focus Block */}
        <div data-cinematic="header" className="space-y-6 mb-12 sm:mb-16 max-w-4xl will-change-transform">
          <div data-cinematic="subtitle" className="will-change-transform">
            <SectionLabel
              number="06"
              label="Technical Facts / Stack"
              className={
                isDark
                  ? '[&_span:first-child]:text-[#DDA066] [&_span:last-child]:text-[#F5EDE4] [&_span:nth-child(2)]:bg-[#73503B]/60'
                  : '[&_span:first-child]:text-[#461B22] [&_span:last-child]:text-[#523828] [&_span:nth-child(2)]:bg-[#73503B]/30'
              }
            />
          </div>
          <div data-cinematic="title" className="will-change-transform">
            <EditorialHeading
              disableReveal
              title="Verified toolchain &"
              italicWord="active frontiers."
              style="fade-up"
              dark={isDark}
              subtitle="An interactive technology radar mapping production-tested engineering foundations against active research domains."
            />
          </div>
        </div>

        {/* Ruled Technical Divider (Animated by scrollStorytelling) */}
        <div
          data-animate="facts-rule"
          className={`w-full border-t mb-8 sm:mb-12 will-change-transform transition-colors duration-700 ease-out ${
            isDark ? 'border-[#73503B]/40' : 'border-[#73503B]/25'
          }`}
        />

        {/* Interactive 3D Technology Radar Showcase */}
        <div data-cinematic="card" className="will-change-transform">
          <TechnologyRadar isEnclosed={isEnclosed} />
        </div>
      </div>
    </section>
  )
}
export default TechnicalFactsSection
