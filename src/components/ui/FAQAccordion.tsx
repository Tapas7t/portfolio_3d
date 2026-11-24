import React, { useState } from 'react'
import type { FAQItem } from '../../types'
import { ChevronDown } from 'lucide-react'
import { cn } from '../../utils/cn'

interface FAQAccordionProps {
  items: FAQItem[]
}

export const FAQAccordion: React.FC<FAQAccordionProps> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx)
  }

  return (
    <div className="space-y-4">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx
        return (
          <div
            key={idx}
            className="border border-[#350D19]/40 bg-[#100E10] transition-colors hover:border-[#581526]/60"
          >
            <button
              onClick={() => toggle(idx)}
              aria-expanded={isOpen}
              className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#581526]"
            >
              <span className="font-serif text-xl sm:text-2xl text-[#F7F5F2] pr-4">
                {item.question}
              </span>
              <ChevronDown
                className={cn(
                  "w-5 h-5 text-[#858187] transition-transform duration-300 flex-shrink-0",
                  isOpen && "rotate-180 text-[#FFFFFF]"
                )}
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-6 pt-2 border-t border-[#350D19]/20 text-sm text-[#858187] leading-relaxed font-sans">
                {item.answer}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
