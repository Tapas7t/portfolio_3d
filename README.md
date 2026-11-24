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

## 📱 Responsive & Accessibility Architecture (Phase 6)

1. **Multi-Viewport Audit**:
   - **Desktop (1440px, 1280px, 1024px)**: Generous editorial margins, central-right 3D sculpture placement, unobstructed lower-left typography, and floating pale capsule.
   - **Tablet (820px, 768px)**: Fluid 2-column project and capabilities layouts, proportional typography scale, and responsive 3D camera framing.
   - **Mobile (390px, 375px, 360px)**: Zero horizontal scrolling, auto-wrapped heading scales (`break-words`), simplified 3D geometry to preserve GPU memory, touch targets >= 44px, and accessible mobile drawer.
2. **Accessibility & WCAG Compliance**:
   - Semantic landmarks: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`.
   - Global visible keyboard focus rings (`:focus-visible`).
   - Accessible accordions with ARIA attributes and arrow key navigation (`ArrowDown`, `ArrowUp`, `Home`, `End`).
   - Modal case study with `Escape`-key dismissal and background scroll locking.
3. **Motion Preferences (`prefers-reduced-motion`)**:
   - Disables continuous idle rotations, pointer parallax tracking, and scrubbed scroll rotations.
   - Content and 3D scenes render as static, elegant editorial compositions.
4. **Resilient WebGL Fallback**:
   - When WebGL is unavailable, a static vector editorial graphic automatically replaces the canvas, preventing broken boundaries, console errors, or layout shifts.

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
