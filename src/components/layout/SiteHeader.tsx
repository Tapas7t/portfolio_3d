import React, { useState, useEffect } from 'react'
import { siteConfig } from '../../config/site'
import { MobileMenu } from '../navigation/MobileMenu'
import { ArrowUpRight } from 'lucide-react'

export const SiteHeader: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 px-6 sm:px-12 py-5 transition-all duration-300 flex items-center justify-between ${
          scrolled
            ? 'bg-[#100E10]/85 backdrop-blur-md border-b border-[#350D19]/40 shadow-lg'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        {/* Left: Work & Menu Actions */}
        <div className="flex items-center gap-6 sm:gap-8">
          <a
            href="#projects"
            className="font-sans text-xs uppercase tracking-[0.2em] text-[#E8E6E4] hover:text-[#FFFFFF] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#581526]"
          >
            Work
          </a>
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="font-sans text-xs uppercase tracking-[0.2em] text-[#858187] hover:text-[#FFFFFF] transition-colors flex items-center gap-1.5 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#581526]"
            aria-label="Open full site navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#581526]" />
            <span>Menu</span>
          </button>
        </div>

        {/* Center: Personal Wordmark */}
        <div className="absolute left-1/2 -translate-x-1/2 text-center">
          <a
            href="#hero"
            className="group flex flex-col items-center focus:outline-none focus-visible:ring-1 focus-visible:ring-[#581526]"
            aria-label={`${siteConfig.developer.name} - Return to Top`}
          >
            <span className="font-serif italic text-2xl sm:text-3xl text-[#F7F5F2] group-hover:text-[#FFFFFF] transition-colors tracking-tight">
              {siteConfig.developer.name}
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-[#858187] -mt-1 hidden sm:block">
              {siteConfig.developer.role}
            </span>
          </a>
        </div>

        {/* Right: Contact / Let's Talk CTA */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#350D19] bg-[#100E10]/80 hover:bg-[#350D19]/40 hover:border-[#581526] text-[#F7F5F2] hover:text-[#FFFFFF] transition-all font-sans text-xs uppercase tracking-wider group focus:outline-none focus-visible:ring-1 focus-visible:ring-[#581526]"
          >
            <span>Let's talk</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#858187] group-hover:text-[#FFFFFF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </header>

      {/* Accessible Full Navigation Drawer */}
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  )
}
