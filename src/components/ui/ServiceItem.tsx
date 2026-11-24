import React from 'react'
import type { ServiceItemData } from '../../types'

interface ServiceItemProps {
  service: ServiceItemData
}

export const ServiceItem: React.FC<ServiceItemProps> = ({ service }) => {
  return (
    <div className="group border-t border-[#350D19]/60 py-8 sm:py-12 transition-all duration-300 hover:border-[#581526] grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Number */}
      <div className="lg:col-span-2">
        <span className="font-mono text-sm sm:text-base text-[#581526] font-medium tracking-widest">
          /{service.number}
        </span>
      </div>

      {/* Title & Tagline */}
      <div className="lg:col-span-5 space-y-2">
        <h3 className="font-serif text-2xl sm:text-3xl text-[#F7F5F2] group-hover:text-[#FFFFFF] transition-colors">
          {service.title}
        </h3>
        <p className="font-sans text-xs sm:text-sm uppercase tracking-wider text-[#858187]">
          {service.tagline}
        </p>
        <p className="font-sans text-sm text-[#E8E6E4] pt-2 leading-relaxed font-light">
          {service.description}
        </p>
      </div>

      {/* Deliverables */}
      <div className="lg:col-span-5 bg-[#100E10]/40 p-4 border border-[#350D19]/20">
        <p className="font-sans text-[11px] uppercase tracking-wider text-[#858187] mb-3">
          Key Competencies & Deliverables
        </p>
        <ul className="space-y-2">
          {service.deliverables.map((item, idx) => (
            <li key={idx} className="flex items-center gap-2.5 text-xs text-[#E8E6E4]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#581526] flex-shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
