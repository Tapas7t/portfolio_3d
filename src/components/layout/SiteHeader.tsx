import React, { useState, useEffect } from 'react'
import { siteConfig } from '../../config/site'
import { MobileMenu } from '../navigation/MobileMenu'
import { ArrowUpRight } from 'lucide-react'

export const SiteHeader: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const heroEl = document.getElementById('hero')
      const heroTop = heroEl ? heroEl.offsetTop : window.innerHeight
      // Keep header minimal and unobtrusive during Scene 00; activate frosted blur as Hero enters
      setScrolled(window.scrollY > heroTop * 0.4)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 px-6 sm:px-12 py-5 transition-all duration-300 flex items-center justify-between ${scrolled
            ? 'bg-[#FBF8F3]/90 backdrop-blur-md border-b border-[#E0D5C1] shadow-sm text-[#191615]'
            : 'bg-transparent border-b border-transparent text-[#191615] opacity-80 hover:opacity-100 transition-opacity duration-500'
          }`}
      >
        {/* Left: Work & Menu Actions */}
        <div className="flex items-center gap-6 sm:gap-8">
          <a
            href="#projects"
            className="font-sans text-xs uppercase tracking-[0.2em] text-[#523828] hover:text-[#461B22] hover:-translate-y-0.5 active:translate-y-0 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#461B22] rounded px-1"
          >
            Work
          </a>
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="font-sans text-xs uppercase tracking-[0.2em] text-[#73503B] hover:text-[#461B22] hover:-translate-y-0.5 active:scale-95 transition-all flex items-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#461B22] rounded px-1 cursor-pointer"
            aria-label="Open full site navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#C88A58]" />
            <span>Menu</span>
          </button>
        </div>

        {/* Center: Personal Wordmark */}
        <div className="absolute left-1/2 -translate-x-1/2 text-center">
          <a
            href="#intro"
            className="group flex flex-col items-center focus:outline-none focus-visible:ring-1 focus-visible:ring-[#461B22]"
            aria-label={`${siteConfig.developer.name} - Return to Top`}
          >
            <span className="font-serif italic text-2xl sm:text-3xl text-[#461B22] group-hover:text-[#5A232C] transition-colors tracking-tight">
              {siteConfig.developer.name}
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-[#73503B] -mt-1 hidden sm:block">
              {siteConfig.developer.role}
            </span>
          </a>
        </div>

        {/* Right: Contact / Let's Talk CTA */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#461B22] bg-[#461B22] hover:bg-[#5A232C] hover:border-[#5A232C] hover:-translate-y-0.5 active:scale-[0.97] text-[#FBF8F3] transition-all font-sans text-xs uppercase tracking-wider group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#461B22]"
          >
            <span>Let's talk</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#C88A58] group-hover:text-[#FBF8F3] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </header>

      {/* Accessible Full Navigation Drawer */}
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  )
}
