# Personal 3D Developer Portfolio — Phase 1: Foundation & Architecture

A cinematic, editorial personal developer portfolio inspired by the visual storytelling, dramatic lighting, and typography of Dardo Studio.

Built as an architectural foundation for a **Full-Stack Developer** specializing in modern web applications, backend systems, interactive interfaces, and AI-powered products.

---

## 🎨 Visual & Design System

- **Palette**:
  - Near-Black: `#100E10` (Primary Background)
  - Deep Burgundy: `#350D19` (Borders, Accents & Atmospheric Shadows)
  - Dark Wine: `#581526` (Specular Highlights & Emissive Accents)
  - Warm White: `#F7F5F2` (Headings & Primary Text)
  - Light Gray: `#E8E6E4` (Subheadings & Tags)
  - Neutral Gray: `#858187` (Body text & Metadata)
- **Typography**:
  - Display: **Instrument Serif** (Italic where appropriate)
  - Body: **Inter**
- **3D Hero Direction**:
  - Original abstract metallic 3D sculpture with low-key studio lighting, procedural geometries, smooth mouse parallax, and isolated asset slots for future `.glb` production models.

---

## 🏗️ Architecture Overview

```text
src/
├── app/
├── assets/
│   ├── images/              # Placeholder slots for project covers (16:10 WebP)
│   ├── models/              # Stable slots: hero-sculpture.glb, narrative-object.glb
│   └── textures/            # HDRI & environment reflections
├── components/
│   ├── layout/              # SiteHeader, SiteFooter, Divider
│   ├── navigation/          # FloatingNavigation (dock), MobileMenu
│   ├── sections/            # HeroSection, ProjectsSection, AboutSection, ServicesSection, SkillsSection, FAQSection, ContactSection
│   └── ui/                  # EditorialHeading, SectionLabel, ProjectCard, ServiceItem, FAQAccordion, ContactLinks, WebGLFallback, SceneLoader
├── config/                  # Centralized editable configuration
│   ├── site.ts              # Developer identity, bio, editorial statement
│   ├── navigation.ts        # Sitemap & section references
│   ├── projects.ts          # MedConsults, LeadFlow, NavGenie AI
│   ├── services.ts          # Core service competencies & deliverables
│   ├── skills.ts            # Frontend, Backend, Databases, Tools
│   ├── faq.ts               # Frequently asked questions
│   └── social.ts            # GitHub, LinkedIn, Email
├── hooks/
│   ├── useLenis.ts          # Cinematic smooth scrolling synced to GSAP ticker
│   ├── useReducedMotion.ts  # Accessibility preference detector
│   └── useMediaQuery.ts     # Viewport breakpoints
├── scenes/
│   ├── hero/                # HeroScene & HeroSculpture
│   └── shared/              # SceneContainer (Canvas + WebGL check) & StudioLighting
├── styles/
│   ├── tokens.css           # CSS variables & typography tokens
│   └── index.css            # Base Tailwind CSS imports & scrollbars
├── types/
│   └── index.ts             # Comprehensive TypeScript interfaces
└── utils/
    └── cn.ts                # Class merging utility
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ (tested on Node.js v24)
- npm 9+

### Installation
```bash
npm install
```

### Development Server
Start the local Vite development server:
```bash
npm run dev
```

### Production Build
Verify TypeScript and build optimized assets:
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

---

## 📦 Tech Stack
- **Framework**: React 19 + Vite + TypeScript
- **Styling**: Tailwind CSS v4 + Design Tokens
- **3D & WebGL**: Three.js, React Three Fiber (`@react-three/fiber`), `@react-three/drei`
- **Animation & Motion**: GSAP + GSAP ScrollTrigger, Framer Motion
- **Smooth Scrolling**: Lenis (`lenis`)
- **Icons**: Lucide React
