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
    setOpenIndex((prev) => (prev === idx ? null : idx))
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
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      toggle(idx)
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
            data-cinematic="card"
            data-reveal="faq-item"
            className={cn(
              "border bg-[#FBF8F3] transition-[border-color,box-shadow] duration-300 will-change-transform rounded-lg",
              isOpen ? "border-[#461B22] shadow-md" : "border-[#E0D5C1] hover:border-[#461B22]/60"
            )}
          >
            <button
              id={buttonId}
              type="button"
              ref={(el) => {
                buttonRefs.current[idx] = el
              }}
              onClick={() => toggle(idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="w-full px-6 py-5 flex items-center justify-between text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#461B22] focus-visible:ring-inset group cursor-pointer"
            >
              <span className="font-serif text-xl sm:text-2xl text-[#461B22] group-hover:text-[#5A232C] transition-colors pr-4">
                {item.question}
              </span>
              <div className="p-1 rounded-full border border-[#E0D5C1] group-hover:border-[#461B22] transition-colors flex-shrink-0">
                <ChevronDown
                  className={cn(
                    "w-4 h-4 text-[#73503B] transition-transform duration-300",
                    isOpen && "rotate-180 text-[#461B22]"
                  )}
                  aria-hidden="true"
                />
              </div>
            </button>

            {/* Smooth Expandable Height Transition */}
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out px-6 text-[#523828] text-sm sm:text-base font-normal leading-relaxed font-sans",
                isOpen
                  ? "max-h-[600px] opacity-100 pb-6 pt-2 border-t border-[#73503B]/15"
                  : "max-h-0 opacity-0 pb-0 pt-0 border-t-0"
              )}
            >
              <p>{item.answer}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
