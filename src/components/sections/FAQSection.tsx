import React from 'react'
import { faqConfig } from '../../config/faq'
import { SectionLabel } from '../ui/SectionLabel'
import { EditorialHeading } from '../ui/EditorialHeading'
import { FAQAccordion } from '../ui/FAQAccordion'
import { useCinematicSectionTransition } from '../../hooks/useCinematicSectionTransition'

export const FAQSection: React.FC = () => {
  const sectionRef = useCinematicSectionTransition<HTMLElement>({
    start: 'top 85%',
    end: 'top 15%',
    headingScale: 1.45,
    headingOrigin: 'left center',
    entranceStyle: 'accordion',
    cardSelector: '[data-cinematic="card"]',
    headerSelector: '[data-cinematic="header"]',
    titleSelector: '[data-cinematic="title"]',
    subtitleSelector: '[data-cinematic="subtitle"]',
    scrub: 0.8,
  })

  return (
    <section 
      id="faq" 
      ref={sectionRef}
      data-animate="faq-surface"
      className="py-24 sm:py-36 px-5 sm:px-12 max-w-[1440px] mx-auto border-t border-[#73503B]/20 scroll-mt-20 overflow-hidden text-[#191615] will-change-transform"
      aria-label="Frequently Asked Questions"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Cinematic Heading Focus Block */}
        <div data-cinematic="header" className="lg:col-span-5 space-y-6 will-change-transform">
          <div data-cinematic="subtitle" className="will-change-transform">
            <SectionLabel number="08" label="Inquiries / Clarifications" />
          </div>
          <div data-cinematic="title" className="will-change-transform">
            <EditorialHeading
              disableReveal
              title="Questions &"
              italicWord="answers."
              style="fade-up"
              subtitle="Transparent explanations regarding identity, technology choices, ongoing project development, and contact mechanisms."
            />
          </div>
        </div>

        <div className="lg:col-span-7 w-full">
          <FAQAccordion items={faqConfig} />
        </div>
      </div>
    </section>
  )
}
