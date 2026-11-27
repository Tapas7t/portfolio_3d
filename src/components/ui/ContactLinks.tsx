import React, { useState } from 'react'
import { siteConfig } from '../../config/site'
import { Copy, Check, ArrowUpRight, Send, Mail } from 'lucide-react'
import { useCardGridReveal } from '../../hooks/useCardGridReveal'

export const ContactLinks: React.FC = () => {
  const [copied, setCopied] = useState(false)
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

        {/* Direct Email Actions (Default Mail Client & Web Gmail Fallback) */}
        <div className="mt-6 space-y-4">
          <p className="font-sans text-xs uppercase tracking-wider text-[#E0D5C1]">
            Direct Electronic Mail Actions
          </p>
          <div className="flex flex-wrap items-center gap-3">
            {/* 1. Default Mail Client Anchor (mailto:) */}
            <a
              href="mailto:contactattapas@gmail.com?subject=Project%20Inquiry%20%2F%20Collaboration"
              className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] bg-[#461B22] hover:bg-[#5A232C] hover:-translate-y-0.5 active:scale-[0.97] text-[#FBF8F3] text-xs font-sans uppercase tracking-wider transition-all duration-300 rounded shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A58]"
              aria-label="Open default email application"
            >
              <span>Launch Default Mail App</span>
              <Send className="w-3.5 h-3.5 text-[#C88A58] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            {/* 2. Web Gmail Direct Composer Fallback (Browser Compatibility) */}
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=contactattapas@gmail.com&su=Project+Inquiry"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] border border-[#73503B]/60 bg-[#1E1114] hover:bg-[#2A141A] hover:border-[#C88A58] hover:-translate-y-0.5 active:scale-[0.97] text-[#FBF8F3] text-xs font-sans uppercase tracking-wider transition-all duration-300 rounded shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A58]"
              aria-label="Compose email in Gmail web app (opens in new tab)"
            >
              <span>Compose in Gmail Web</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#C88A58] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
          <p className="font-mono text-[11px] text-[#A89084] leading-relaxed">
            Choose "Launch Default Mail App" for Outlook / Apple Mail / Thunderbird, or "Compose in Gmail Web" to draft directly in your browser.
          </p>
        </div>

        <p className="font-sans text-xs text-[#E0D5C1] mt-4 font-normal">
          {siteConfig.contact.locationNotice}
        </p>
      </div>

      {/* Ruled Social & Resume Links Row (Full Box Clickable: GitHub, LinkedIn, Resume) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        {/* 1. GitHub Full Box Clickable */}
        <a
          href="https://github.com/Tapas7t"
          target="_blank"
          rel="noopener noreferrer"
          data-reveal="card"
          className="group/card p-6 border border-[#461B22]/60 bg-[#191615] hover:border-[#C88A58] hover:bg-[#24171A] hover:-translate-y-1 hover:shadow-xl transition-all duration-300 flex flex-col justify-between min-h-[160px] rounded cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A58] scroll-mt-28"
          aria-label="Open Tapas Karmakar GitHub profile in a new tab"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="font-sans text-[11px] uppercase tracking-wider text-[#E0D5C1] group-hover/card:text-[#FBF8F3] transition-colors font-medium">
                GitHub
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider border border-[#73503B]/60 bg-[#1E1114] text-[#C88A58] font-medium">
                Code Repos
              </span>
            </div>
            <p className="font-serif italic text-xl text-[#FBF8F3] group-hover/card:text-white transition-colors">
              @Tapas7t
            </p>
            <p className="font-mono text-xs text-[#A89084] mt-1">
              github.com/Tapas7t
            </p>
          </div>

          <div className="mt-5 pt-3 border-t border-[#461B22]/60 flex items-center justify-between">
            <span className="font-sans text-xs uppercase tracking-wider text-[#C88A58] group-hover/card:text-[#FFC488] font-medium flex items-center gap-1.5">
              <span>Open GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5" />
            </span>
            <span className="font-mono text-[10px] text-[#A89084]">Profile ↗</span>
          </div>
        </a>

        {/* 2. LinkedIn Full Box Clickable */}
        <a
          href="https://www.linkedin.com/in/tapas-karmakar-276a37438"
          target="_blank"
          rel="noopener noreferrer"
          data-reveal="card"
          className="group/card p-6 border border-[#461B22]/60 bg-[#191615] hover:border-[#C88A58] hover:bg-[#24171A] hover:-translate-y-1 hover:shadow-xl transition-all duration-300 flex flex-col justify-between min-h-[160px] rounded cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A58]"
          aria-label="Open Tapas Karmakar LinkedIn profile in a new tab"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="font-sans text-[11px] uppercase tracking-wider text-[#E0D5C1] group-hover/card:text-[#FBF8F3] transition-colors font-medium">
                LinkedIn
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider border border-[#73503B]/60 bg-[#1E1114] text-[#C88A58] font-medium">
                Professional
              </span>
            </div>
            <p className="font-serif italic text-xl text-[#FBF8F3] group-hover/card:text-white transition-colors">
              Tapas Karmakar
            </p>
            <p className="font-mono text-xs text-[#A89084] mt-1">
              linkedin.com/in/tapas-karmakar-276a37438
            </p>
          </div>

          <div className="mt-5 pt-3 border-t border-[#461B22]/60 flex items-center justify-between">
            <span className="font-sans text-xs uppercase tracking-wider text-[#C88A58] group-hover/card:text-[#FFC488] font-medium flex items-center gap-1.5">
              <span>Open LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5" />
            </span>
            <span className="font-mono text-[10px] text-[#A89084]">Connect ↗</span>
          </div>
        </a>

        {/* 3. Resume Full Box Clickable with Tag */}
        <a
          id="resume"
          href="/Tapas-Karmakar-Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          download="Tapas-Karmakar-Resume.pdf"
          data-reveal="card"
          className="group/card p-6 border border-[#461B22]/60 bg-[#191615] hover:border-[#C88A58] hover:bg-[#24171A] hover:-translate-y-1 hover:shadow-xl transition-all duration-300 flex flex-col justify-between min-h-[160px] rounded cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A58]"
          aria-label="Download Tapas Karmakar Resume PDF"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="font-sans text-[11px] uppercase tracking-wider text-[#E0D5C1] group-hover/card:text-[#FBF8F3] transition-colors font-medium">
                Resume
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider border border-[#C88A58]/60 bg-[#C88A58]/15 text-[#FFC488] font-medium shadow-[0_0_8px_rgba(200,138,88,0.2)]">
                PDF Ready
              </span>
            </div>
            <p className="font-serif italic text-xl text-[#FBF8F3] group-hover/card:text-white transition-colors">
              Tapas Karmakar
            </p>
            <p className="font-mono text-xs text-[#A89084] mt-1">
              Full-Stack Developer · React · Next.js · Node.js
            </p>
          </div>

          <div className="mt-5 pt-3 border-t border-[#461B22]/60 flex items-center justify-between">
            <span className="font-sans text-xs uppercase tracking-wider text-[#C88A58] group-hover/card:text-[#FFC488] font-medium flex items-center gap-1.5">
              <span>Download PDF</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5" />
            </span>
            <span className="font-mono text-[10px] text-[#A89084]">101 KB · PDF</span>
          </div>
        </a>
      </div>
    </div>
  )
}
