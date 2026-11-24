import React, { useEffect, useState } from 'react'
import { navigationLinks } from '../../config/navigation'
import { cn } from '../../utils/cn'

export const FloatingNavigation: React.FC = () => {
  const [activeSection, setActiveSection] = useState('hero')
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Reveal the pale capsule only after scrolling past the first 250px
      const currentScrollY = window.scrollY
      setIsVisible(currentScrollY > 250)

      const sections = navigationLinks.map((link) => link.href.substring(1))
      const scrollPosition = currentScrollY + window.innerHeight * 0.35

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId)
        if (el) {
          const top = el.offsetTop
          const height = el.offsetHeight
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId)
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

  return (
    <nav
      aria-label="Floating capsule navigation"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#F7F5F2]/90 text-[#100E10] backdrop-blur-xl border border-[#E8E6E4] shadow-2xl transition-all duration-500 animate-in fade-in slide-in-from-bottom-3"
    >
      {navigationLinks.slice(0, 6).map((link) => {
        const isActive = activeSection === link.href.substring(1)
        return (
          <a
            key={link.href}
            href={link.href}
            aria-current={isActive ? 'true' : undefined}
            className={cn(
              "px-3 py-1 rounded-full font-sans text-xs tracking-wider transition-all duration-300 flex items-center gap-1.5 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#350D19]",
              isActive
                ? "bg-[#100E10] text-[#F7F5F2] shadow-sm font-medium"
                : "text-[#581526] hover:bg-[#100E10]/10 hover:text-[#100E10]"
            )}
          >
            <span className="font-mono text-[10px] opacity-70">{link.number}</span>
            <span className="capitalize">{link.label}</span>
          </a>
        )
      })}
    </nav>
  )
}
