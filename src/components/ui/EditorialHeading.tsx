import React from 'react'
import { cn } from '../../utils/cn'

interface EditorialHeadingProps {
  title: string
  italicWord?: string
  subtitle?: string
  className?: string
  align?: 'left' | 'center' | 'right'
}

export const EditorialHeading: React.FC<EditorialHeadingProps> = ({
  title,
  italicWord,
  subtitle,
  className,
  align = 'left'
}) => {
  const alignmentClass = {
    left: 'text-left',
    center: 'text-center mx-auto',
    right: 'text-right ml-auto'
  }[align]

  return (
    <div className={cn("space-y-4 max-w-4xl", alignmentClass, className)}>
      <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-[#F7F5F2] font-normal leading-[1.05] tracking-tight">
        {title}{' '}
        {italicWord && (
          <span className="italic font-normal text-[#E8E6E4] block sm:inline">
            {italicWord}
          </span>
        )}
      </h2>
      {subtitle && (
        <p className="font-sans text-base sm:text-lg text-[#858187] font-light max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  )
}
