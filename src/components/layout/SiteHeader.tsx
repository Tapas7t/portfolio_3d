import React, { useState, useEffect } from 'react'
import { siteConfig } from '../../config/site'
import { MobileMenu } from '../navigation/MobileMenu'
import { ArrowUpRight } from 'lucide-react'
import { useRadarDarkState } from '../radar/radarState'

export const SiteHeader: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { isDark } = useRadarDarkState()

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

  const headerBackgroundClass = isDark
    ? 'bg-[#191615]/90 backdrop-blur-md border-b border-[#3D1820] shadow-lg text-[#FBF8F3]'
    : scrolled
    ? 'bg-[#FBF8F3]/90 backdrop-blur-md border-b border-[#E0D5C1] shadow-sm text-[#191615]'
    : 'bg-transparent border-b border-transparent text-[#191615] opacity-80 hover:opacity-100 transition-opacity duration-500'

  const linkColorClass = isDark
    ? 'text-[#E0D5C1] hover:text-[#FF4A5A]'
    : 'text-[#523828] hover:text-[#461B22]'

  const menuButtonColorClass = isDark
    ? 'text-[#E0D5C1] hover:text-[#FF4A5A]'
    : 'text-[#73503B] hover:text-[#461B22]'

  const wordmarkTitleClass = isDark
    ? 'text-[#FFC488] group-hover:text-[#FFE4E8]'
    : 'text-[#461B22] group-hover:text-[#5A232C]'

  const wordmarkRoleClass = isDark
    ? 'text-[#C88A58]'
    : 'text-[#73503B]'

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 px-6 sm:px-12 py-5 transition-all duration-500 flex items-center justify-between ${headerBackgroundClass}`}
      >
        {/* Left: Work & Menu Actions */}
        <div className="flex items-center gap-4 sm:gap-8">
          <a
            href="#projects"
            className={`font-sans text-xs uppercase tracking-[0.2em] hover:-translate-y-0.5 active:translate-y-0 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2638] rounded px-2 min-h-[44px] min-w-[44px] inline-flex items-center justify-center ${linkColorClass}`}
          >
            Work
          </a>
          <button
            onClick={() => setMobileMenuOpen(true)}
            className={`font-sans text-xs uppercase tracking-[0.2em] hover:-translate-y-0.5 active:scale-95 transition-all flex items-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2638] rounded px-2 min-h-[44px] min-w-[44px] inline-flex items-center justify-center cursor-pointer ${menuButtonColorClass}`}
            aria-label="Open full site navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <span className={`w-1.5 h-1.5 rounded-full transition-colors ${isDark ? 'bg-[#FF2638] shadow-[0_0_6px_#FF2638]' : 'bg-[#C88A58]'}`} />
            <span>Menu</span>
          </button>
        </div>

        {/* Center: Personal Wordmark */}
        <div className="absolute left-1/2 -translate-x-1/2 text-center pointer-events-auto">
          <a
            href="#intro"
            className="group flex flex-col items-center min-h-[44px] justify-center focus:outline-none focus-visible:ring-1 focus-visible:ring-[#FF2638] rounded px-2"
            aria-label={`${siteConfig.developer.name} - Return to Top`}
          >
            <span className={`font-serif italic text-xl sm:text-3xl transition-colors tracking-tight whitespace-nowrap ${wordmarkTitleClass}`}>
              {siteConfig.developer.name}
            </span>
            <span className={`font-mono text-[9px] uppercase tracking-[0.3em] -mt-1 hidden sm:block transition-colors ${wordmarkRoleClass}`}>
              {siteConfig.developer.role}
            </span>
          </a>
        </div>

        {/* Right: Contact / Let's Talk CTA */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className={`inline-flex items-center justify-center min-h-[44px] gap-1.5 px-3.5 sm:px-4 py-2 rounded-full border transition-all font-sans text-xs uppercase tracking-wider group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2638] ${
              isDark
                ? 'border-[#FF2638]/60 bg-[#3D121B] hover:bg-[#461B22] text-[#FBF8F3] shadow-[0_0_12px_rgba(255,38,56,0.25)]'
                : 'border-[#461B22] bg-[#461B22] hover:bg-[#5A232C] hover:border-[#5A232C] text-[#FBF8F3]'
            } hover:-translate-y-0.5 active:scale-[0.97]`}
          >
            <span className="hidden xs:inline">Let's talk</span>
            <span className="xs:hidden">Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#C88A58] group-hover:text-[#FBF8F3] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </header>

      {/* Accessible Full Navigation Drawer */}
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  )
}
