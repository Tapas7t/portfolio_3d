import type { ProjectItem } from '../types'

export const projectsConfig: ProjectItem[] = [
  {
    id: "medconsults",
    title: "MedConsults",
    subtitle: "Complete clinic management system for one clinic with multiple doctors.",
    summary: "An integrated healthcare operations platform designed for medical clinics to orchestrate appointment scheduling, doctor availability, patient consultation records, and multi-staff administration in one cohesive environment.",
    problemStatement: "Multi-doctor outpatient clinics often struggle with fragmented appointment sheets, patient double-bookings, and disjointed consultation histories across different shifts.",
    status: "MVP Complete",
    category: "Full-Stack",
    technologies: ["React", "TypeScript", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    architectureHighlights: [
      "Role-based access control isolating administrative, clinical, and reception capabilities",
      "Normalized appointment scheduler preventing scheduling conflicts across doctor rosters",
      "Modular medical record schema engineered for responsive patient history retrieval"
    ],
    liveUrl: null,
    githubUrl: null,
    detailsUrl: null,
    coverSlot: "project-01-cover.webp",
    year: "2024"
  },
  {
    id: "leadflow",
    title: "LeadFlow",
    subtitle: "Lead management and structured sales pipeline CRM platform.",
    summary: "A focused customer relationship and lead qualification system designed to help growing teams capture, categorize, track, and nurture client inquiries through customized pipeline stages.",
    problemStatement: "Early-stage businesses frequently lose sales leads in cluttered spreadsheets without structured transition stages, follow-up notifications, or clear audit trails.",
    status: "In Development",
    category: "Full-Stack",
    technologies: ["Next.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    architectureHighlights: [
      "Customizable lead stage state machines with automated timeline tracking",
      "RESTful API architecture optimized for batch lead imports and webhook ingest",
      "Responsive Kanban board interface with optimistic UI updates"
    ],
    liveUrl: null,
    githubUrl: null,
    detailsUrl: null,
    coverSlot: "project-02-cover.webp",
    year: "2024"
  },
  {
    id: "navgenie-ai",
    title: "NavGenie AI",
    subtitle: "AI-powered local discovery and contextual travel assistance application.",
    summary: "An intelligent travel companion application leveraging generative AI and semantic query processing to discover local destinations, curate personalized itineraries, and answer contextual travel questions.",
    problemStatement: "Generic search engines surface fragmented, uncurated lists that require hours of cross-referencing for travelers planning itinerary routes.",
    status: "Active Exploration",
    category: "AI Product",
    technologies: ["Python", "FastAPI / Node.js", "React", "TypeScript", "REST APIs", "Tailwind CSS"],
    architectureHighlights: [
      "Contextual prompt orchestration parsing multi-factor travel constraints (budget, style, pacing)",
      "Streaming response architecture delivering progressive itinerary recommendations",
      "Interactive map and card view synchronizing geographic clusters with itinerary time slots"
    ],
    liveUrl: null,
    githubUrl: null,
    detailsUrl: null,
    coverSlot: "project-03-cover.webp",
    year: "2025"
  }
]
