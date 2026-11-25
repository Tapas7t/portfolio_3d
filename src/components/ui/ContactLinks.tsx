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
    const targetEmail = email || 'inquiry@tapas.dev'
    const subject = encodeURIComponent(noteSubject || 'Project Inquiry / Collaboration')
    const body = encodeURIComponent(noteBody || 'Hello, I would like to discuss an engineering collaboration.')
    window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`
  }

  return (
    <div ref={contactGridRef} className="space-y-10">
      {/* Primary Email Clipboard & Direct Mail Box */}
      <div data-reveal="card" className="p-8 sm:p-10 border border-[#461B22] bg-gradient-to-br from-[#191615] via-[#24171A] to-[#191615] hover:border-[#C88A58] transition-colors duration-500 shadow-xl">
        <div className="flex items-center gap-2 mb-3">
          <Mail className="w-4 h-4 text-[#C88A58]" />
          <p className="font-sans text-xs uppercase tracking-[0.25em] text-[#E0D5C1] font-medium">
            Direct Electronic Mail
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-[#461B22]/60">
          {email ? (
            <a
              href={`mailto:${email}?subject=Project%20Inquiry`}
              className="font-serif italic text-2xl sm:text-3xl lg:text-4xl text-[#FBF8F3] hover:text-[#FFFFFF] transition-colors underline decoration-[#C88A58] underline-offset-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A58]"
            >
              {email}
            </a>
          ) : (
            <div className="space-y-1">
              <span className="font-serif italic text-2xl sm:text-3xl text-[#FBF8F3]">
                Email Address Configurable
              </span>
              <p className="font-mono text-xs text-[#E0D5C1]">
                Set your address in <code className="text-[#C88A58]">src/config/site.ts</code>
              </p>
            </div>
          )}

          {email && (
            <button
              onClick={handleCopy}
              className="group inline-flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-wider font-mono border border-[#461B22] bg-[#24171A] text-[#FBF8F3] hover:border-[#C88A58] hover:text-[#FFFFFF] hover:-translate-y-0.5 active:scale-[0.97] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A58]"
              aria-label="Copy email address to clipboard"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Address Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#E0D5C1] group-hover:text-[#FFFFFF] group-hover:scale-110 transition-all" />
                  <span>Copy Address</span>
                </>
              )}
            </button>
          )}
        </div>

        {/* Quick Mailto Composer */}
        <form onSubmit={handleDirectEmail} className="mt-6 space-y-4">
          <p className="font-sans text-xs uppercase tracking-wider text-[#E0D5C1]">
            Or Compose Quick Direct Inquiry
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="contact-subject" className="sr-only">
                Inquiry Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="Inquiry Subject / Topic"
                aria-label="Inquiry Subject or Topic"
                value={noteSubject}
                onChange={(e) => setNoteSubject(e.target.value)}
                className="w-full px-4 py-2.5 min-h-[44px] bg-[#191615] border border-[#461B22] text-xs font-sans text-[#FBF8F3] placeholder-[#E0D5C1]/50 focus:border-[#C88A58] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C88A58]"
              />
            </div>
            <button
              type="submit"
              className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] bg-[#461B22] hover:bg-[#5A232C] hover:-translate-y-0.5 active:scale-[0.97] text-[#FBF8F3] text-xs font-sans uppercase tracking-wider transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A58]"
              aria-label="Send email inquiry via your default mail client"
            >
              <span>Launch Email Client</span>
              <Send className="w-3.5 h-3.5 text-[#C88A58] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
          <div>
            <label htmlFor="contact-body" className="sr-only">
              Inquiry Message
            </label>
            <textarea
              id="contact-body"
              name="body"
              rows={3}
              placeholder="Brief note or project scope..."
              aria-label="Brief note or project scope"
              value={noteBody}
              onChange={(e) => setNoteBody(e.target.value)}
              className="w-full px-4 py-2.5 bg-[#191615] border border-[#461B22] text-xs font-sans text-[#FBF8F3] placeholder-[#E0D5C1]/50 focus:border-[#C88A58] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C88A58]"
            />
          </div>
        </form>

        <p className="font-sans text-xs text-[#E0D5C1] mt-4 font-normal">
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
              className={`group/card p-5 border border-[#461B22]/60 bg-[#191615] flex flex-col justify-between ${
                isConfigured ? "hover:border-[#C88A58] hover:bg-[#24171A] hover:-translate-y-1 hover:shadow-lg" : "opacity-80"
              } transition-all duration-300`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-sans text-[11px] uppercase tracking-wider text-[#E0D5C1] group-hover/card:text-[#FBF8F3] transition-colors font-medium">
                  {item.label}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#C88A58] group-hover/card:scale-125 transition-transform duration-300" />
              </div>

              {isConfigured && item.url ? (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex items-center justify-between text-sm text-[#FBF8F3] hover:text-[#FFFFFF] active:scale-[0.98] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A58] rounded py-0.5"
                >
                  <span>Open {item.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C88A58] transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                </a>
              ) : (
                <div className="space-y-0.5">
                  <span className="text-xs font-mono text-[#FBF8F3]">Configurable Slot</span>
                  <p className="text-[10px] font-sans text-[#E0D5C1]">{item.handle}</p>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
