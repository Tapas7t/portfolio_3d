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
    <div className={cn("inline-flex items-center gap-3 font-sans text-xs uppercase tracking-[0.2em] text-[#858187]", className)}>
      <span className="text-[#581526] font-mono font-medium">[{number}]</span>
      <span className="w-6 h-px bg-[#350D19]" aria-hidden="true" />
      <span>{label}</span>
    </div>
  )
}
