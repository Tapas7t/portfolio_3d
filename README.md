# Personal 3D Developer Portfolio

A cinematic, editorial personal developer portfolio inspired by the visual storytelling, dramatic lighting, and typography of Dardo Studio.

Built as an architectural foundation for a **Full-Stack Developer** specializing in modern web applications, backend systems, interactive interfaces, and AI-powered products.

---

## 🎨 Design System & Visual Direction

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

## 📑 Portfolio Sections (Phase 2)

1. **Header**: Work and Menu triggers on left, personal wordmark centered, "Let's talk" action on right, and a floating pale rounded navigation capsule on scroll.
2. **Hero**: Full-screen cinematic hero with oversized italic serif headline *"Building beyond the ordinary."*, supporting text, 3D sculpture container, coordinates, and scroll indicator.
3. **Narrative Section**: Editorial transition section with floating card breakdown and the statement: *"Curiosity turns ideas into experiences."*
4. **About Section**: Spacious warm-white background introducing developer background, engineering pillars, and problem-solving approach.
5. **Services / Capabilities**: Central architectural core visual with 6 surrounding capabilities (Frontend Engineering, Backend Development, Full-Stack Applications, Interactive Experiences, API Integration, AI-powered Features).
6. **Selected Projects**:
   - **MedConsults**: Complete clinic management platform for multi-doctor practices.
   - **LeadFlow**: Lead management and CRM sales pipeline platform.
   - **NavGenie AI**: AI-powered local discovery and contextual travel assistance.
7. **Engineering Philosophy**: Five-stage discipline titled *"How I approach building."* (Understanding the problem, Designing the experience, Structuring the application, Building and integrating systems, Testing and improving).
8. **Technical Facts**: Ruled editorial column layout distinguishing production technologies from active research & exploration frontiers.
9. **FAQ**: Expandable, accessible 6-question accordion.
10. **Contact & Footer**: Large closing statement *"Have an idea worth building?"* / *"Let's turn it into something real."*, with configurable email, GitHub, LinkedIn, and resume slots.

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

## ⚙️ Customizing Content

All personal details, URLs, and projects are centralized in `src/config/`:
- `src/config/site.ts`: Developer identity, name, wordmark, bio, email
- `src/config/social.ts`: GitHub, LinkedIn, Resume URLs (set to null when unavailable)
- `src/config/projects.ts`: Project statuses, summaries, architecture highlights
- `src/config/services.ts`: Capabilities and competencies
- `src/config/philosophy.ts`: Engineering principles
- `src/config/skills.ts`: Current skills and exploratory domains
- `src/config/faq.ts`: FAQ questions and answers
