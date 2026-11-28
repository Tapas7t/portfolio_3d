import React from 'react'
import { siteConfig } from '../../config/site'
import { sitemapLinks } from '../../config/navigation'
import { ArrowUp } from 'lucide-react'
import { useCardGridReveal } from '../../hooks/useCardGridReveal'
import { scrollToAnchor } from '../../utils/navigation'

const CURRENT_YEAR = new Date().getFullYear()

export const SiteFooter: React.FC = () => {
  const footerRef = useCardGridReveal<HTMLDivElement>({
    start: 'top 92%',
    stagger: 0.08,
    yDistance: 16,
    scaleFrom: 0.99,
  })

  const scrollToTop = () => {
    scrollToAnchor('#intro', { offset: 0, duration: 1.4 })
  }

  return (
    <footer className="relative z-20 border-t border-[#73503B]/25 bg-[#191615]/40 backdrop-blur-sm text-[#FBF8F3] px-5 sm:px-12 py-12 lg:py-16 overflow-hidden">
      <div className="max-w-[1440px] mx-auto flex flex-col justify-between gap-10 sm:gap-12">
        <div ref={footerRef} className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Identity & Wordmark */}
          <div data-reveal="card" className="md:col-span-5 space-y-3">
            <p className="font-serif italic text-3xl text-[#FBF8F3]">
              {siteConfig.developer.name}
            </p>
            <p className="font-sans text-xs uppercase tracking-[0.25em] text-[#C88A58]">
              {siteConfig.developer.role}
            </p>
            <p className="font-sans text-xs sm:text-sm text-[#E0D5C1] max-w-sm pt-2 leading-relaxed font-light">
              {siteConfig.developer.heroSupporting}
            </p>
          </div>

          {/* Quick Sitemap */}
          <div data-reveal="card" className="md:col-span-5">
            <p className="font-sans text-xs uppercase tracking-[0.2em] text-[#C88A58] mb-4">
              Index Sitemap
            </p>
            <nav className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs uppercase tracking-wider text-[#E0D5C1]">
              {sitemapLinks.map((link) => {
                const targetHref = link.href
                return (
                  <a
                    key={link.href}
                    href={targetHref}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToAnchor(targetHref, { offset: -40, duration: 1.2 })
                    }}
                    className="hover:text-[#FBF8F3] hover:-translate-y-0.5 active:scale-95 transition-all min-h-[44px] inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A58] rounded px-1.5 cursor-pointer"
                  >
                    {link.label}
                  </a>
                )
              })}
            </nav>
          </div>

          {/* Back to Top */}
          <div data-reveal="card" className="md:col-span-2 flex md:justify-end">
            <button
              onClick={scrollToTop}
              className="group inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 border border-[#73503B]/40 rounded-full text-xs font-sans uppercase tracking-wider text-[#E0D5C1] hover:text-[#FBF8F3] hover:border-[#C88A58] hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A58]"
              aria-label="Back to top of page"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5 text-[#C88A58] transition-transform duration-300 group-hover:-translate-y-1" />
            </button>
          </div>
        </div>

        {/* Bottom Metadata */}
        <div className="pt-8 border-t border-[#73503B]/20 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-xs text-[#E0D5C1]">
          <p>© {CURRENT_YEAR} {siteConfig.developer.name}. All rights reserved.</p>
          <p className="font-mono text-[11px] text-[#C88A58] text-center sm:text-right">
            Editorial 3D Web Architecture • Built with React, Three.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
