import { useEffect } from 'react'
import { useLenis } from './hooks/useLenis'
import { useReducedMotion } from './hooks/useReducedMotion'
import { usePersistentFlightScroll } from './hooks/usePersistentFlightScroll'
import { initScrollStorytelling } from './animations/scrollStorytelling'

import { PersistentSceneContainer } from './scenes/shared/PersistentSceneContainer'
import { SiteHeader } from './components/layout/SiteHeader'
import { FloatingNavigation } from './components/navigation/FloatingNavigation'
import { SiteFooter } from './components/layout/SiteFooter'

import { HeroSection } from './components/sections/HeroSection'
import { NarrativeSection } from './components/sections/NarrativeSection'
import { AboutSection } from './components/sections/AboutSection'
import { ServicesSection } from './components/sections/ServicesSection'
import { ProjectsSection } from './components/sections/ProjectsSection'
import { PhilosophySection } from './components/sections/PhilosophySection'
import { TechnicalFactsSection } from './components/sections/TechnicalFactsSection'
import { FAQSection } from './components/sections/FAQSection'
import { ContactSection } from './components/sections/ContactSection'

export function App() {
  const prefersReducedMotion = useReducedMotion()

  // 1. Activate Lenis smooth scrolling with GSAP ticker sync
  useLenis(true)

  // 2. Initialize Persistent 3D Flight Scroll Tracking across Hero -> Contact
  usePersistentFlightScroll(prefersReducedMotion)

  // 3. Initialize Centralized GSAP Scroll Storytelling Timeline System
  useEffect(() => {
    const cleanup = initScrollStorytelling(prefersReducedMotion)
    return () => cleanup?.()
  }, [prefersReducedMotion])

  return (
    <div className="min-h-screen bg-[#100E10] text-[#F7F5F2] selection:bg-[#581526] selection:text-[#FFFFFF] relative">
      {/* Persistent Full-Page 3D Background Canvas (Single Unified Canvas) */}
      <PersistentSceneContainer />

      {/* Minimal Editorial Header */}
      <SiteHeader />

      {/* Floating Pale Navigation Capsule */}
      <FloatingNavigation />

      {/* Main Semantic Page Flow */}
      <main id="content" className="relative z-10 flex flex-col">
        {/* 01. Hero Section */}
        <HeroSection />

        {/* 02. Narrative Transition Section (Continuous Handoff) */}
        <NarrativeSection />

        {/* 03. About Section (Warm White Contrast Shift) */}
        <AboutSection />

        {/* 04. Services & Capabilities (Central Visual Core) */}
        <ServicesSection />

        {/* 05. Selected Projects Showcase (Parallax & Image Reveal) */}
        <ProjectsSection />

        {/* 06. Engineering Philosophy (Staggered Steps) */}
        <PhilosophySection />

        {/* 07. Technical Facts & Ruled Columns */}
        <TechnicalFactsSection />

        {/* 08. Accessible FAQ Accordion */}
        <FAQSection />

        {/* 09. Contact Section & Direct Inquiries */}
        <ContactSection />
      </main>

      {/* Editorial Footer */}
      <SiteFooter />
    </div>
  )
}

export default App
