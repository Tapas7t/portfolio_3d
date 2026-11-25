import React from 'react'
import { siteConfig } from '../../config/site'
import { navigationLinks } from '../../config/navigation'
import { ArrowUp } from 'lucide-react'
import { useCardGridReveal } from '../../hooks/useCardGridReveal'

const CURRENT_YEAR = new Date().getFullYear()

export const SiteFooter: React.FC = () => {
  const footerRef = useCardGridReveal<HTMLDivElement>({
    start: 'top 92%',
    stagger: 0.08,
    yDistance: 16,
    scaleFrom: 0.99,
  })

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-[#350D19]/40 bg-[#100E10] px-5 sm:px-12 py-12 lg:py-16 overflow-hidden">
      <div className="max-w-[1440px] mx-auto flex flex-col justify-between gap-10 sm:gap-12">
        <div ref={footerRef} className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Identity & Wordmark */}
          <div data-reveal="card" className="md:col-span-5 space-y-3">
            <p className="font-serif italic text-3xl text-[#F7F5F2]">
              {siteConfig.developer.name}
            </p>
            <p className="font-sans text-xs uppercase tracking-[0.25em] text-[#B9B2B2]">
              {siteConfig.developer.role}
            </p>
            <p className="font-sans text-xs sm:text-sm text-[#B9B2B2] max-w-sm pt-2 leading-relaxed font-light">
              {siteConfig.developer.heroSupporting}
            </p>
          </div>

          {/* Quick Sitemap */}
          <div data-reveal="card" className="md:col-span-5">
            <p className="font-sans text-xs uppercase tracking-[0.2em] text-[#B9B2B2] mb-4">
              Index Sitemap
            </p>
            <nav className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs uppercase tracking-wider text-[#E8E6E4]">
              {navigationLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-[#FFFFFF] hover:-translate-y-0.5 active:scale-95 transition-all py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#581526] rounded px-1"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Back to Top */}
          <div data-reveal="card" className="md:col-span-2 flex md:justify-end">
            <button
              onClick={scrollToTop}
              className="group inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 border border-[#350D19] rounded-full text-xs font-sans uppercase tracking-wider text-[#B9B2B2] hover:text-[#FFFFFF] hover:border-[#581526] hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E24A6F]"
              aria-label="Back to top of page"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-1" />
            </button>
          </div>
        </div>

        {/* Bottom Metadata */}
        <div className="pt-8 border-t border-[#350D19]/20 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-xs text-[#B9B2B2]">
          <p>© {CURRENT_YEAR} {siteConfig.developer.name}. All rights reserved.</p>
          <p className="font-mono text-[11px] text-[#B9B2B2] text-center sm:text-right">
            Editorial 3D Web Architecture • Built with React, Three.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
