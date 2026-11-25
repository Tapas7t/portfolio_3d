import React, { useState } from 'react'
import { siteConfig } from '../../config/site'
import { socialConfig } from '../../config/social'
import { Copy, Check, ArrowUpRight, Send, Mail } from 'lucide-react'
import { useCardGridReveal } from '../../hooks/useCardGridReveal'

export const ContactLinks: React.FC = () => {
  const [copied, setCopied] = useState(false)
  const [noteSubject, setNoteSubject] = useState('')
  const [noteBody, setNoteBody] = useState('')
  const contactGridRef = useCardGridReveal<HTMLDivElement>({
    start: 'top 88%',
    stagger: 0.08,
    yDistance: 20,
    scaleFrom: 0.98,
  })

  const email = siteConfig.contact.email

  const handleCopy = () => {
    if (!email) return
    navigator.clipboard.writeText(email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }

  // Real client-side mailto trigger - No fake form submission
  const handleDirectEmail = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    const subject = encodeURIComponent(noteSubject || 'Project Inquiry / Collaboration')
    const body = encodeURIComponent(noteBody || 'Hello, I would like to discuss an engineering collaboration.')
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
  }

  return (
    <div ref={contactGridRef} className="space-y-10">
      {/* Primary Email Clipboard & Direct Mail Box */}
      <div data-reveal="card" className="p-8 sm:p-10 border border-[#350D19] bg-gradient-to-br from-[#100E10] via-[#1A0B12]/40 to-[#100E10] hover:border-[#581526]/80 transition-colors duration-500">
        <div className="flex items-center gap-2 mb-3">
          <Mail className="w-4 h-4 text-[#E24A6F]" />
          <p className="font-sans text-xs uppercase tracking-[0.25em] text-[#9E98A3] font-medium">
            Direct Electronic Mail
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-[#350D19]/40">
          {email ? (
            <a
              href={`mailto:${email}?subject=Project%20Inquiry`}
              className="font-serif italic text-2xl sm:text-3xl lg:text-4xl text-[#F7F5F2] hover:text-[#FFFFFF] transition-colors underline decoration-[#E24A6F] underline-offset-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E24A6F]"
            >
              {email}
            </a>
          ) : (
            <div className="space-y-1">
              <span className="font-serif italic text-2xl sm:text-3xl text-[#E8E6E4]">
                Email Address Configurable
              </span>
              <p className="font-mono text-xs text-[#9E98A3]">
                Set your address in <code className="text-[#E24A6F]">src/config/site.ts</code>
              </p>
            </div>
          )}

          {email && (
            <button
              onClick={handleCopy}
              className="group inline-flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-wider font-mono border border-[#350D19] bg-[#100E10] text-[#E8E6E4] hover:border-[#581526] hover:text-[#FFFFFF] hover:-translate-y-0.5 active:scale-[0.97] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#581526]"
              aria-label="Copy email address to clipboard"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Address Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#B9B2B2] group-hover:text-[#FFFFFF] group-hover:scale-110 transition-all" />
                  <span>Copy Address</span>
                </>
              )}
            </button>
          )}
        </div>

        {/* Quick Mailto Composer (No fake submission, authentic mailto handoff) */}
        {email && (
          <form onSubmit={handleDirectEmail} className="mt-6 space-y-4">
            <p className="font-sans text-xs uppercase tracking-wider text-[#B9B2B2]">
              Or Compose Quick Direct Inquiry
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Inquiry Subject / Topic"
                value={noteSubject}
                onChange={(e) => setNoteSubject(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#100E10] border border-[#350D19]/60 text-xs font-sans text-[#F7F5F2] placeholder-[#B9B2B2]/75 focus:border-[#581526] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#581526]"
              />
              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#581526] hover:bg-[#721D32] hover:-translate-y-0.5 active:scale-[0.97] text-[#FFFFFF] text-xs font-sans uppercase tracking-wider transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
              >
                <span>Launch Email Client</span>
                <Send className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
            <textarea
              rows={3}
              placeholder="Brief note or project scope..."
              value={noteBody}
              onChange={(e) => setNoteBody(e.target.value)}
              className="w-full px-4 py-2.5 bg-[#100E10] border border-[#350D19]/60 text-xs font-sans text-[#F7F5F2] placeholder-[#B9B2B2]/75 focus:border-[#581526] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#581526]"
            />
          </form>
        )}

        <p className="font-sans text-xs text-[#B9B2B2] mt-4">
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
              data-reveal="card"
              className={`group/card p-5 border border-[#350D19]/50 bg-[#100E10] flex flex-col justify-between ${
                isConfigured ? "hover:border-[#581526] hover:bg-[#350D19]/15 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#350D19]/20" : "opacity-80"
              } transition-all duration-300`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-sans text-[11px] uppercase tracking-wider text-[#9E98A3] group-hover/card:text-[#B9B2B2] transition-colors">
                  {item.label}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#E24A6F] group-hover/card:scale-125 transition-transform duration-300" />
              </div>

              {isConfigured && item.url ? (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex items-center justify-between text-sm text-[#F7F5F2] hover:text-[#FFFFFF] active:scale-[0.98] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E24A6F] rounded py-0.5"
                >
                  <span>Open {item.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#E24A6F] transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                </a>
              ) : (
                <div className="space-y-0.5">
                  <span className="text-xs font-mono text-[#E8E6E4]">Configurable Slot</span>
                  <p className="text-[10px] font-sans text-[#9E98A3]">{item.handle}</p>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
