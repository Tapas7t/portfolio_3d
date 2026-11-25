import React from 'react'
import { SectionLabel } from '../ui/SectionLabel'
import { EditorialHeading } from '../ui/EditorialHeading'
import { useCinematicSectionTransition } from '../../hooks/useCinematicSectionTransition'
import { TechnologyRadar } from '../radar/TechnologyRadar'
import { useRadarDarkState } from '../radar/radarState'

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

  return (
    <section 
      id="facts" 
      ref={sectionRef}
      className={`py-24 sm:py-36 px-4 sm:px-12 max-w-[1440px] mx-auto border-t scroll-mt-20 relative z-20 overflow-hidden transition-colors duration-500 ${
        isDark
          ? 'border-[#461B22]/40 text-[#FBF8F3]'
          : 'border-[#73503B]/20 text-[#191615]'
      }`}
      aria-label="Technical Facts and Stack"
    >
      {/* Cinematic Heading Focus Block */}
      <div data-cinematic="header" className="space-y-6 mb-12 sm:mb-16 max-w-4xl will-change-transform">
        <div data-cinematic="subtitle" className="will-change-transform">
          <SectionLabel number="06" label="Technical Facts / Stack" />
        </div>
        <div data-cinematic="title" className="will-change-transform">
          <EditorialHeading
            disableReveal
            title="Verified toolchain &"
            italicWord="active frontiers."
            style="fade-up"
            subtitle="An interactive technology radar mapping production-tested engineering foundations against active research domains."
          />
        </div>
      </div>

      {/* Ruled Technical Divider (Animated by scrollStorytelling) */}
      <div
        data-animate="facts-rule"
        className={`w-full border-t mb-8 sm:mb-12 will-change-transform transition-colors duration-500 ${
          isDark ? 'border-[#FF2638]/25' : 'border-[#73503B]/25'
        }`}
      />

      {/* Interactive 3D Technology Radar Showcase */}
      <div data-cinematic="card" className="will-change-transform">
        <TechnologyRadar />
      </div>
    </section>
  )
}
export default TechnicalFactsSection
