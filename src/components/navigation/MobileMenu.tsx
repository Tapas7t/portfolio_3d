import React, { useEffect, useRef } from 'react'
import { navigationLinks } from '../../config/navigation'
import { siteConfig } from '../../config/site'
import { socialConfig } from '../../config/social'
import { ArrowUpRight, X } from 'lucide-react'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previousActiveElement = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (isOpen) {
      previousActiveElement.current = document.activeElement as HTMLElement
      // Lock background scrolling
      document.body.style.overflow = 'hidden'
      // Focus close button on mount
      setTimeout(() => {
        closeButtonRef.current?.focus()
      }, 50)

      // Listen for Escape key
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          e.preventDefault()
          onClose()
        }
      }

      window.addEventListener('keydown', handleKeyDown)
      return () => {
        document.body.style.overflow = ''
        window.removeEventListener('keydown', handleKeyDown)
        // Restore focus to opener
        previousActiveElement.current?.focus()
      }
    } else {
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 bg-[#100E10]/98 backdrop-blur-2xl px-6 sm:px-12 py-8 flex flex-col justify-between overflow-y-auto animate-in fade-in duration-300"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation Menu Drawer"
    >
      {/* Top Header Bar */}
      <div className="flex items-center justify-between pb-6 border-b border-[#350D19]/50">
        <a
          href="#hero"
          onClick={onClose}
          className="font-serif italic text-2xl sm:text-3xl text-[#F7F5F2] hover:text-[#FFFFFF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#581526] rounded px-1"
        >
          {siteConfig.developer.name}
        </a>

        <button
          ref={closeButtonRef}
          onClick={onClose}
          className="p-2.5 rounded-full border border-[#350D19] bg-[#100E10] text-[#E8E6E4] hover:text-[#FFFFFF] hover:border-[#581526] hover:bg-[#350D19]/30 active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#581526]"
          aria-label="Close navigation menu (Escape)"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Navigation Links */}
      <div className="space-y-6 my-auto py-8">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#B9B2B2]">
          Index Sitemap
        </p>
        <nav className="flex flex-col space-y-4">
          {navigationLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="group flex items-baseline gap-4 text-[#F7F5F2] hover:text-[#FFFFFF] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#581526] rounded px-2 py-1"
            >
              <span className="font-mono text-xs text-[#D98A9D] font-medium">{link.number}</span>
              <span className="font-serif italic text-3xl sm:text-5xl group-hover:translate-x-3 transition-transform duration-300">
                {link.label}
              </span>
            </a>
          ))}
        </nav>
      </div>

      {/* Footer Direct Inquiries */}
      <div className="pt-8 border-t border-[#350D19]/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="font-sans text-[11px] uppercase tracking-wider text-[#B9B2B2]">
            Direct Inquiries
          </p>
          {siteConfig.contact.email ? (
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="font-mono text-xs text-[#E8E6E4] hover:text-[#FFFFFF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#581526]"
            >
              {siteConfig.contact.email}
            </a>
          ) : (
            <span className="font-mono text-xs text-[#B9B2B2]">
              Configurable in src/config/site.ts
            </span>
          )}
        </div>

        {/* Social Anchors */}
        <div className="flex flex-wrap gap-4">
          {socialConfig
            .filter((item) => Boolean(item.url))
            .map((item) => (
              <a
                key={item.label}
                href={item.url!}
                target="_blank"
                rel="noopener noreferrer"
                className="group/soc inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#E8E6E4] hover:text-[#FFFFFF] hover:-translate-y-0.5 active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#581526] rounded px-1 py-0.5"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#B9B2B2] group-hover/soc:text-[#FFFFFF] group-hover/soc:translate-x-0.5 group-hover/soc:-translate-y-0.5 transition-transform" />
              </a>
            ))}
        </div>
      </div>
    </div>
  )
}
