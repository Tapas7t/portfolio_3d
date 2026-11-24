import React from 'react'
import { motion } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { cn } from '../../utils/cn'

interface SectionLabelProps {
  number: string
  label: string
  className?: string
}

export const SectionLabel: React.FC<SectionLabelProps> = ({
  number,
  label,
  className
}) => {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "inline-flex items-center gap-3 font-sans text-xs uppercase tracking-[0.2em] text-[#9E98A3] will-change-transform",
        className
      )}
    >
      <span className="text-[#E24A6F] font-mono font-semibold tracking-wider">[{number}]</span>
      <span className="w-6 h-px bg-[#581526]/70" aria-hidden="true" />
      <span className="tracking-[0.22em] text-[#E8E6E4]">{label}</span>
    </motion.div>
  )
}
