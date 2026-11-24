import { useLenis } from './hooks/useLenis'
import { SiteHeader } from './components/layout/SiteHeader'
import { FloatingNavigation } from './components/navigation/FloatingNavigation'
import { SiteFooter } from './components/layout/SiteFooter'

import { HeroSection } from './components/sections/HeroSection'
import { ProjectsSection } from './components/sections/ProjectsSection'
import { AboutSection } from './components/sections/AboutSection'
import { ServicesSection } from './components/sections/ServicesSection'
import { SkillsSection } from './components/sections/SkillsSection'
import { FAQSection } from './components/sections/FAQSection'
import { ContactSection } from './components/sections/ContactSection'

export function App() {
  // Activate Lenis smooth scrolling with GSAP ticker sync
  useLenis(true)

  return (
    <div className="min-h-screen bg-[#100E10] text-[#F7F5F2] selection:bg-[#581526] selection:text-[#FFFFFF] relative">
      {/* Editorial Header */}
      <SiteHeader />

      {/* Floating Section Navigation */}
      <FloatingNavigation />

      {/* Main Content Flow */}
      <main id="content" className="relative z-10 flex flex-col">
        <HeroSection />
        <ProjectsSection />
        <AboutSection />
        <ServicesSection />
        <SkillsSection />
        <FAQSection />
        <ContactSection />
      </main>

      {/* Editorial Footer */}
      <SiteFooter />
    </div>
  )
}

export default App
