import React from 'react'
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
      data-animate="contact-surface"
      className="py-24 sm:py-40 px-5 sm:px-12 max-w-[1440px] mx-auto border-t border-[#461B22]/40 bg-gradient-to-b from-[#191615]/95 via-[#2C0D13]/95 to-[#191615] backdrop-blur-md rounded-2xl my-8 scroll-mt-20 overflow-hidden shadow-2xl text-[#FBF8F3] will-change-transform"
      aria-label="Contact Section"
    >
      <div className="max-w-4xl mx-auto space-y-10 sm:space-y-12">
        <div ref={contactHeaderRef} className="text-center space-y-5 sm:space-y-6">
          <div className="inline-flex items-center gap-3 font-sans text-xs uppercase tracking-[0.2em] text-[#E0D5C1] justify-center">
            <span className="text-[#C88A58] font-mono font-semibold tracking-wider">[09]</span>
            <span className="w-6 h-px bg-[#C88A58]/50" aria-hidden="true" />
            <span className="tracking-[0.22em] text-[#FBF8F3] font-medium">Dialogue / Inquiries</span>
          </div>
          
          {/* Responsive Closing Statement with Line Reveals */}
          <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl xl:text-8xl text-[#FBF8F3] font-normal leading-tight tracking-tight break-words">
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
                className="italic text-[#C88A58] inline-block will-change-transform"
              >
                worth building?
              </span>
            </span>
          </h2>
          
          {/* Supporting Line */}
          <p
            data-reveal="paragraph"
            className="font-sans text-base sm:text-xl lg:text-2xl text-[#E0D5C1] font-normal max-w-xl mx-auto will-change-transform"
          >
            Let's turn it into something real.
          </p>
        </div>

        <ContactLinks />
      </div>
    </section>
  )
}
