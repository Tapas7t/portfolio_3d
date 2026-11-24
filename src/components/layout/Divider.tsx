import React from 'react'
import { cn } from '../../utils/cn'

interface DividerProps {
  className?: string
  accent?: boolean
}

export const Divider: React.FC<DividerProps> = ({ className, accent = false }) => {
  return (
    <div
      className={cn(
        "w-full h-px",
        accent ? "bg-gradient-to-r from-transparent via-[#581526] to-transparent" : "bg-[#350D19]/40",
        className
      )}
      aria-hidden="true"
    />
  )
}
