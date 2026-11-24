import React, { useState, useRef } from 'react'
import type { FAQItem } from '../../types'
import { ChevronDown } from 'lucide-react'
import { cn } from '../../utils/cn'

interface FAQAccordionProps {
  items: FAQItem[]
}

export const FAQAccordion: React.FC<FAQAccordionProps> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([])

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx)
  }

  // Accessible Keyboard Navigation across accordions
  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      const nextIndex = (idx + 1) % items.length
      buttonRefs.current[nextIndex]?.focus()
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const prevIndex = (idx - 1 + items.length) % items.length
      buttonRefs.current[prevIndex]?.focus()
    } else if (e.key === 'Home') {
      e.preventDefault()
      buttonRefs.current[0]?.focus()
    } else if (e.key === 'End') {
      e.preventDefault()
      buttonRefs.current[items.length - 1]?.focus()
    }
  }

  return (
    <div className="space-y-4" role="region" aria-label="Frequently Asked Questions Accordion">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx
        const buttonId = `faq-btn-${idx}`
        const panelId = `faq-panel-${idx}`

        return (
          <div
            key={idx}
            className={cn(
              "border bg-[#100E10] transition-all duration-300",
              isOpen ? "border-[#581526] shadow-lg shadow-[#350D19]/10" : "border-[#350D19]/40 hover:border-[#581526]/60"
            )}
          >
            <button
              id={buttonId}
              ref={(el) => {
                buttonRefs.current[idx] = el
              }}
              onClick={() => toggle(idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="w-full px-6 py-5 flex items-center justify-between text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#581526] focus-visible:ring-inset group"
            >
              <span className="font-serif text-xl sm:text-2xl text-[#F7F5F2] group-hover:text-[#FFFFFF] transition-colors pr-4">
                {item.question}
              </span>
              <div className="p-1 rounded-full border border-[#350D19] group-hover:border-[#581526] transition-colors flex-shrink-0">
                <ChevronDown
                  className={cn(
                    "w-4 h-4 text-[#858187] transition-transform duration-300",
                    isOpen && "rotate-180 text-[#FFFFFF]"
                  )}
                  aria-hidden="true"
                />
              </div>
            </button>

            {/* Smooth Grid-based Height Transition */}
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={cn(
                "grid transition-all duration-300 ease-in-out px-6 text-[#858187] text-sm sm:text-base font-light leading-relaxed font-sans",
                isOpen
                  ? "grid-rows-[1fr] opacity-100 pb-6 pt-2 border-t border-[#350D19]/30"
                  : "grid-rows-[0fr] opacity-0 pb-0 pt-0"
              )}
            >
              <div className="overflow-hidden">
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
