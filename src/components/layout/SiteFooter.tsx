import React from 'react'
import { siteConfig } from '../../config/site'
import { navigationLinks } from '../../config/navigation'
import { ArrowUp } from 'lucide-react'

export const SiteFooter: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-[#350D19]/40 bg-[#100E10] px-6 sm:px-12 py-12 lg:py-16">
      <div className="max-w-[1360px] mx-auto flex flex-col justify-between gap-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Identity & Statement */}
          <div className="md:col-span-6 space-y-3">
            <p className="font-serif italic text-3xl text-[#F7F5F2]">
              {siteConfig.developer.name}
            </p>
            <p className="font-sans text-xs uppercase tracking-[0.25em] text-[#858187]">
              {siteConfig.developer.role}
            </p>
            <p className="font-sans text-sm text-[#858187] max-w-md pt-2 leading-relaxed">
              {siteConfig.developer.headline}
            </p>
          </div>

          {/* Quick Sitemap */}
          <div className="md:col-span-4">
            <p className="font-sans text-xs uppercase tracking-[0.2em] text-[#858187] mb-4">
              Index
            </p>
            <nav className="grid grid-cols-2 gap-2 text-xs uppercase tracking-wider text-[#E8E6E4]">
              {navigationLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-[#FFFFFF] transition-colors py-1 focus:outline-none focus-visible:text-[#FFFFFF]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Back to Top */}
          <div className="md:col-span-2 flex md:justify-end">
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 p-3 border border-[#350D19] rounded-full text-[#858187] hover:text-[#FFFFFF] hover:border-[#581526] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#581526]"
              aria-label="Back to top of page"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Metadata */}
        <div className="pt-8 border-t border-[#350D19]/20 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-xs text-[#858187]">
          <p>© {currentYear} {siteConfig.developer.name}. All rights reserved.</p>
          <p className="font-mono text-[11px] text-[#858187]">
            Architected with React, Three.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
