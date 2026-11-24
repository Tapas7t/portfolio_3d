import React from 'react'
import { SectionLabel } from '../ui/SectionLabel'
import { ContactLinks } from '../ui/ContactLinks'

export const ContactSection: React.FC = () => {
  return (
    <section 
      id="contact" 
      className="py-24 sm:py-40 px-5 sm:px-12 max-w-[1440px] mx-auto border-t border-[#350D19]/40 scroll-mt-20 overflow-hidden"
      aria-label="Contact Section"
    >
      <div className="max-w-4xl mx-auto space-y-10 sm:space-y-12">
        <div className="text-center space-y-5 sm:space-y-6">
          <SectionLabel number="09" label="Dialogue / Inquiries" className="justify-center" />
          
          {/* Responsive Closing Statement */}
          <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl xl:text-8xl text-[#F7F5F2] font-normal leading-tight tracking-tight break-words">
            Have an idea <span className="italic text-[#E8E6E4] block sm:inline">worth building?</span>
          </h2>
          
          {/* Supporting Line */}
          <p className="font-sans text-base sm:text-xl lg:text-2xl text-[#858187] font-light max-w-xl mx-auto">
            Let's turn it into something real.
          </p>
        </div>

        <ContactLinks />
      </div>
    </section>
  )
}
