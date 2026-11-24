import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export interface PersistentFlightScrollState {
  progress: number
  velocity: number
  currentSection: string
}

// Global shared state for R3F useFrame access without React re-render overhead
export const globalFlightScroll = {
  progress: 0,
  velocity: 0,
  currentSection: 'hero',
}

export interface SectionOffsets {
  hero: number
  about: number
  capabilities: number
  projects: number
  contactTop: number
  contactBottom: number
}

function getSectionOffsets(): SectionOffsets {
  const hero = document.getElementById('hero')
  const about = document.getElementById('about')
  const capabilities = document.getElementById('capabilities')
  const projects = document.getElementById('projects')
  const contact = document.getElementById('contact')

  const scrollY = window.scrollY || window.pageYOffset

  const getTop = (el: HTMLElement | null, fallback: number) =>
    el ? el.getBoundingClientRect().top + scrollY : fallback
  const getBottom = (el: HTMLElement | null, fallback: number) =>
    el ? el.getBoundingClientRect().bottom + scrollY : fallback

  return {
    hero: getTop(hero, 0),
    about: getTop(about, 1200),
    capabilities: getTop(capabilities, 2400),
    projects: getTop(projects, 3600),
    contactTop: getTop(contact, 4800),
    contactBottom: getBottom(contact, 5600),
  }
}

/**
 * Computes deterministic, continuous progress u ∈ [0, 1] based on actual DOM section positions:
 * - Hero (u = 0.00): Preparation & Launch Stance
 * - About (u = 0.25): Release & Forward Acceleration
 * - Capabilities (u = 0.55): Mid-Flight Curved Trajectory
 * - Projects (u = 0.82): Terminal Target Approach
 * - Contact (u = 0.94 -> 1.00): Full Target Impact, Recoil & Shockwave
 */
function computeSectionMilestoneProgress(y: number, offsets: SectionOffsets): { progress: number; section: string } {
  if (y <= offsets.hero) {
    return { progress: 0.0, section: 'hero' }
  }

  // 1. Hero -> About: 0.00 -> 0.25
  if (y < offsets.about) {
    const range = Math.max(1, offsets.about - offsets.hero)
    const t = Math.max(0, Math.min(1, (y - offsets.hero) / range))
    return { progress: t * 0.25, section: t < 0.5 ? 'hero' : 'narrative' }
  }

  // 2. About -> Capabilities: 0.25 -> 0.55
  if (y < offsets.capabilities) {
    const range = Math.max(1, offsets.capabilities - offsets.about)
    const t = Math.max(0, Math.min(1, (y - offsets.about) / range))
    return { progress: 0.25 + t * 0.30, section: 'about' }
  }

  // 3. Capabilities -> Projects: 0.55 -> 0.82
  if (y < offsets.projects) {
    const range = Math.max(1, offsets.projects - offsets.capabilities)
    const t = Math.max(0, Math.min(1, (y - offsets.capabilities) / range))
    return { progress: 0.55 + t * 0.27, section: 'capabilities' }
  }

  // 4. Projects -> Contact Top: 0.82 -> 0.94
  if (y < offsets.contactTop) {
    const range = Math.max(1, offsets.contactTop - offsets.projects)
    const t = Math.max(0, Math.min(1, (y - offsets.projects) / range))
    return { progress: 0.82 + t * 0.12, section: 'projects' }
  }

  // 5. Contact Top -> Contact Bottom: 0.94 -> 1.00 (Impact & Shockwave Pulse)
  const contactHeight = Math.max(1, offsets.contactBottom - offsets.contactTop)
  const t = Math.max(0, Math.min(1, (y - offsets.contactTop) / (contactHeight * 0.65)))
  return { progress: Math.min(1.0, 0.94 + t * 0.06), section: 'contact' }
}

/**
 * usePersistentFlightScroll
 * 
 * Section-based flight progress synchronized with Lenis and GSAP ScrollTrigger.
 * Dynamically tracks actual DOM section offsets and ensures 100% reversible bidirectional motion.
 */
export function usePersistentFlightScroll(prefersReducedMotion = false) {
  const scrollRef = useRef<PersistentFlightScrollState>({
    progress: 0,
    velocity: 0,
    currentSection: 'hero',
  })

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion) return

    let offsets = getSectionOffsets()

    // Recompute offsets on window resize or ScrollTrigger refresh
    const updateOffsets = () => {
      offsets = getSectionOffsets()
    }

    ScrollTrigger.addEventListener('refresh', updateOffsets)
    window.addEventListener('resize', updateOffsets)

    // Master ScrollTrigger tracking from document top to document bottom
    const trigger = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.8,
      onUpdate: (self) => {
        const scrollY = window.scrollY || window.pageYOffset
        const { progress, section } = computeSectionMilestoneProgress(scrollY, offsets)

        scrollRef.current.progress = progress
        scrollRef.current.velocity = self.getVelocity()
        scrollRef.current.currentSection = section

        globalFlightScroll.progress = progress
        globalFlightScroll.velocity = self.getVelocity()
        globalFlightScroll.currentSection = section
      },
    })

    return () => {
      trigger.kill()
      ScrollTrigger.removeEventListener('refresh', updateOffsets)
      window.removeEventListener('resize', updateOffsets)
    }
  }, [prefersReducedMotion])

  return scrollRef
}
