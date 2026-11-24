import React, { useEffect, useState } from 'react'
import { navigationLinks } from '../../config/navigation'
import { cn } from '../../utils/cn'

export const FloatingNavigation: React.FC = () => {
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const handleScroll = () => {
      const sections = navigationLinks.map((link) => link.href.substring(1))
      const scrollPosition = window.scrollY + window.innerHeight * 0.35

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

  return (
    <nav 
      aria-label="Floating section navigation"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 hidden md:flex items-center gap-1 p-1.5 rounded-full backdrop-blur-xl bg-[#100E10]/80 border border-[#350D19]/60 shadow-2xl"
    >
      {navigationLinks.map((link) => {
        const isActive = activeSection === link.href.substring(1)
        return (
          <a
            key={link.href}
            href={link.href}
            aria-current={isActive ? 'true' : undefined}
            className={cn(
              "px-3.5 py-1.5 rounded-full font-sans text-xs tracking-wider transition-all duration-300 flex items-center gap-1.5 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#581526]",
              isActive
                ? "bg-[#350D19] text-[#FFFFFF] shadow-sm"
                : "text-[#858187] hover:text-[#F7F5F2] hover:bg-[#350D19]/30"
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
