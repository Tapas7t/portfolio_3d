# Personal 3D Developer Portfolio

A cinematic, editorial personal developer portfolio inspired by the visual storytelling, dramatic lighting, and typography of Dardo Studio.

Built as an architectural foundation for a **Full-Stack Developer** specializing in modern web applications, backend systems, interactive interfaces, and AI-powered products.

---

## 🎨 Visual & Design System

- **Palette**:
  - Near-Black: `#100E10` (Primary cinematic background)
  - Deep Burgundy: `#350D19` (Borders, atmospheric glows, card gradients)
  - Dark Wine: `#581526` (Specular highlights & active indicator accents)
  - Warm White: `#F7F5F2` (Headings, primary typography & About section canvas)
  - Light Gray: `#E8E6E4` (Subheadings & tech tags)
  - Neutral Gray: `#858187` (Body metadata & descriptions)
- **Typography**:
  - Display: **Instrument Serif** (italic where appropriate)
  - Body: **Inter**
- **3D Hero Direction**:
  - Original abstract metallic 3D sculpture in a dedicated scene container with low-key studio lighting, procedural geometries, smooth mouse parallax, and isolated slots for production `.glb` models.

---

## 📜 Scroll Storytelling System (Phase 4)

1. **Centralized GSAP Scroll Architecture**:
   - Central orchestrator in `src/animations/scrollStorytelling.ts` driving scrubbed, reversible timelines synchronized with Lenis and `gsap.ticker`.
   - Zero scattered, conflicting scroll listeners.
2. **Hero to Narrative Continuous Transition**:
   - Scrubbing down transforms the 3D sculpture (~180° rotation, translation from center-right into background depth).
   - Fades out opening hero copy and reveals the narrative statement (*"Curiosity turns ideas into experiences."*) and mindset cards with a staggered entrance.
3. **Floating Abstract 3D Objects**:
   - Restrained geometric elements (metallic rings, glass-like refractive octahedrons, small chrome cylinders, burgundy reflective toruses) that drift organically on the Z-axis as the narrative unfolds.
4. **Capabilities Transition**:
   - Smooth entrance for the services section: scales the central architectural core visual from 0.8 to 1.0 with subtle rotation while staggering the 6 surrounding capability cards from the center outward.
5. **Editorial Project Entrances**:
   - Mask transitions (`clip-path: inset(...)`), image reveal scaling, and staggered text metadata for MedConsults, LeadFlow, and NavGenie AI.
6. **Adaptive Navigation Capsule**:
   - Transparent header at the opening viewport.
   - Pale floating rounded capsule (`#F7F5F2`) that smoothly surfaces after scrolling past the hero fold with live active section indication.

---

## 🚀 Getting Started

### Installation
```bash
npm install
```

### Development Server
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

---

## ⚙️ Content Configuration

All personal details, URLs, and projects are centralized in `src/config/`:
- `src/config/site.ts`: Developer identity, name, wordmark, bio, email
- `src/config/social.ts`: GitHub, LinkedIn, Resume URLs (set to null when unavailable)
- `src/config/projects.ts`: Project statuses, summaries, architecture highlights
- `src/config/services.ts`: Capabilities and competencies
- `src/config/philosophy.ts`: Engineering principles
- `src/config/skills.ts`: Current skills and exploratory domains
- `src/config/faq.ts`: FAQ questions and answers
