import React from 'react'
import { useTextReveal } from '../../hooks/useTextReveal'
import { cn } from '../../utils/cn'

interface EditorialHeadingProps {
  title: string
  italicWord?: string
  subtitle?: string
  className?: string
  align?: 'left' | 'center' | 'right'
}

/**
 * EditorialHeading
 * 
 * Renders large editorial section typography with GSAP ScrollTrigger line-by-line
 * masked reveals and subtle upward paragraph fades, supporting bidirectional scrolling
 * and respecting prefers-reduced-motion.
 */
export const EditorialHeading: React.FC<EditorialHeadingProps> = ({
  title,
  italicWord,
  subtitle,
  className,
  align = 'left',
}) => {
  const containerRef = useTextReveal<HTMLDivElement>({
    start: 'top 86%',
    toggleActions: 'play reverse play reverse',
  })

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
      <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-[#F7F5F2] font-normal leading-[1.05] tracking-tight break-words">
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
              className="italic font-normal text-[#E8E6E4] inline-block will-change-transform"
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
          className="font-sans text-base sm:text-lg text-[#9E98A3] font-light max-w-2xl leading-relaxed will-change-transform"
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
