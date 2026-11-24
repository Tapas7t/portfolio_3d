import React, { useState } from 'react'
import { siteConfig } from '../../config/site'
import { socialConfig } from '../../config/social'
import { Copy, Check, ArrowUpRight, FileText } from 'lucide-react'

export const ContactLinks: React.FC = () => {
  const [copied, setCopied] = useState(false)
  const email = siteConfig.contact.email

  const handleCopy = () => {
    if (!email) return
    navigator.clipboard.writeText(email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  return (
    <div className="space-y-8">
      {/* Primary Email Clipboard Box */}
      <div className="p-8 border border-[#350D19] bg-gradient-to-br from-[#100E10] via-[#1A0B12]/40 to-[#100E10]">
        <p className="font-sans text-xs uppercase tracking-[0.25em] text-[#858187] mb-3">
          Direct Electronic Mail
        </p>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          {email ? (
            <a
              href={`mailto:${email}`}
              className="font-serif italic text-2xl sm:text-3xl lg:text-4xl text-[#F7F5F2] hover:text-[#FFFFFF] transition-colors underline decoration-[#581526] underline-offset-8"
            >
              {email}
            </a>
          ) : (
            <div className="space-y-1">
              <span className="font-serif italic text-2xl sm:text-3xl text-[#E8E6E4]">
                Email Configurable
              </span>
              <p className="font-mono text-xs text-[#858187]">
                Set in <code className="text-[#581526]">src/config/site.ts</code>
              </p>
            </div>
          )}

          {email && (
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-wider font-mono border border-[#350D19] bg-[#100E10] text-[#E8E6E4] hover:border-[#581526] hover:text-[#FFFFFF] transition-all focus:outline-none focus-visible:ring-1 focus-visible:ring-[#581526]"
              aria-label="Copy email address"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#858187]" />
                  <span>Copy Address</span>
                </>
              )}
            </button>
          )}
        </div>
        <p className="font-sans text-xs text-[#858187] mt-4">
          {siteConfig.contact.locationNotice}
        </p>
      </div>

      {/* Ruled Social & Resume Links Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {socialConfig.map((item) => {
          const isConfigured = Boolean(item.url)
          return (
            <div
              key={item.label}
              className={`p-5 border border-[#350D19]/50 bg-[#100E10] flex flex-col justify-between ${
                isConfigured ? "hover:border-[#581526] hover:bg-[#350D19]/10" : "opacity-80"
              } transition-all`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-sans text-[11px] uppercase tracking-wider text-[#858187]">
                  {item.label}
                </span>
                {item.platform === 'resume' ? (
                  <FileText className="w-3.5 h-3.5 text-[#581526]" />
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#581526]" />
                )}
              </div>

              {isConfigured && item.url ? (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between text-sm text-[#F7F5F2] hover:text-[#FFFFFF] font-medium transition-colors"
                >
                  <span>Open {item.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#858187]" />
                </a>
              ) : (
                <div className="space-y-0.5">
                  <span className="text-xs font-mono text-[#E8E6E4]">Configurable Slot</span>
                  <p className="text-[10px] font-sans text-[#858187]">{item.handle}</p>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
