import React, { useEffect, useState } from 'react'
import { navigationLinks } from '../../config/navigation'
import { cn } from '../../utils/cn'
import { useRadarDarkState } from '../radar/radarState'

export const FloatingNavigation: React.FC = () => {
  const [activeSection, setActiveSection] = useState('hero')
  const [isVisible, setIsVisible] = useState(false)
  const { isDark } = useRadarDarkState()

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      const heroEl = document.getElementById('hero')
      const heroTop = heroEl ? heroEl.offsetTop : window.innerHeight
      // Surface pale navigation capsule only after entering the hero section
      setIsVisible(currentScrollY > heroTop - 120)

      const sections = navigationLinks.map((link) => link.href.substring(1))
      const scrollPosition = currentScrollY + window.innerHeight * 0.4

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el) {
          const top = el.offsetTop
          if (scrollPosition >= top) {
            setActiveSection(sections[i])
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  if (!isVisible) return null

  // Core navigation milestones for the floating capsule
  const capsuleLinks = navigationLinks.filter((l) =>
    ['hero', 'narrative', 'about', 'capabilities', 'philosophy', 'facts', 'projects', 'contact'].includes(
      l.href.substring(1)
    )
  )

  return (
    <nav
      aria-label="Floating section navigation capsule"
      className={cn(
        "fixed bottom-6 left-1/2 -translate-x-1/2 z-40 max-w-[90vw] overflow-x-auto no-scrollbar hidden md:flex items-center gap-1 px-3 py-1.5 rounded-full backdrop-blur-xl transition-all duration-500 animate-in fade-in slide-in-from-bottom-4",
        isDark
          ? "bg-[#1E1114]/95 text-[#FBF8F3] border border-[#461B22]/70 shadow-[0_8px_32px_rgba(0,0,0,0.65)]"
          : "bg-[#FBF8F3]/95 text-[#191615] border border-[#E0D5C1] shadow-xl"
      )}
    >
      {capsuleLinks.map((link) => {
        const isActive = activeSection === link.href.substring(1)
        return (
          <a
            key={link.href}
            href={link.href}
            aria-current={isActive ? 'true' : undefined}
            className={cn(
              "px-3 py-1.5 min-h-[36px] rounded-full font-sans text-xs tracking-wider transition-all duration-300 flex items-center gap-1.5 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2638] active:scale-95",
              isActive
                ? "bg-[#461B22] text-[#FBF8F3] shadow-md font-medium scale-[1.02] border border-[#FF2638]/40"
                : isDark
                ? "text-[#D5C7B5] hover:bg-[#461B22]/60 hover:text-[#FBF8F3] hover:-translate-y-0.5"
                : "text-[#73503B] hover:bg-[#F0E6D6] hover:text-[#461B22] hover:-translate-y-0.5"
            )}
          >
            {isActive && (
              <span className="w-1.5 h-1.5 rounded-full bg-[#C88A58] animate-pulse" aria-hidden="true" />
            )}
            <span className={cn("font-mono text-[10px] opacity-75", isDark ? "text-[#C88A58]" : "")}>{link.number}</span>
            <span className="capitalize">{link.label}</span>
          </a>
        )
      })}
    </nav>
  )
}
