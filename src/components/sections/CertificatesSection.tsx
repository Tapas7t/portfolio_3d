import React from 'react'
import { certificatesConfig, type CertificateItem } from '../../config/certificates'
import { SectionLabel } from '../ui/SectionLabel'
import { EditorialHeading } from '../ui/EditorialHeading'
import { useCinematicSectionTransition } from '../../hooks/useCinematicSectionTransition'
import { ArrowUpRight, Award, CheckCircle2 } from 'lucide-react'

const CertificateCard: React.FC<{ certificate: CertificateItem; index: number }> = ({ certificate }) => {
  return (
    <div
      data-cinematic="card"
      className="group/cert relative flex flex-col justify-between p-6 sm:p-8 rounded-xl border border-[#73503B]/25 hover:border-[#C88A58] bg-[#FBF8F3]/95 backdrop-blur-md shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 will-change-transform cursor-pointer"
      onClick={() => window.open(certificate.url, '_blank', 'noopener,noreferrer')}
    >
      {/* Full-card accessible clickable overlay */}
      <a
        href={certificate.url}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute inset-0 z-0 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C88A58]"
        aria-label={`Verify certificate for ${certificate.title} on Udemy`}
      >
        <span className="sr-only">Verify certificate for {certificate.title} on Udemy</span>
      </a>

      <div className="relative z-10 space-y-4 pointer-events-none">
        {/* Top Badges */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-[#73503B]/20 bg-[#F0E6D6]/80 text-[#523828] font-mono text-[11px] uppercase tracking-wider">
            <Award className="w-3.5 h-3.5 text-[#C88A58]" />
            <span>{certificate.issuer} Verified</span>
          </div>

          <div className="font-mono text-xs text-[#73503B] tracking-wider">
            <span>{certificate.date}</span>
            <span className="mx-1.5 opacity-50">•</span>
            <span>{certificate.length}</span>
          </div>
        </div>

        {/* Certificate Title */}
        <div className="space-y-1.5 pt-1">
          <h3 className="font-serif italic text-2xl sm:text-3xl text-[#191615] group-hover/cert:text-[#461B22] transition-colors leading-tight">
            {certificate.title}
          </h3>
          <p className="font-sans text-xs sm:text-sm text-[#73503B]">
            Instructor: <span className="font-medium text-[#461B22]">{certificate.instructor}</span>
          </p>
        </div>

        {/* Skills Tag Pills */}
        <div className="flex flex-wrap gap-1.5 pt-2">
          {certificate.skills.map((skill) => (
            <span
              key={skill}
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-mono border border-[#73503B]/15 bg-[#F0E6D6]/40 text-[#523828]"
            >
              <CheckCircle2 className="w-3 h-3 text-[#C88A58]" />
              <span>{skill}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Action Footer: Verify Certificate Link */}
      <div className="relative z-10 pt-6 mt-6 border-t border-[#73503B]/15 flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-wider text-[#73503B]">
          Official Credential
        </span>

        <span
          className="group/link min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#461B22] bg-[#461B22] group-hover/cert:bg-[#5A232C] group-hover/cert:border-[#5A232C] text-[#FBF8F3] text-xs uppercase tracking-wider font-sans font-medium transition-all duration-300 shadow-sm group-hover/cert:-translate-y-0.5"
        >
          <span>Verify Certificate</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#C88A58] group-hover/cert:text-[#FBF8F3] group-hover/cert:translate-x-0.5 group-hover/cert:-translate-y-0.5 transition-transform" />
        </span>
      </div>
    </div>
  )
}

export const CertificatesSection: React.FC = () => {
  const sectionRef = useCinematicSectionTransition<HTMLElement>({
    visibilityFirst: true,
    headingScale: 1.25,
    headingOrigin: 'left center',
    entranceStyle: 'showcase',
    cardSelector: '[data-cinematic="card"]',
    headerSelector: '[data-cinematic="header"]',
    titleSelector: '[data-cinematic="title"]',
    subtitleSelector: '[data-cinematic="subtitle"]',
    motionScale: 0.9,
  })

  return (
    <section
      id="certificates"
      ref={sectionRef}
      className="relative py-20 sm:py-28 px-5 sm:px-10 lg:px-12 max-w-[1440px] mx-auto border-t border-[#73503B]/20 scroll-mt-20 overflow-hidden text-[#191615] will-change-transform"
      aria-label="Verified Certificates & Credentials"
    >
      {/* Anchor alias for credentials */}
      <div id="credentials" className="absolute -top-24" aria-hidden="true" />
      {/* Cinematic Heading Focus Block */}
      <div data-cinematic="header" className="space-y-4 sm:space-y-5 mb-8 sm:mb-12 max-w-4xl will-change-transform">
        <div data-cinematic="subtitle" className="will-change-transform">
          <SectionLabel label="Verified Credentials" />
        </div>
        <div data-cinematic="title" className="will-change-transform">
          <EditorialHeading
            disableReveal
            title="Certified competencies &"
            italicWord="verifiable mastery."
            style="mask"
            subtitle="Official industry certifications validating practical machine learning, deep neural modeling, Python data stacks, and end-to-end AI system engineering."
          />
        </div>
      </div>

      {/* 2 Dedicated Certificate Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-stretch">
        {certificatesConfig.map((item, index) => (
          <CertificateCard key={item.id} certificate={item} index={index} />
        ))}
      </div>
    </section>
  )
}
