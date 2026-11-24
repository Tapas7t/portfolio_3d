import React from 'react'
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
  return (
    <div
      data-animate="section-label"
      className={cn(
        "inline-flex items-center gap-3 font-sans text-xs uppercase tracking-[0.2em] text-[#9E98A3] will-change-transform",
        className
      )}
    >
      <span className="text-[#E24A6F] font-mono font-semibold tracking-wider">[{number}]</span>
      <span className="w-6 h-px bg-[#581526]/70" aria-hidden="true" />
      <span className="tracking-[0.22em] text-[#E8E6E4]">{label}</span>
    </div>
  )
}
