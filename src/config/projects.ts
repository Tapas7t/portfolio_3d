import type { ProjectItem } from '../types'

export const projectsConfig: ProjectItem[] = [
  {
    id: "medconsults",
    title: "MedConsults CRM",
    subtitle: "Single-clinic CRM and OPD queue booking platform with four role-based portals.",
    summary: "An integrated healthcare operations platform built for outpatient clinics to manage doctor discovery, conflict-free appointment booking, digital OPD queue tokens with QR passes, 7-column Leads Kanban pipelines, and finalised consultation notes across Patient, Doctor, Staff, and Admin portals.",
    problemStatement: "Single-clinic outpatient departments often rely on fragmented spreadsheets and manual check-ins, leading to double-booked slots, opaque waiting queues, and disjointed handoffs between reception, clinicians, and clinic administrators.",
    status: "Production",
    category: "Full-Stack",
    technologies: ["React 19", "TypeScript", "Express 5", "MongoDB", "Socket.io", "TanStack Query", "Tailwind CSS"],
    architectureHighlights: [
      "Four role-isolated portals (Patient, Doctor, Staff, Admin) enforced via server-side ownership checks, Zod validation, and full audit logging",
      "Real-time OPD queue and calendar sync powered by post-commit Socket.io rooms (user, doctor, clinic) with automatic polling fallback",
      "Hardened auth using in-memory JWT access tokens, rotating SHA-256 hashed HttpOnly refresh cookies with reuse detection, and 5-attempt lockouts",
      "Automated node-cron 24h/2h appointment reminders and transactional email delivery via Brevo HTTPS API with Nodemailer SMTP fallback"
    ],
    liveUrl: "https://crm-med-consults.vercel.app",
    githubUrl: "https://github.com/Tapas7t/CRM_MedConsults",
    detailsUrl: null,
    coverSlot: "project-01-cover.webp",
    coverImage: "/images/medconsults-cover.jpg",
    year: "2026"
  },
  {
    id: "scoop",
    title: "Scoop – Multi-Tenant Lead Management CRM (SaaS)",
    subtitle: "Multi-tenant CRM for managing business leads, teams, assignments, and reporting.",
    summary: "A multi-tenant SaaS CRM platform for managing business leads, teams, round-robin assignments, CSV imports, and operational reporting with strict tenant isolation, role-based portals, and real-time updates.",
    problemStatement: "Growing sales teams and multi-business agencies struggle with fragmented spreadsheets, manual lead routing, cross-tenant data leakage risks, and lack of visibility into overdue leads and conversion pipelines.",
    status: "Production",
    category: "Full-Stack",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Socket.io"],
    architectureHighlights: [
      "Architected tenant isolation with a Mongoose plugin that scopes queries to each business.",
      "Implemented Platform Owner, Business Admin and Agent roles with revocable sessions and audit logs.",
      "Implemented CSV lead import with column mapping, duplicate handling and background processing.",
      "Developed round-robin lead assignment with per-agent limits, overdue-lead alerts and reporting dashboards.",
      "Developed automated backend and frontend tests and integrated a GitHub Actions CI pipeline."
    ],
    liveUrl: "https://scoop-demo-iota.vercel.app",
    githubUrl: "https://github.com/Tapas7t/SCOOP",
    detailsUrl: null,
    coverSlot: "project-02-cover.webp",
    coverImage: "/images/scoop-cover.jpg",
    year: "2026"
  },
  {
    id: "navgenie-ai",
    title: "NavGenie",
    subtitle: "Curated India travel agency and custom trip planning web experience.",
    summary: "A modern travel agency and custom trip planning website for curated journeys across India, combining smooth scroll-driven 3D storytelling, regional destination discovery across seven signature circuits, interactive day-by-day itineraries, and direct WhatsApp concierge support.",
    problemStatement: "Standard travel booking portals overwhelm travellers with generic package grids instead of conveying the atmosphere of regional circuits or offering clear, day-by-day itinerary breakdowns and direct trip-planning support.",
    status: "Production",
    category: "Interactive Web",
    technologies: ["React 19", "TypeScript", "Three.js", "GSAP", "Lenis", "Motion", "Tailwind CSS"],
    architectureHighlights: [
      "Persistent 3D WebGL canvas (WorldCanvas3D) with custom Three.js scenes including Taj Mahal and mountain billboard compositions",
      "Smooth scroll-driven narrative progression orchestrated with Lenis, GSAP timelines, and Motion transitions",
      "Modular circuit explorer (ExploreToursPage, TourDetailView, TourDossierModal) covering Ladakh, Spiti, Rajasthan, Varanasi, Kerala, Hampi, and Meghalaya",
      "Integrated WhatsApp concierge widget enabling instant custom trip inquiries directly from itinerary views"
    ],
    liveUrl: "https://navgenie.vercel.app",
    githubUrl: "https://github.com/Tapas7t/NavGenie",
    detailsUrl: null,
    coverSlot: "project-03-cover.webp",
    coverImage: "/images/navgenie-cover.jpg",
    year: "2026"
  }
]
