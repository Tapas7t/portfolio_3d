import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export interface HeroScrollState {
  progress: number
  velocity: number
}

export function useHeroScrollTrigger() {
  const scrollState = useRef<HeroScrollState>({ progress: 0, velocity: 0 })

  useEffect(() => {
    if (typeof window === 'undefined') return

    const trigger = ScrollTrigger.create({
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1.2,
      onUpdate: (self) => {
        scrollState.current.progress = self.progress
        scrollState.current.velocity = self.getVelocity()
      },
    })

    return () => {
      trigger.kill()
    }
  }, [])

  return scrollState
}
