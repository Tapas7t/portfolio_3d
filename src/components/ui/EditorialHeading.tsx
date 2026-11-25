import React from 'react'
import { useTextReveal } from '../../hooks/useTextReveal'
import { cn } from '../../utils/cn'

interface EditorialHeadingProps {
  title: string
  italicWord?: string
  subtitle?: string
  className?: string
  align?: 'left' | 'center' | 'right'
  dark?: boolean
  style?: 'mask' | 'fade-up' | 'scale-settle'
  start?: string
  stagger?: number
  disableReveal?: boolean
}

/**
 * EditorialHeading
 * 
 * Renders large editorial section typography with GSAP ScrollTrigger line-by-line
 * masked reveals or stylized fades, supporting bidirectional scrolling
 * and respecting prefers-reduced-motion.
 */
export const EditorialHeading: React.FC<EditorialHeadingProps> = ({
  title,
  italicWord,
  subtitle,
  className,
  align = 'left',
  dark = false,
  style = 'mask',
  start = 'top 86%',
  stagger = 0.12,
  disableReveal = false,
}) => {
  const revealRef = useTextReveal<HTMLDivElement>({
    start,
    toggleActions: 'play reverse play reverse',
    style,
    stagger,
  })
  const containerRef = disableReveal ? undefined : revealRef

  const alignmentClass = {
    left: 'text-left',
    center: 'text-center mx-auto',
    right: 'text-right ml-auto',
  }[align]

  return (
    <div
      ref={containerRef}
      className={cn("space-y-4 max-w-4xl will-change-transform", alignmentClass, className)}
    >
      <h2 className={cn(
        "font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal leading-[1.05] tracking-tight break-words",
        dark ? "text-[#FBF8F3]" : "text-[#461B22]"
      )}>
        {/* Line 1: Primary Title */}
        <span className="block overflow-hidden py-0.5">
          <span
            data-reveal="line"
            className="inline-block will-change-transform"
          >
            {title}
          </span>
        </span>

        {/* Line 2: Italic Accent Word */}
        {italicWord && (
          <span className="block overflow-hidden py-0.5">
            <span
              data-reveal="line"
              className={cn(
                "italic font-normal inline-block will-change-transform",
                dark ? "text-[#C88A58]" : "text-[#5A232C]"
              )}
            >
              {italicWord}
            </span>
          </span>
        )}
      </h2>

      {/* Supporting Subtitle Paragraph */}
      {subtitle && (
        <p
          data-reveal="paragraph"
          className={cn(
            "font-sans text-base sm:text-lg font-normal max-w-2xl leading-relaxed will-change-transform",
            dark ? "text-[#E0D5C1]" : "text-[#523828]"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
