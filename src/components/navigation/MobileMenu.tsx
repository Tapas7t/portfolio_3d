import React from 'react'
import { navigationLinks } from '../../config/navigation'
import { siteConfig } from '../../config/site'
import { socialConfig } from '../../config/social'
import { ArrowUpRight, X } from 'lucide-react'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null

  return (
    <div 
      className="fixed inset-0 z-50 bg-[#100E10] px-8 py-10 flex flex-col justify-between overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation Menu"
    >
      <div className="flex items-center justify-between pb-6 border-b border-[#350D19]/40">
        <span className="font-serif italic text-2xl text-[#F7F5F2]">
          {siteConfig.developer.name}
        </span>
        <button
          onClick={onClose}
          className="p-2 text-[#858187] hover:text-[#FFFFFF] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#581526]"
          aria-label="Close navigation menu"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="space-y-8 my-auto py-8">
        <p className="font-sans text-xs uppercase tracking-[0.25em] text-[#858187]">
          Index Navigation
        </p>
        <nav className="flex flex-col space-y-5">
          {navigationLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="group flex items-baseline gap-4 text-[#F7F5F2] hover:text-[#FFFFFF] transition-colors"
            >
              <span className="font-mono text-xs text-[#581526]">{link.number}</span>
              <span className="font-serif italic text-3xl sm:text-5xl group-hover:translate-x-2 transition-transform">
                {link.label}
              </span>
            </a>
          ))}
        </nav>
      </div>

      <div className="pt-8 border-t border-[#350D19]/40 space-y-4">
        <p className="font-sans text-xs uppercase tracking-[0.2em] text-[#858187]">
          Connect Directly
        </p>
        <div className="flex flex-wrap gap-4">
          {socialConfig
            .filter((item) => Boolean(item.url))
            .map((item) => (
              <a
                key={item.platform}
                href={item.url!}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-[#E8E6E4] hover:text-[#FFFFFF]"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#858187]" />
              </a>
            ))}
        </div>
        {siteConfig.contact.email && (
          <p className="font-sans text-xs text-[#858187]">
            {siteConfig.contact.email}
          </p>
        )}
      </div>
    </div>
  )
}
