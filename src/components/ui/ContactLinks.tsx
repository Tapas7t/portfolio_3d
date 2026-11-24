import React, { useState } from 'react'
import { siteConfig } from '../../config/site'
import { socialConfig } from '../../config/social'
import { Copy, Check, ArrowUpRight } from 'lucide-react'

export const ContactLinks: React.FC = () => {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(siteConfig.contact.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  return (
    <div className="space-y-8">
      {/* Primary Email Clipboard Interaction */}
      <div className="p-8 border border-[#350D19] bg-gradient-to-br from-[#100E10] via-[#350D19]/20 to-[#100E10]">
        <p className="font-sans text-xs uppercase tracking-[0.2em] text-[#858187] mb-2">
          Direct Inquiries
        </p>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="font-serif italic text-2xl sm:text-3xl lg:text-4xl text-[#F7F5F2] hover:text-[#FFFFFF] transition-colors underline decoration-[#581526] underline-offset-8"
          >
            {siteConfig.contact.email}
          </a>
          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-wider font-mono border border-[#350D19] bg-[#100E10] text-[#E8E6E4] hover:border-[#581526] hover:text-[#FFFFFF] transition-all focus:outline-none focus-visible:ring-1 focus-visible:ring-[#581526]"
            aria-label="Copy email address to clipboard"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>Copied to Clipboard</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#858187]" />
                <span>Copy Email</span>
              </>
            )}
          </button>
        </div>
        <p className="font-sans text-xs text-[#858187] mt-4">
          {siteConfig.contact.locationNotice}
        </p>
      </div>

      {/* Social Platforms Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {socialConfig.map((item) => (
          <a
            key={item.platform}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-5 border border-[#350D19]/40 bg-[#100E10] hover:border-[#581526] hover:bg-[#350D19]/10 transition-all group flex items-center justify-between focus:outline-none focus-visible:ring-1 focus-visible:ring-[#581526]"
          >
            <div>
              <p className="font-sans text-[11px] uppercase tracking-wider text-[#858187]">
                {item.platform}
              </p>
              <p className="font-sans text-sm text-[#F7F5F2] group-hover:text-[#FFFFFF] transition-colors font-medium">
                {item.label}
              </p>
            </div>
            <ArrowUpRight className="w-4 h-4 text-[#858187] group-hover:text-[#FFFFFF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        ))}
      </div>
    </div>
  )
}
