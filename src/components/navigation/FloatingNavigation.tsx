import React, { useEffect, useState } from 'react'
import { navigationLinks } from '../../config/navigation'
import { cn } from '../../utils/cn'

export const FloatingNavigation: React.FC = () => {
  const [activeSection, setActiveSection] = useState('hero')
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      // Surface pale navigation capsule only after scrolling past the hero fold (280px)
      setIsVisible(currentScrollY > 280)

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
    ['hero', 'narrative', 'about', 'capabilities', 'projects', 'philosophy', 'contact'].includes(
      l.href.substring(1)
    )
  )

  return (
    <nav
      aria-label="Floating section navigation capsule"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 max-w-[90vw] overflow-x-auto no-scrollbar flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#F7F5F2]/95 text-[#100E10] backdrop-blur-xl border border-[#E8E6E4] shadow-2xl transition-all duration-500 animate-in fade-in slide-in-from-bottom-4"
    >
      {capsuleLinks.map((link) => {
        const isActive = activeSection === link.href.substring(1)
        return (
          <a
            key={link.href}
            href={link.href}
            aria-current={isActive ? 'true' : undefined}
            className={cn(
              "px-3 py-1 rounded-full font-sans text-xs tracking-wider transition-all duration-300 flex items-center gap-1.5 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#581526] active:scale-95",
              isActive
                ? "bg-[#100E10] text-[#F7F5F2] shadow-sm font-medium scale-[1.02]"
                : "text-[#581526] hover:bg-[#100E10]/10 hover:text-[#100E10] hover:-translate-y-0.5"
            )}
          >
            {isActive && (
              <span className="w-1.5 h-1.5 rounded-full bg-[#E24A6F] animate-pulse" aria-hidden="true" />
            )}
            <span className="font-mono text-[10px] opacity-75">{link.number}</span>
            <span className="capitalize">{link.label}</span>
          </a>
        )
      })}
    </nav>
  )
}
