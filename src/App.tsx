import { useEffect, useState } from 'react'
import { useLenis } from './hooks/useLenis'
import { useReducedMotion } from './hooks/useReducedMotion'
import { usePersistentFlightScroll } from './hooks/usePersistentFlightScroll'
import { initScrollStorytelling } from './animations/scrollStorytelling'

import { PersistentSceneContainer } from './scenes/shared/PersistentSceneContainer'
import { SiteHeader } from './components/layout/SiteHeader'
import { FloatingNavigation } from './components/navigation/FloatingNavigation'
import { SiteFooter } from './components/layout/SiteFooter'

import { IntroSection } from './components/sections/IntroSection'
import { HeroSection } from './components/sections/HeroSection'
import { NarrativeSection } from './components/sections/NarrativeSection'
import { AboutSection } from './components/sections/AboutSection'
import { ServicesSection } from './components/sections/ServicesSection'
import { ProjectsSection } from './components/sections/ProjectsSection'
import { PhilosophySection } from './components/sections/PhilosophySection'
import { TechnicalFactsSection } from './components/sections/TechnicalFactsSection'
import { CertificatesSection } from './components/sections/CertificatesSection'
import { FAQSection } from './components/sections/FAQSection'
import { ContactSection } from './components/sections/ContactSection'
import { ArcaneVioletPreviewModal } from './scenes/arrow/ArcaneVioletPreviewModal'

export function App() {
  const prefersReducedMotion = useReducedMotion()
  const [showArcaneModal, setShowArcaneModal] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search)
      const p = params.get('prototype')
      return p === 'arcane-ember' || p === 'arcane-violet'
    }
    return false
  })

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
    <div className="min-h-screen bg-gradient-to-b from-[#F0E6D6] via-[#F0E6D6] via-[85%] to-[#191615] text-[#191615] selection:bg-[#461B22] selection:text-[#FBF8F3] relative">
      {/* Persistent Full-Page 3D Background Canvas (Single Unified Canvas) */}
      <PersistentSceneContainer />

      {/* Minimal Editorial Header */}
      <SiteHeader />

      {/* Floating Pale Navigation Capsule */}
      <FloatingNavigation />

      {/* Main Semantic Page Flow */}
      <main id="content" className="relative flex flex-col">
        {/* 00. Scene 00: 3D Arrow Prologue (Arrow-Only Intro) */}
        <IntroSection />

        {/* 01. Hero Section */}
        <HeroSection />

        {/* 02. Narrative Transition Section (Continuous Handoff) */}
        <NarrativeSection />

        {/* 03. About Section (Warm White Contrast Shift) */}
        <AboutSection />

        {/* 04. Services & Capabilities (Central Visual Core) */}
        <ServicesSection />

        {/* 05. Engineering Philosophy (Staggered Steps) */}
        <PhilosophySection />

        {/* 06. Technical Facts & Ruled Columns */}
        <TechnicalFactsSection />

        {/* 07. Selected Projects Showcase (Parallax & Image Reveal) */}
        <ProjectsSection />

        {/* 08. Verified Certifications & Credentials */}
        <CertificatesSection />

        {/* 09. Accessible FAQ Accordion */}
        <FAQSection />

        {/* 10. Contact Section & Direct Inquiries */}
        <ContactSection />
      </main>

      {/* Editorial Footer */}
      <SiteFooter />

      {/* Discrete Arcane Ember Prototype Studio Trigger Pill */}
      <button
        onClick={() => setShowArcaneModal(true)}
        className="fixed bottom-4 right-4 z-40 px-3 py-1.5 rounded-full bg-[#2D161B]/90 border border-[#D99A54]/50 text-[#FFF1D0] text-xs font-mono backdrop-blur-md hover:bg-[#3D1E25] hover:border-[#E8B66F]/80 shadow-lg shadow-black/50 flex items-center gap-1.5 transition-all group"
        title="Inspect Arcane Ember Magical Energy Arrow Prototype"
      >
        <span className="w-2 h-2 rounded-full bg-[#E8B66F] group-hover:animate-ping" />
        <span>Arcane Ember Studio</span>
      </button>

      {/* Arcane Violet Prototype Inspector Modal */}
      <ArcaneVioletPreviewModal
        isOpen={showArcaneModal}
        onClose={() => setShowArcaneModal(false)}
      />
    </div>
  )
}

export default App
