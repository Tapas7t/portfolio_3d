import React from 'react'
import { servicesConfig } from '../../config/services'
import { SectionLabel } from '../ui/SectionLabel'
import { EditorialHeading } from '../ui/EditorialHeading'
import { ServiceItem } from '../ui/ServiceItem'

export const ServicesSection: React.FC = () => {
  return (
    <section 
      id="services" 
      className="py-24 sm:py-32 px-6 sm:px-12 max-w-[1360px] mx-auto border-t border-[#350D19]/40 scroll-mt-20"
      aria-label="Capabilities and Services"
    >
      <div className="space-y-6 mb-16">
        <SectionLabel number="04" label="Capabilities & Services" />
        <EditorialHeading
          title="Disciplined execution across the"
          italicWord="full application lifecycle."
          subtitle="Partnering with founders, clinics, and product teams to translate conceptual requirements into reliable, production-ready software."
        />
      </div>

      <div className="flex flex-col">
        {servicesConfig.map((service) => (
          <ServiceItem key={service.number} service={service} />
        ))}
      </div>
    </section>
  )
}
