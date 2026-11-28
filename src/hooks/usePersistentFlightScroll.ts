import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { syncTrajectoryWithHeadings } from '../scenes/arrow/flightTrajectory'

gsap.registerPlugin(ScrollTrigger)

export interface PersistentFlightScrollState {
  progress: number
  velocity: number
  currentSection: string
  introProgress: number
}

// Global shared state for R3F useFrame access without React re-render overhead
export const globalFlightScroll = {
  progress: 0,
  velocity: 0,
  currentSection: 'intro',
  introProgress: 0,
}

export interface SectionOffsets {
  intro: number
  hero: number
  narrative: number
  about: number
  capabilities: number
  philosophy: number
  facts: number
  projects: number
  certificates: number
  faq: number
  contactTop: number
  contactBottom: number
}

export interface HeadingMetrics {
  [sectionId: string]: {
    xCenterRatio: number
    topDoc: number
  }
}

export const SECTION_MILESTONES = {
  intro: 0.00,
  hero: 0.09,
  narrative: 0.18,
  about: 0.27,
  capabilities: 0.38,
  philosophy: 0.49,
  facts: 0.60,
  projects: 0.72,
  certificates: 0.82,
  faq: 0.91,
  contact: 1.00,
} as const

function getSectionOffsets(): SectionOffsets {
  const intro = document.getElementById('intro')
  const hero = document.getElementById('hero')
  const narrative = document.getElementById('narrative')
  const about = document.getElementById('about')
  const capabilities = document.getElementById('capabilities')
  const philosophy = document.getElementById('philosophy')
  const facts = document.getElementById('facts')
  const projects = document.getElementById('projects')
  const certificates = document.getElementById('certificates')
  const faq = document.getElementById('faq')
  const contact = document.getElementById('contact')

  const scrollY = window.scrollY || window.pageYOffset

  const getTop = (el: HTMLElement | null, fallback: number) =>
    el ? el.getBoundingClientRect().top + scrollY : fallback
  const getBottom = (el: HTMLElement | null, fallback: number) =>
    el ? el.getBoundingClientRect().bottom + scrollY : fallback

  return {
    intro: getTop(intro, 0),
    hero: getTop(hero, 800),
    narrative: getTop(narrative, 2500),
    about: getTop(about, 3500),
    capabilities: getTop(capabilities, 4500),
    philosophy: getTop(philosophy, 5800),
    facts: getTop(facts, 6900),
    projects: getTop(projects, 8500),
    certificates: getTop(certificates, 9700),
    faq: getTop(faq, 10600),
    contactTop: getTop(contact, 11500),
    contactBottom: getBottom(contact, 12800),
  }
}

export function measureHeadingMetrics(): HeadingMetrics {
  if (typeof window === 'undefined') return {}
  const headings = [
    { id: 'intro', selector: '#intro [data-animate="intro-content"]' },
    { id: 'hero', selector: '#hero' },
    { id: 'narrative', selector: '#narrative h2' },
    { id: 'about', selector: '#about h2' },
    { id: 'capabilities', selector: '#capabilities h2' },
    { id: 'philosophy', selector: '#philosophy h2' },
    { id: 'facts', selector: '#facts h2' },
    { id: 'projects', selector: '#projects h2' },
    { id: 'certificates', selector: '#certificates h2' },
    { id: 'faq', selector: '#faq h2' },
    { id: 'contact', selector: '#contact h2' },
  ]
  const scrollY = window.scrollY || window.pageYOffset
  const winWidth = window.innerWidth || 1440
  const metrics: HeadingMetrics = {}

  for (const h of headings) {
    const el = document.querySelector(h.selector) || document.getElementById(h.id)
    if (el) {
      const rect = el.getBoundingClientRect()
      const xCenter = rect.left + rect.width / 2
      metrics[h.id] = {
        xCenterRatio: Math.max(0, Math.min(1, xCenter / winWidth)),
        topDoc: rect.top + scrollY,
      }
    }
  }
  return metrics
}

/**
 * Computes deterministic, continuous progress u ∈ [0, 1] across all 11 portfolio section milestones:
 * - 00. Intro (y < hero): u = 0.00, introProgress = 0.0 -> 1.0 (Pre-flight launch stance)
 * - 01. Hero (u = 0.00 -> 0.09): Right corridor beside kinetic typography
 * - 02. Narrative (u = 0.09 -> 0.18): Left bank visiting "Curiosity turns ideas into experiences"
 * - 03. About (u = 0.18 -> 0.27): Left column visiting "Bridging the gap between systems logic"
 * - 04. Capabilities (u = 0.27 -> 0.38): Arc over/beside central core near "Disciplined execution"
 * - 05. Philosophy (u = 0.38 -> 0.49): Restrained upper glide above cards near "How I approach building"
 * - 06. Facts/Radar (u = 0.49 -> 0.60): Restrained right corridor clearing central robot
 * - 07. Projects (u = 0.60 -> 0.72): Diagonal sweep guiding attention across case studies
 * - 08. Certificates (u = 0.72 -> 0.82): Subtle glide across verified credentials heading
 * - 09. FAQ (u = 0.82 -> 0.91): Left-center glide near questions & answers
 * - 10. Contact (u = 0.91 -> 1.00): Deliberate final approach into target socket (impact at u >= 0.94)
 */
function computeSectionMilestoneProgress(
  y: number,
  offsets: SectionOffsets
): { progress: number; section: string; introProgress: number } {
  // 0. Intro: progress is strictly 0.0, introProgress computes 0.0 -> 1.0 toward hero
  if (y < offsets.hero) {
    const introRange = Math.max(1, offsets.hero - offsets.intro)
    const introT = Math.max(0, Math.min(1, (y - offsets.intro) / introRange))
    return { progress: 0.0, section: 'intro', introProgress: introT }
  }

  // 1. Hero -> Narrative: 0.00 -> 0.09
  if (y < offsets.narrative) {
    const range = Math.max(1, offsets.narrative - offsets.hero)
    const t = Math.max(0, Math.min(1, (y - offsets.hero) / range))
    return { progress: t * 0.09, section: 'hero', introProgress: 1.0 }
  }

  // 2. Narrative -> About: 0.09 -> 0.18
  if (y < offsets.about) {
    const range = Math.max(1, offsets.about - offsets.narrative)
    const t = Math.max(0, Math.min(1, (y - offsets.narrative) / range))
    return { progress: 0.09 + t * 0.09, section: 'narrative', introProgress: 1.0 }
  }

  // 3. About -> Capabilities: 0.18 -> 0.27
  if (y < offsets.capabilities) {
    const range = Math.max(1, offsets.capabilities - offsets.about)
    const t = Math.max(0, Math.min(1, (y - offsets.about) / range))
    return { progress: 0.18 + t * 0.09, section: 'about', introProgress: 1.0 }
  }

  // 4. Capabilities -> Philosophy: 0.27 -> 0.38
  if (y < offsets.philosophy) {
    const range = Math.max(1, offsets.philosophy - offsets.capabilities)
    const t = Math.max(0, Math.min(1, (y - offsets.capabilities) / range))
    return { progress: 0.27 + t * 0.11, section: 'capabilities', introProgress: 1.0 }
  }

  // 5. Philosophy -> Facts (Radar): 0.38 -> 0.49
  if (y < offsets.facts) {
    const range = Math.max(1, offsets.facts - offsets.philosophy)
    const t = Math.max(0, Math.min(1, (y - offsets.philosophy) / range))
    return { progress: 0.38 + t * 0.11, section: 'philosophy', introProgress: 1.0 }
  }

  // 6. Facts (Radar) -> Projects: 0.49 -> 0.60
  if (y < offsets.projects) {
    const range = Math.max(1, offsets.projects - offsets.facts)
    const t = Math.max(0, Math.min(1, (y - offsets.facts) / range))
    return { progress: 0.49 + t * 0.11, section: 'facts', introProgress: 1.0 }
  }

  // 7. Projects -> Certificates: 0.60 -> 0.72
  if (y < offsets.certificates) {
    const range = Math.max(1, offsets.certificates - offsets.projects)
    const t = Math.max(0, Math.min(1, (y - offsets.projects) / range))
    return { progress: 0.60 + t * 0.12, section: 'projects', introProgress: 1.0 }
  }

  // 8. Certificates -> FAQ: 0.72 -> 0.82
  if (y < offsets.faq) {
    const range = Math.max(1, offsets.faq - offsets.certificates)
    const t = Math.max(0, Math.min(1, (y - offsets.certificates) / range))
    return { progress: 0.72 + t * 0.10, section: 'certificates', introProgress: 1.0 }
  }

  // 9. FAQ -> Contact Top: 0.82 -> 0.91
  if (y < offsets.contactTop) {
    const range = Math.max(1, offsets.contactTop - offsets.faq)
    const t = Math.max(0, Math.min(1, (y - offsets.faq) / range))
    return { progress: 0.82 + t * 0.09, section: 'faq', introProgress: 1.0 }
  }

  // 10. Contact Top -> Contact Bottom: 0.91 -> 1.00 (Impact & Shockwave Pulse at >= 0.94)
  const contactHeight = Math.max(1, offsets.contactBottom - offsets.contactTop)
  const t = Math.max(0, Math.min(1, (y - offsets.contactTop) / (contactHeight * 0.65)))
  return { progress: Math.min(1.0, 0.91 + t * 0.09), section: 'contact', introProgress: 1.0 }
}

/**
 * usePersistentFlightScroll
 * 
 * Heading-aware, section-based flight progress synchronized with Lenis and GSAP ScrollTrigger.
 * Dynamically tracks actual DOM section offsets and ensures 100% reversible bidirectional motion.
 */
export function usePersistentFlightScroll(prefersReducedMotion = false) {
  const scrollRef = useRef<PersistentFlightScrollState>({
    progress: 0,
    velocity: 0,
    currentSection: 'intro',
    introProgress: 0,
  })

  useEffect(() => {
    if (typeof window === 'undefined') return

    let offsets = getSectionOffsets()

    // Measure heading positions and synchronize 3D trajectory
    const syncHeadings = () => {
      offsets = getSectionOffsets()
      const metrics = measureHeadingMetrics()
      syncTrajectoryWithHeadings(metrics, window.innerWidth)
    }

    // Initial sync
    syncHeadings()

    // Immediate synchronous pre-evaluation on mount
    const initialScrollY = window.scrollY || window.pageYOffset
    const initial = computeSectionMilestoneProgress(initialScrollY, offsets)
    scrollRef.current.progress = initial.progress
    scrollRef.current.currentSection = initial.section
    scrollRef.current.introProgress = initial.introProgress
    globalFlightScroll.progress = initial.progress
    globalFlightScroll.currentSection = initial.section
    globalFlightScroll.introProgress = initial.introProgress

    if (prefersReducedMotion) return

    // Recompute offsets and heading waypoints on window resize, fonts load, or ScrollTrigger refresh
    ScrollTrigger.addEventListener('refresh', syncHeadings)
    window.addEventListener('resize', syncHeadings)

    if (document.fonts?.ready) {
      document.fonts.ready.then(syncHeadings)
    }

    // Master ScrollTrigger tracking from document top to document bottom
    const trigger = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.8,
      onUpdate: (self) => {
        const scrollY = window.scrollY || window.pageYOffset
        const { progress, section, introProgress } = computeSectionMilestoneProgress(scrollY, offsets)

        scrollRef.current.progress = progress
        scrollRef.current.velocity = self.getVelocity()
        scrollRef.current.currentSection = section
        scrollRef.current.introProgress = introProgress

        globalFlightScroll.progress = progress
        globalFlightScroll.velocity = self.getVelocity()
        globalFlightScroll.currentSection = section
        globalFlightScroll.introProgress = introProgress
      },
    })

    return () => {
      trigger.kill()
      ScrollTrigger.removeEventListener('refresh', syncHeadings)
      window.removeEventListener('resize', syncHeadings)
    }
  }, [prefersReducedMotion])

  return scrollRef
}
