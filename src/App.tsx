import { useLenis } from './hooks/useLenis'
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
  // Activate Lenis smooth scrolling with GSAP ticker sync
  useLenis(true)

  return (
    <div className="min-h-screen bg-[#100E10] text-[#F7F5F2] selection:bg-[#581526] selection:text-[#FFFFFF] relative">
      {/* Minimal Editorial Header */}
      <SiteHeader />

      {/* Floating Pale Navigation Capsule */}
      <FloatingNavigation />

      {/* Main Semantic Page Flow */}
      <main id="content" className="relative z-10 flex flex-col">
        {/* 01. Hero Section */}
        <HeroSection />

        {/* 02. Narrative Transition Section */}
        <NarrativeSection />

        {/* 03. About Section (Warm White Contrast Shift) */}
        <AboutSection />

        {/* 04. Services & Capabilities (Central Visual Core) */}
        <ServicesSection />

        {/* 05. Selected Projects Showcase */}
        <ProjectsSection />

        {/* 06. Engineering Philosophy */}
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
