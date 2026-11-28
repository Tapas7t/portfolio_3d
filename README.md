# Tapas Karmakar — 3D Developer Portfolio

A cinematic, editorial personal developer portfolio featuring a unified full-page 3D WebGL scene, typography-weaving arrow flight journey, interactive technical radar, and modular full-stack architecture showcases.

Built by **Tapas Karmakar** ([@Tapas7t](https://github.com/Tapas7t)).

---

## ✦ Core Features & Architecture

### 1. Persistent 3D Arrow Journey (`ArcaneEmberArrow`)
- A single, continuous Three.js canvas mounted at the application root (`PersistentSceneContainer`).
- Precomputed Catmull-Rom flight splines dynamically synchronized with measured DOM headings (`syncTrajectoryWithHeadings`).
- **Arcane Ember Energy Aesthetic**: Multi-layered glowing core, dynamic specular point lighting, trailing particle emitters, and aerodynamic banking.
- **Responsive Viewport Tiers**: Tailored trajectories and camera framing for Desktop, Tablet, and Mobile.
- **Scroll-Driven Physics**: Driven by Lenis smooth scrolling and GSAP ScrollTrigger ticker, 100% reversible with zero latency.

### 2. Destination Futuristic Target Portal (`FuturisticTarget`)
- Positioned in world space at the Contact section in the **right corner** with an elegant **leftward upper tilt** (`rotation={[0.26, -0.06, 0.22]}`).
- Central tungsten arrestor socket, 12-segment mechanical iris blades, floating segmented orbital lightguides, and heavy perimeter stator ring.
- **Gradual Scroll Reveal**: Smooth awakening between $0.76 \le u \le 0.92$, settling at 1.0 scale prior to arrival.
- **Coaxial Docking & Impact**: Reversible shockwave pulse and core energy surge triggered as the arrow enters the socket at $u \ge 0.94$.
- **Background Stacking**: Rendered on the WebGL canvas layer (`z-10`) behind foreground DOM content (`z-20`) across FAQ, Contact, and the transparent Footer.

### 3. Interactive Technical Radar (`TechnologyRadar`)
- Cybernetic companion robot with real-time head tracking and precision targeting laser.
- **6 Active Knowledge Sectors**: Frontend, Backend, Database, Programming, AI & ML, and Tools & Infrastructure.
- **Dynamic Orbital Constellations**: Hovering or clicking a sector re-aims the laser, adjusts beam intensity, and projects high-contrast floating technology cards.
- Mobile-responsive bottom-sheet drawer for touch devices with portal-based backdrop dismissal.

### 4. Selected Projects Showcase (`ProjectsSection`)
- Production case studies representing authentic engineering scope:
  - **MedConsults**: Multi-Doctor Healthcare Platform (Next.js, TypeScript, Tailwind CSS, PostgreSQL, Prisma).
  - **LeadFlow**: B2B Lead Management & Sales Intelligence CRM (React, Node.js, Express, MongoDB, Redis).
  - **NavGenie AI**: Intelligent Multi-Agent Workflow Engine (FastAPI, Python, LangChain, React, Vector DB).
- **Dual Modal Actions**:
  - `View Architecture`: System architecture diagrams, component trees, data flow pipelines, and technical tradeoffs.
  - `View Details`: Problem statement, engineering highlights, and live demo links.

### 5. Verified Credentials & Certifications (`CertificatesSection`)
- Verified certificates with direct verification links to credential authorities.

### 6. Accessible FAQ Accordion (`FAQSection`)
- WCAG-compliant keyboard navigation (Arrow Up/Down, Home, End, Enter, Space).
- Smooth CSS height transitions and elevated surface contrast.

### 7. Completely Transparent Footer (`SiteFooter`)
- Fully transparent background (`bg-transparent`) allowing the 3D target and arrow docking to show through.
- Complete Index Sitemap navigation, developer wordmark, copyright metadata, and animated "Back to top" launcher.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework & UI** | React 19, TypeScript, Vite 8, Tailwind CSS v4 |
| **3D & WebGL** | Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`) |
| **Motion & Physics** | GSAP 3 (ScrollTrigger), Lenis Smooth Scroll, Framer Motion |
| **Icons & Assets** | Lucide React, Custom SVG Icons |
| **Linting & Tooling** | Oxlint, TypeScript Compiler (`tsc -b`) |

---

## 📁 Project Structure

```text
3d-portfolio/
├── public/
│   ├── favicon.svg                   # Brand favicon
│   ├── icons.svg                     # Vector icon sprite
│   └── Tapas-Karmakar-Resume.pdf     # Verifiable PDF resume
├── src/
│   ├── animations/
│   │   └── scrollStorytelling.ts     # Master GSAP ScrollTrigger timeline system
│   ├── components/
│   │   ├── layout/
│   │   │   ├── SiteHeader.tsx        # Responsive sticky editorial header
│   │   │   └── SiteFooter.tsx        # Transparent footer with sitemap & back-to-top
│   │   ├── navigation/
│   │   │   ├── FloatingNavigation.tsx# Floating capsule navigation
│   │   │   └── MobileMenu.tsx        # Accessible slide-out mobile drawer
│   │   ├── radar/                    # Technical Radar system
│   │   │   ├── TechnologyRadar.tsx   # Radar coordinator & canvas
│   │   │   ├── RadarRobotCompanion.tsx # Procedural 3D robot companion
│   │   │   ├── RadarLaserOverlay.tsx # Precision SVG aiming laser
│   │   │   └── FloatingTechnologyCards.tsx # Dynamic constellation cards
│   │   ├── sections/                 # Main portfolio sections
│   │   │   ├── IntroSection.tsx      # Scene 00 prologue
│   │   │   ├── HeroSection.tsx       # Hero editorial typography
│   │   │   ├── NarrativeSection.tsx  # Engineering mindset statement
│   │   │   ├── AboutSection.tsx      # Background & technical pillars
│   │   │   ├── ServicesSection.tsx   # Core capabilities
│   │   │   ├── PhilosophySection.tsx # 5-step engineering methodology
│   │   │   ├── TechnicalFactsSection.tsx # Technical Radar wrapper
│   │   │   ├── ProjectsSection.tsx   # Case study showcases
│   │   │   ├── CertificatesSection.tsx # Verified credentials
│   │   │   ├── FAQSection.tsx        # Accessible accordion
│   │   │   └── ContactSection.tsx    # Direct inquiries & email composer
│   │   └── ui/                       # Reusable accessible UI components
│   │       ├── ProjectCard.tsx       # Case study card with dual action triggers
│   │       ├── ProjectDetailModal.tsx# Architecture & overview modal dialog
│   │       ├── FAQAccordion.tsx      # Keyboard-navigable accordion
│   │       └── ContactLinks.tsx      # 1-click email copy & mail client launcher
│   ├── config/                       # Centralized declarative configuration
│   │   ├── site.ts                   # Developer identity, bio, contact
│   │   ├── navigation.ts             # Anchor links & sitemap definitions
│   │   ├── projects.ts               # Case study metadata & architecture notes
│   │   ├── certificates.ts           # Verified credentials & URLs
│   │   └── faq.ts                    # FAQ question & answer data
│   ├── hooks/
│   │   ├── useLenis.ts               # Cinematic smooth scrolling with GSAP ticker
│   │   ├── usePersistentFlightScroll.ts # Heading-aware flight progress tracking
│   │   └── useReducedMotion.ts       # Accessibility prefers-reduced-motion hook
│   ├── scenes/
│   │   ├── arrow/
│   │   │   ├── ArcaneVioletArrow.tsx # Persistent Arcane Ember Arrow mesh & particles
│   │   │   ├── ArrowJourneyController.tsx # Spline evaluation & pursuit camera
│   │   │   └── flightTrajectory.ts   # Catmull-Rom waypoints & dynamic DOM sync
│   │   ├── target/
│   │   │   └── FuturisticTarget.tsx  # Procedural 3D target portal & impact shockwave
│   │   └── shared/
│   │       ├── PersistentSceneContainer.tsx # Single unified fixed WebGL Canvas
│   │       └── StudioLighting.tsx    # Calibrated studio lights & environment
│   ├── styles/                       # CSS tokens and Tailwind setup
│   ├── types/                        # Strongly-typed TypeScript interfaces
│   ├── App.tsx                       # Root composition
│   └── main.tsx                      # Vite React entrypoint
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts                    # Chunk-splitting configuration
```

---

## ⚡ Performance & Optimization Highlights

1. **Zero Multi-Canvas Overhead**: One single WebGL Canvas mounted at the application root; all 3D objects (Arrow, Lights, Particles, Target) share a single render context.
2. **Offscreen RAF Pausing**: Visibility-based tab throttling drops WebGL draw calls to 0 when the tab is hidden or minimized.
3. **Smart Vendor Code Splitting**: Vite Rollup manual chunks isolate Three.js, React Three Fiber, Framer Motion, and GSAP/Lenis into distinct, long-term cacheable chunks.
4. **DPR Clamping**: Device Pixel Ratio is strictly capped between `[1, 1.75]` to eliminate thermal throttling on mobile and high-density Retina displays.
5. **No Per-Frame Allocations**: Spline vectors, quaternions, and matrices are pre-allocated and reused within render loops to prevent GC frame drops.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ (Node 20+ recommended)
- npm, pnpm, or yarn

### Installation
```bash
# Clone the repository
git clone https://github.com/Tapas7t/portfolio_3d.git

# Navigate into the project directory
cd portfolio_3d

# Install dependencies
npm install
```

### Development
```bash
# Start local development server with Hot Module Replacement (HMR)
npm run dev
```

### Production Build
```bash
# Run TypeScript type check and compile production bundle
npm run build
```

### Production Preview
```bash
# Preview production build locally
npm run preview
```

### Linting
```bash
# Run Oxlint across the codebase
npm run lint
```

---

## 👨‍💻 Author

**Tapas Karmakar**  
- **Role**: Full-Stack Developer  
- **GitHub**: [@Tapas7t](https://github.com/Tapas7t)  
- **Email**: [contactattapas@gmail.com](mailto:contactattapas@gmail.com)  
- **Portfolio**: [https://github.com/Tapas7t/portfolio_3d](https://github.com/Tapas7t/portfolio_3d)

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
