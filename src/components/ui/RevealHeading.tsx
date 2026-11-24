import React from 'react'
import { useTextReveal } from '../../hooks/useTextReveal'
import { cn } from '../../utils/cn'

export interface RevealHeadingProps {
  /** Array of lines to reveal sequentially */
  lines: string[]
  /** Optional italic accent line or phrase */
  italicWord?: string
  /** Optional supporting subtitle paragraph */
  subtitle?: string
  /** HTML heading tag (default: 'h2') */
  as?: 'h1' | 'h2' | 'h3'
  /** Visual scale tier */
  size?: 'hero' | 'section' | 'sub'
  /** Alignment */
  align?: 'left' | 'center' | 'right'
  /** Additional container styling */
  className?: string
}

export const RevealHeading: React.FC<RevealHeadingProps> = ({
  lines,
  italicWord,
  subtitle,
  as: Component = 'h2',
  size = 'section',
  align = 'left',
  className,
}) => {
  const containerRef = useTextReveal<HTMLDivElement>({
    start: size === 'hero' ? 'top 95%' : 'top 85%',
  })

  const alignmentClass = {
    left: 'text-left',
    center: 'text-center mx-auto',
    right: 'text-right ml-auto',
  }[align]

  const sizeClasses = {
    hero: 'text-5xl sm:text-7xl md:text-8xl lg:text-9xl leading-[0.98] tracking-tight',
    section: 'text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[1.05] tracking-tight',
    sub: 'text-2xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.1] tracking-tight',
  }[size]

  return (
    <div
      ref={containerRef}
      className={cn("space-y-4 max-w-4xl will-change-transform", alignmentClass, className)}
    >
      <Component className={cn("font-serif text-[#F7F5F2] font-normal break-words", sizeClasses)}>
        {lines.map((line, idx) => (
          <span key={idx} className="block overflow-hidden py-0.5">
            <span
              data-reveal="line"
              className="inline-block will-change-transform"
            >
              {line}
            </span>
          </span>
        ))}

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
      </Component>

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
