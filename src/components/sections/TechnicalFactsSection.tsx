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
      className={`relative overflow-hidden scroll-mt-20 transition-colors duration-700 ease-out ${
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
      {/* Anchor alias for sitemap links */}
      <div id="radar" className="absolute -top-24 pointer-events-none" aria-hidden="true" />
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
                'linear-gradient(180deg, #241218 0%, #1E0F14 35%, #1A0D11 75%, #170B0E 100%)',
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
                'radial-gradient(circle at 50% 55%, rgba(140, 45, 60, 0.55) 0%, rgba(88, 30, 42, 0.35) 45%, transparent 75%)',
            }}
            aria-hidden="true"
          />
        </>
      )}

      {/* 2. Structured Section Content Container */}
      <div className={isEnclosed ? 'relative z-10 max-w-[1440px] mx-auto px-4 sm:px-12' : ''}>
        {/* Cinematic Heading Focus Block */}
        <div data-cinematic="header" className="space-y-6 mb-10 sm:mb-12 max-w-4xl will-change-transform">
          <div data-cinematic="subtitle" className="will-change-transform">
            <SectionLabel
              label="Technology Radar"
              className={isDark ? '[&_span:last-child]:text-[#F5EDE4]' : ''}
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

        {/* Restrained Accent Guideline (Animated by scrollStorytelling) */}
        <div
          data-animate="facts-rule"
          className={`w-32 h-px mb-8 sm:mb-10 will-change-transform transition-colors duration-700 ease-out ${
            isDark ? 'bg-[#73503B]/40' : 'bg-[#73503B]/25'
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
