import React, { useEffect, useRef } from 'react'
import { navigationLinks } from '../../config/navigation'
import { siteConfig } from '../../config/site'
import { socialConfig } from '../../config/social'
import { ArrowUpRight, X } from 'lucide-react'
import { scrollToAnchor } from '../../utils/navigation'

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
      className="fixed inset-0 z-50 bg-[#FBF8F3]/98 backdrop-blur-2xl px-6 sm:px-12 py-8 flex flex-col justify-between overflow-y-auto animate-in fade-in duration-300 text-[#191615]"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation Menu Drawer"
    >
      {/* Top Header Bar */}
      <div className="flex items-center justify-between pb-6 border-b border-[#E0D5C1]">
        <a
          href="#hero"
          onClick={onClose}
          className="font-serif italic text-2xl sm:text-3xl text-[#461B22] hover:text-[#5A232C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#461B22] rounded px-1"
        >
          {siteConfig.developer.name}
        </a>

        <button
          ref={closeButtonRef}
          onClick={onClose}
          className="p-2.5 rounded-full border border-[#E0D5C1] bg-[#FBF8F3] text-[#523828] hover:text-[#461B22] hover:border-[#461B22] hover:bg-[#F0E6D6] active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#461B22]"
          aria-label="Close navigation menu (Escape)"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Navigation Links */}
      <div className="space-y-6 my-auto py-8">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#73503B]">
          Index Sitemap
        </p>
        <nav className="flex flex-col space-y-2.5 sm:space-y-3.5">
          {navigationLinks.map((link) => {
            const targetHref = link.href
            return (
              <a
                key={link.href}
                href={targetHref}
                onClick={(e) => {
                  e.preventDefault()
                  onClose()
                  setTimeout(() => {
                    scrollToAnchor(targetHref, { offset: -30, duration: 1.2 })
                  }, 80)
                }}
                className="group flex items-center gap-3 text-[#191615] hover:text-[#461B22] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#461B22] rounded px-2 py-1 cursor-pointer"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#C88A58] group-hover:scale-125 transition-transform" aria-hidden="true" />
                <span className="font-serif italic text-2xl sm:text-4xl group-hover:translate-x-3 transition-transform duration-300">
                  {link.label}
                </span>
              </a>
            )
          })}
          {/* Direct Resume Nav Item for Mobile */}
          <a
            href="#resume"
            onClick={(e) => {
              e.preventDefault()
              onClose()
              setTimeout(() => {
                scrollToAnchor('#resume', { offset: -30, duration: 1.2 })
              }, 80)
            }}
            className="group flex items-center gap-3 text-[#191615] hover:text-[#461B22] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#461B22] rounded px-2 py-1 cursor-pointer"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#C88A58] group-hover:scale-125 transition-transform" aria-hidden="true" />
            <span className="font-serif italic text-2xl sm:text-4xl group-hover:translate-x-3 transition-transform duration-300">
              Resume
            </span>
          </a>
        </nav>
      </div>

      {/* Footer Direct Inquiries */}
      <div className="pt-8 border-t border-[#E0D5C1] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="font-sans text-[11px] uppercase tracking-wider text-[#73503B]">
            Direct Inquiries
          </p>
          {siteConfig.contact.email ? (
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="font-mono text-xs text-[#461B22] hover:text-[#5A232C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#461B22]"
            >
              {siteConfig.contact.email}
            </a>
          ) : (
            <span className="font-mono text-xs text-[#73503B]">
              Configurable in src/config/site.ts
            </span>
          )}
        </div>

        {/* Social Anchors */}
        <div className="flex flex-wrap gap-4">
          {socialConfig.map((item) => {
            const isResume = item.platform === 'resume'
            return (
              <a
                key={item.label}
                href={item.url!}
                target="_blank"
                rel="noopener noreferrer"
                download={isResume ? "Tapas-Karmakar-Resume.pdf" : undefined}
                className="group/soc inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#523828] hover:text-[#461B22] hover:-translate-y-0.5 active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#461B22] rounded px-1 py-0.5"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C88A58] group-hover/soc:text-[#461B22] group-hover/soc:translate-x-0.5 group-hover/soc:-translate-y-0.5 transition-transform" />
              </a>
            )
          })}
        </div>
      </div>
    </div>
  )
}
