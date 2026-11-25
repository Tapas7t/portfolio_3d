import React, { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { cn } from '../../utils/cn'

export interface TiltCardProps {
  children: React.ReactNode
  className?: string
  maxTilt?: number
  scaleOnHover?: number
  spotlight?: boolean
  spotlightColor?: string
  onClick?: () => void
  'data-animate'?: string
}

/**
 * TiltCard
 * 
 * Reusable interactive 3D perspective tilt component built with Framer Motion.
 * Provides physical spring elevation, rotational tilt, and cursor spotlight reflections
 * with zero layout shifts and automatic reduced-motion accessibility fallbacks.
 */
export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className,
  maxTilt = 6,
  scaleOnHover = 1.018,
  spotlight = true,
  spotlightColor = 'rgba(200, 138, 88, 0.12)',
  onClick,
  'data-animate': dataAnimate,
}) => {
  const cardRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const [isHovered, setIsHovered] = useState(false)

  // Motion values tracking normalized coordinates (-0.5 to 0.5)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  // Spring physics for smooth damping and zero jitter
  const springConfig = { damping: 20, stiffness: 220, mass: 0.5 }
  const springX = useSpring(x, springConfig)
  const springY = useSpring(y, springConfig)

  // Map to 3D rotation angles
  const rotateX = useTransform(springY, [-0.5, 0.5], [maxTilt, -maxTilt])
  const rotateY = useTransform(springX, [-0.5, 0.5], [-maxTilt, maxTilt])

  // Mouse spotlight coordinates (in percentages)
  const [spotlightPos, setSpotlightPos] = useState({ x: 50, y: 50 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return

    // Coarse pointer / touch guard: prevent tilt calculations if touch device
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
      return
    }

    const rect = cardRef.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height

    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top

    // Normalized from -0.5 to 0.5
    x.set(mouseX / width - 0.5)
    y.set(mouseY / height - 0.5)

    if (spotlight) {
      setSpotlightPos({
        x: (mouseX / width) * 100,
        y: (mouseY / height) * 100,
      })
    }
  }

  const handleMouseEnter = () => {
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
      return
    }
    setIsHovered(true)
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={cardRef}
      data-animate={dataAnimate}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: 'preserve-3d',
        perspective: 1000,
        rotateX: prefersReducedMotion ? 0 : rotateX,
        rotateY: prefersReducedMotion ? 0 : rotateY,
        scale: prefersReducedMotion || !isHovered ? 1 : scaleOnHover,
      }}
      className={cn(
        "relative will-change-transform transition-all duration-300 focus-within:border-[#581526] focus-within:shadow-xl focus-within:shadow-[#350D19]/25",
        isHovered ? "z-20 shadow-2xl shadow-[#350D19]/30" : "z-10",
        className
      )}
    >
      {children}

      {/* Dynamic Cursor Spotlight Radial Sheen */}
      {spotlight && !prefersReducedMotion && isHovered && (
        <div
          className="absolute inset-0 pointer-events-none rounded-[inherit] overflow-hidden transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle 280px at ${spotlightPos.x}% ${spotlightPos.y}%, ${spotlightColor}, transparent 75%)`,
          }}
          aria-hidden="true"
        />
      )}
    </motion.div>
  )
}
