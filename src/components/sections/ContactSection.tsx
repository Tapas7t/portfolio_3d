import React from 'react'
import { motion } from 'framer-motion'
import { SectionLabel } from '../ui/SectionLabel'
import { ContactLinks } from '../ui/ContactLinks'
import { useReducedMotion } from '../../hooks/useReducedMotion'

export const ContactSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section 
      id="contact" 
      className="py-24 sm:py-40 px-5 sm:px-12 max-w-[1440px] mx-auto border-t border-[#350D19]/40 scroll-mt-20 overflow-hidden"
      aria-label="Contact Section"
    >
      <div className="max-w-4xl mx-auto space-y-10 sm:space-y-12">
        <div className="text-center space-y-5 sm:space-y-6">
          <SectionLabel number="09" label="Dialogue / Inquiries" className="justify-center" />
          
          {/* Responsive Closing Statement with Line Reveals */}
          <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl xl:text-8xl text-[#F7F5F2] font-normal leading-tight tracking-tight break-words">
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                className="inline-block will-change-transform"
              >
                Have an idea
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={prefersReducedMotion ? false : { y: '100%', opacity: 0 }}
                whileInView={{ y: '0%', opacity: 1 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.14 }}
                className="italic text-[#E8E6E4] inline-block will-change-transform"
              >
                worth building?
              </motion.span>
            </span>
          </h2>
          
          {/* Supporting Line */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.26 }}
            className="font-sans text-base sm:text-xl lg:text-2xl text-[#9E98A3] font-light max-w-xl mx-auto will-change-transform"
          >
            Let's turn it into something real.
          </motion.p>
        </div>

        <ContactLinks />
      </div>
    </section>
  )
}
