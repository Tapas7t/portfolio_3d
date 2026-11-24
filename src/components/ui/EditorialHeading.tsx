import React from 'react'
import { motion, type Variants } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { cn } from '../../utils/cn'

interface EditorialHeadingProps {
  title: string
  italicWord?: string
  subtitle?: string
  className?: string
  align?: 'left' | 'center' | 'right'
}

const lineVariants: Variants = {
  hidden: { y: '100%', opacity: 0 },
  visible: (customDelay: number = 0) => ({
    y: '0%',
    opacity: 1,
    transition: {
      duration: 0.85,
      ease: [0.16, 1, 0.3, 1],
      delay: customDelay,
    },
  }),
}

const subtitleVariants: Variants = {
  hidden: { y: 24, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
      delay: 0.24,
    },
  },
}

/**
 * EditorialHeading
 * 
 * Renders large editorial section typography with line-by-line masked reveals
 * and subtle upward paragraph fades, respecting reduced motion preferences.
 */
export const EditorialHeading: React.FC<EditorialHeadingProps> = ({
  title,
  italicWord,
  subtitle,
  className,
  align = 'left',
}) => {
  const prefersReducedMotion = useReducedMotion()

  const alignmentClass = {
    left: 'text-left',
    center: 'text-center mx-auto',
    right: 'text-right ml-auto',
  }[align]

  return (
    <div className={cn("space-y-4 max-w-4xl will-change-transform", alignmentClass, className)}>
      <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-[#F7F5F2] font-normal leading-[1.05] tracking-tight">
        {/* Line 1: Primary Title */}
        <span className="block overflow-hidden pb-1">
          <motion.span
            custom={0}
            variants={lineVariants}
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            className="inline-block will-change-transform"
          >
            {title}
          </motion.span>
        </span>

        {/* Line 2: Italic Accent Word */}
        {italicWord && (
          <span className="block overflow-hidden pb-1">
            <motion.span
              custom={0.12}
              variants={lineVariants}
              initial={prefersReducedMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.35 }}
              className="italic font-normal text-[#E8E6E4] inline-block will-change-transform"
            >
              {italicWord}
            </motion.span>
          </span>
        )}
      </h2>

      {/* Supporting Subtitle Paragraph */}
      {subtitle && (
        <motion.p
          variants={subtitleVariants}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="font-sans text-base sm:text-lg text-[#9E98A3] font-light max-w-2xl leading-relaxed will-change-transform"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  )
}
