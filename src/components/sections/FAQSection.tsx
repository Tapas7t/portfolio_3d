import React from 'react'
import { faqConfig } from '../../config/faq'
import { SectionLabel } from '../ui/SectionLabel'
import { EditorialHeading } from '../ui/EditorialHeading'
import { FAQAccordion } from '../ui/FAQAccordion'

export const FAQSection: React.FC = () => {
  return (
    <section 
      id="faq" 
      className="py-24 sm:py-36 px-5 sm:px-12 max-w-[1440px] mx-auto border-t border-[#350D19]/40 scroll-mt-20 overflow-hidden"
      aria-label="Frequently Asked Questions"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 space-y-6">
          <SectionLabel number="08" label="Inquiries / Clarifications" />
          <EditorialHeading
            title="Questions &"
            italicWord="answers."
            subtitle="Transparent explanations regarding identity, technology choices, ongoing project development, and contact mechanisms."
          />
        </div>

        <div className="lg:col-span-7 w-full">
          <FAQAccordion items={faqConfig} />
        </div>
      </div>
    </section>
  )
}
