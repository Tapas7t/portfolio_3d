# Personal 3D Developer Portfolio

A cinematic, editorial personal developer portfolio inspired by the visual storytelling, dramatic lighting, and typography of Dardo Studio.

Built as an architectural foundation for a **Full-Stack Developer** specializing in modern web applications, backend systems, interactive interfaces, and AI-powered products.

---

## 🎨 Design System & Aesthetic Foundation

* **Palette**:
  * Near-Black: `#100E10` (Primary background canvas)
  * Deep Burgundy: `#350D19` (Borders, atmospheric glows, card gradients)
  * Dark Wine: `#581526` (Specular highlights & active indicator accents)
  * Warm White: `#F7F5F2` (Headings, primary typography & About section canvas)
  * Light Gray: `#E8E6E4` (Subheadings & tech tags)
  * Neutral Gray: `#858187` (Body metadata & descriptions)
* **Typography**:
  * Display: **Instrument Serif** (italic where appropriate)
  * Body: **Inter**
* **3D Hero Direction**:
  * Original abstract metallic sculpture with studio lighting, procedural geometries, smooth mouse parallax, and isolated slots for production `.glb` models.

---

## 🏗️ Project Architecture

```text
3d-portfolio/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── animations/
│   │   └── scrollStorytelling.ts     # Centralized GSAP ScrollTrigger timeline system
│   ├── assets/
│   │   ├── images/                   # Slots for project covers (16:9 or 16:10 WebP)
│   │   ├── models/                   # Slots for .glb models (hero-sculpture.glb, etc.)
│   │   └── textures/                 # Environment HDRIs and reflections
│   ├── components/
│   │   ├── layout/
│   │   │   ├── SiteHeader.tsx        # Minimal editorial header with sitemap triggers
│   │   │   ├── SiteFooter.tsx        # Footer with metadata, sitemap & back-to-top
│   │   │   └── Divider.tsx           # Subtle ruled border dividers
│   │   ├── navigation/
│   │   │   ├── FloatingNavigation.tsx# Pale floating capsule with active section pills
│   │   │   └── MobileMenu.tsx        # Accessible drawer with Escape-key listener
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx       # 3D Hero + oversized lower-left typography
│   │   │   ├── NarrativeSection.tsx  # Mindset statement + floating narrative cards
│   │   │   ├── AboutSection.tsx      # Warm-white contrast shift & engineering pillars
│   │   │   ├── ServicesSection.tsx   # Central architectural core + 6 capabilities
│   │   │   ├── ProjectsSection.tsx   # MedConsults, LeadFlow, NavGenie AI
│   │   │   ├── PhilosophySection.tsx # 5-step engineering methodology
│   │   │   ├── TechnicalFactsSection.tsx # Ruled columns: active stack vs. R&D
│   │   │   ├── FAQSection.tsx        # Accessible 6-question accordion
│   │   │   └── ContactSection.tsx    # Direct email composer & social slots
│   │   └── ui/
│   │       ├── EditorialHeading.tsx  # Responsive serif heading component
│   │       ├── SectionLabel.tsx      # Restrained uppercase metadata badge
│   │       ├── ProjectCard.tsx       # Interactive card with mask reveals & parallax
│   │       ├── ProjectDetailModal.tsx# Accessible case study dialog (Escape-closable)
│   │       ├── FAQAccordion.tsx      # Keyboard-navigable accordion (Arrow keys)
│   │       ├── ContactLinks.tsx      # 1-click email copy & mailto launcher
│   │       ├── SceneLoader.tsx       # Three.js Suspense fallback
│   │       └── WebGLFallback.tsx     # Resilient static editorial graphic
│   ├── config/
│   │   ├── site.ts                   # Developer identity, name, wordmark, bio, email
│   │   ├── navigation.ts             # Sitemaps & anchor definitions
│   │   ├── projects.ts               # Project items, architecture notes, statuses
│   │   ├── services.ts               # 6 core capabilities
│   │   ├── philosophy.ts             # 5 engineering principles
│   │   ├── skills.ts                 # Active technologies & exploratory domains
│   │   ├── faq.ts                    # 6 core FAQ questions and answers
│   │   ├── social.ts                 # GitHub, LinkedIn, Resume URLs (safe nulls)
│   │   └── index.ts                  # Centralized re-export
│   ├── hooks/
│   │   ├── useLenis.ts               # Cinematic smooth scroll synced with GSAP
│   │   ├── useHeroScrollTrigger.ts   # Scrub-based scroll progress detector
│   │   ├── useReducedMotion.ts       # prefers-reduced-motion listener
│   │   └── useMediaQuery.ts          # Responsive viewport detector
│   ├── scenes/
│   │   ├── hero/
│   │   │   ├── HeroScene.tsx         # Responsive canvas wrapper & vignette
│   │   │   ├── HeroSculpture.tsx     # Motion, idle rotation, and parallax
│   │   │   ├── HeroSculptureModel.tsx# Decoupled GLB loader with procedural fallback
│   │   │   ├── ProceduralSculpture.tsx # Asymmetrical chrome & titanium ribbons
│   │   │   ├── FloatingNarrativeObjects.tsx # Floating rings, glass prisms, chrome pegs
│   │   │   └── sculptureGeometry.ts  # Catmull-Rom parametric ribbon curves
│   │   └── shared/
│   │       ├── SceneContainer.tsx    # Canvas + offscreen rendering pause + WebGL check
│   │       └── StudioLighting.tsx    # Key, dual rim lights, shadows & studio env
│   ├── styles/
│   │   ├── tokens.css                # CSS variables, typography & layout tokens
│   │   └── index.css                 # Base Tailwind CSS, focus rings & scrollbars
│   ├── types/
│   │   └── index.ts                  # TypeScript interfaces
│   ├── utils/
│   │   └── cn.ts                     # ClassName utility
│   ├── App.tsx                       # Root component & animation lifecycle
│   └── main.tsx                      # Vite React mount
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts                    # Optimized Rollup code-splitting chunks
```

---

## ⚡ Performance & Optimization Highlights

1. **Offscreen Rendering Pause**:
   * Uses an `IntersectionObserver` on the 3D Hero canvas. When scrolled past the hero/narrative section, `frameloop` switches from `"always"` to `"never"`.
   * **Result**: **0% GPU consumption** while reading About, Projects, Services, Philosophy, FAQ, or Contact.
2. **Code Splitting & Bundle Isolation**:
   * Configured `rollupOptions.output.manualChunks` in `vite.config.ts`.
   * Three.js, R3F, and GSAP/Lenis/Framer Motion are split into dedicated cacheable vendor chunks.
   * **Main App Bundle**: Compressed down to **~94 kB gzipped** for instant initial paint.
3. **Adaptive Mobile 3D Geometry**:
   * Detects mobile viewports (`viewport.width < 5.5`) and dynamically adjusts segment counts on the procedural ribbon while omitting heavy secondary floaters.
4. **Device Pixel Ratio Cap**:
   * Canvas DPR is strictly capped at `[1, 1.75]` to eliminate overheating on high-density Retina and mobile displays.

---

## 🚀 Commands & Development

### 1. Installation
```bash
npm install
```

### 2. Local Development Server
```bash
npm run dev
```
*Starts Vite development server with Hot Module Replacement (HMR) at `http://localhost:5173/`.*

### 3. Production Build
```bash
npm run build
```
*Compiles TypeScript and creates optimized production assets in `dist/`.*

### 4. Production Preview
```bash
npm run preview
```
*Locally serves the production build at `http://localhost:4173/`.*

---

## 🛠️ Content Customization Guide

All personal data is centralized in `src/config/`:

| Config File | What to Edit |
| :--- | :--- |
| `src/config/site.ts` | Developer name, wordmark, role, hero copy, narrative statement, about bio, and contact email. |
| `src/config/social.ts` | GitHub profile URL, LinkedIn profile URL, and Resume PDF link (set to `null` if unavailable). |
| `src/config/projects.ts` | Project titles, tags, problem statements, architecture points, GitHub URLs, and Live Demo URLs. |
| `src/config/services.ts` | Core service capabilities, taglines, and descriptions. |
| `src/config/skills.ts` | Production tech stack vs. exploratory R&D frontiers. |
| `src/config/philosophy.ts` | 5-step engineering methodology principles. |
| `src/config/faq.ts` | Answers to the 6 core questions. |

---

## 📦 Asset Replacement Instructions

### 1. Custom 3D Model (`.glb` / `.gltf`)
1. Place your optimized glTF/GLB binary file at:
   ```text
   src/assets/models/hero-sculpture.glb
   ```
2. Recommendation: Keep file size under **2.5 MB** and use Draco mesh compression.
3. Pass `modelUrl="/src/assets/models/hero-sculpture.glb"` to `HeroScene` in `src/components/sections/HeroSection.tsx`.
4. Camera framing, studio lighting, and GSAP scroll movements are already pre-calibrated.

### 2. Project Cover Images
1. Save 16:9 or 16:10 aspect ratio WebP screenshots in `src/assets/images/`:
   * `project-01-cover.webp` (MedConsults)
   * `project-02-cover.webp` (LeadFlow)
   * `project-03-cover.webp` (NavGenie AI)
2. Import and pass the image URL to `coverSlot` in `src/config/projects.ts`.

---

## 🌐 Production Deployment

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```
*Or connect your GitHub repository directly to Vercel with framework preset `Vite`.*

### Deploy to Netlify
1. Build command: `npm run build`
2. Publish directory: `dist`

### Deploy to Cloudflare Pages
1. Framework preset: `Vite`
2. Build command: `npm run build`
3. Output directory: `dist`
