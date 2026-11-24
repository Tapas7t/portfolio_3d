import React from 'react'
import { SectionLabel } from '../ui/SectionLabel'
import { ContactLinks } from '../ui/ContactLinks'
import { useTextReveal } from '../../hooks/useTextReveal'

export const ContactSection: React.FC = () => {
  const contactHeaderRef = useTextReveal<HTMLDivElement>({
    start: 'top 85%',
    toggleActions: 'play reverse play reverse',
  })

  return (
    <section 
      id="contact" 
      className="py-24 sm:py-40 px-5 sm:px-12 max-w-[1440px] mx-auto border-t border-[#350D19]/40 scroll-mt-20 overflow-hidden"
      aria-label="Contact Section"
    >
      <div className="max-w-4xl mx-auto space-y-10 sm:space-y-12">
        <div ref={contactHeaderRef} className="text-center space-y-5 sm:space-y-6">
          <SectionLabel number="09" label="Dialogue / Inquiries" className="justify-center" />
          
          {/* Responsive Closing Statement with Line Reveals */}
          <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl xl:text-8xl text-[#F7F5F2] font-normal leading-tight tracking-tight break-words">
            <span className="block overflow-hidden py-0.5">
              <span
                data-reveal="line"
                className="inline-block will-change-transform"
              >
                Have an idea
              </span>
            </span>
            <span className="block overflow-hidden py-0.5">
              <span
                data-reveal="line"
                className="italic text-[#E8E6E4] inline-block will-change-transform"
              >
                worth building?
              </span>
            </span>
          </h2>
          
          {/* Supporting Line */}
          <p
            data-reveal="paragraph"
            className="font-sans text-base sm:text-xl lg:text-2xl text-[#9E98A3] font-light max-w-xl mx-auto will-change-transform"
          >
            Let's turn it into something real.
          </p>
        </div>

        <ContactLinks />
      </div>
    </section>
  )
}
