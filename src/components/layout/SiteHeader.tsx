import React, { useState, useEffect } from 'react'
import { siteConfig } from '../../config/site'
import { MobileMenu } from '../navigation/MobileMenu'
import { ArrowUpRight } from 'lucide-react'
import { useRadarDarkState } from '../radar/radarState'
import { scrollToAnchor } from '../../utils/navigation'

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
        className={`fixed top-0 left-0 right-0 z-50 px-6 sm:px-12 py-5 transition-all duration-500 flex items-center justify-between pointer-events-auto ${headerBackgroundClass}`}
      >
        {/* Left: Work & Menu Actions */}
        <div className="flex items-center gap-3 sm:gap-6">
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault()
              scrollToAnchor('#projects', { offset: -40, duration: 1.2 })
            }}
            className={`font-sans text-xs uppercase tracking-[0.2em] hover:-translate-y-0.5 active:translate-y-0 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2638] rounded px-2 min-h-[44px] inline-flex items-center justify-center cursor-pointer ${linkColorClass}`}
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
            onClick={(e) => {
              e.preventDefault()
              scrollToAnchor('#intro', { offset: 0, duration: 1.2 })
            }}
            className="group flex flex-col items-center min-h-[44px] justify-center focus:outline-none focus-visible:ring-1 focus-visible:ring-[#FF2638] rounded px-2 cursor-pointer"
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

        {/* Right: Resume (Dark Button Navigates to Resume Section) */}
        <div className="flex items-center">
          <a
            href="#resume"
            onClick={(e) => {
              e.preventDefault()
              scrollToAnchor('#resume', { offset: -40, duration: 1.2 })
            }}
            className={`inline-flex items-center justify-center min-h-[38px] sm:min-h-[44px] gap-1.5 px-4 py-2 rounded-full border transition-all font-sans text-xs uppercase tracking-wider group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A58] cursor-pointer ${
              isDark
                ? 'border-[#3D1820] bg-[#120F0F] hover:bg-[#1E1114] hover:border-[#C88A58] text-[#FBF8F3] shadow-[0_0_12px_rgba(0,0,0,0.6)]'
                : 'border-[#24171A] bg-[#191615] hover:bg-[#2A141A] hover:border-[#C88A58] text-[#FBF8F3] shadow-sm'
            } hover:-translate-y-0.5 active:scale-[0.97]`}
            aria-label="Navigate to Resume section"
            title="View and download Tapas Karmakar Resume"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#C88A58] group-hover:text-[#FFFFFF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </header>

      {/* Accessible Full Navigation Drawer */}
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  )
}
