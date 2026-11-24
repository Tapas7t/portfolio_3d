import React from 'react'
import { SectionLabel } from '../ui/SectionLabel'
import { EditorialHeading } from '../ui/EditorialHeading'
import { ContactLinks } from '../ui/ContactLinks'

export const ContactSection: React.FC = () => {
  return (
    <section 
      id="contact" 
      className="py-24 sm:py-32 px-6 sm:px-12 max-w-[1360px] mx-auto border-t border-[#350D19]/40 scroll-mt-20"
      aria-label="Contact and Inquiries"
    >
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-6">
          <SectionLabel number="07" label="Initiate Dialogue" className="justify-center" />
          <EditorialHeading
            title="Let's build something"
            italicWord="exceptional."
            subtitle="Whether architecting a resilient web platform, refining backend workflows, or developing interactive 3D web applications, I am open to discussing new opportunities."
            align="center"
          />
        </div>

        <ContactLinks />
      </div>
    </section>
  )
}
