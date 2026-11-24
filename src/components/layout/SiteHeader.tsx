import React, { useState } from 'react'
import { siteConfig } from '../../config/site'
import { navigationLinks } from '../../config/navigation'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { MobileMenu } from '../navigation/MobileMenu'

export const SiteHeader: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-6 sm:px-12 py-6 flex items-center justify-between backdrop-blur-md bg-[#100E10]/70 border-b border-[#350D19]/30 transition-all">
      {/* Brand / Identity */}
      <a 
        href="#hero" 
        className="group flex flex-col focus:outline-none focus-visible:ring-1 focus-visible:ring-[#581526]"
        aria-label="Back to top"
      >
        <span className="font-serif italic text-2xl sm:text-3xl tracking-tight text-[#F7F5F2] group-hover:text-[#FFFFFF] transition-colors">
          {siteConfig.developer.name}
        </span>
        <span className="font-sans text-[11px] uppercase tracking-[0.25em] text-[#858187] -mt-1">
          {siteConfig.developer.role}
        </span>
      </a>

      {/* Desktop Quick Nav Links */}
      <nav className="hidden lg:flex items-center gap-8 font-sans text-xs uppercase tracking-widest text-[#858187]">
        {navigationLinks.slice(0, 4).map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="hover:text-[#F7F5F2] transition-colors flex items-center gap-1.5 focus:outline-none focus-visible:text-[#FFFFFF]"
          >
            <span className="text-[10px] text-[#581526] font-mono">{link.number}</span>
            <span>{link.label}</span>
          </a>
        ))}
      </nav>

      {/* Right Action & Mobile Toggle */}
      <div className="flex items-center gap-4">
        <a
          href="#contact"
          className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#350D19] bg-[#100E10] text-[#F7F5F2] hover:border-[#581526] hover:bg-[#350D19]/20 transition-all font-sans text-xs uppercase tracking-wider group focus:outline-none focus-visible:ring-1 focus-visible:ring-[#581526]"
        >
          <span>Initiate Contact</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#858187] group-hover:text-[#F7F5F2] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 text-[#F7F5F2] hover:text-[#FFFFFF] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#581526] lg:hidden"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </header>
  )
}
