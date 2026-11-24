import type { CapabilityItem } from '../types'

export const capabilitiesConfig: CapabilityItem[] = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    tagline: "Responsive, accessible, high-performance web applications",
    description: "Architecting component systems in React and Next.js with strict TypeScript typing, state management, and semantic HTML.",
    position: "top-left"
  },
  {
    id: "backend",
    title: "Backend Development",
    tagline: "Resilient server runtimes and dependable API contracts",
    description: "Building RESTful services and micro-endpoints with Node.js and Express, emphasizing validation, rate limiting, and structured error handling.",
    position: "top-right"
  },
  {
    id: "fullstack",
    title: "Full-Stack Applications",
    tagline: "End-to-end coherence from database schemas to client UX",
    description: "Designing database models in MongoDB and SQLite that align cleanly with client data requirements and user workflows.",
    position: "mid-left"
  },
  {
    id: "interactive",
    title: "Interactive Experiences",
    tagline: "Fluid transitions and tactile visual storytelling",
    description: "Crafting engaging web interfaces using smooth scrolling, micro-interactions, and 3D WebGL accents that respect accessibility.",
    position: "mid-right"
  },
  {
    id: "apis",
    title: "API Integration",
    tagline: "Seamless third-party connectivity and webhooks",
    description: "Connecting diverse services, payment gateways, messaging systems, and data pipelines into unified application workflows.",
    position: "bot-left"
  },
  {
    id: "ai",
    title: "AI-powered Features",
    tagline: "Practical intelligent capabilities within everyday software",
    description: "Integrating modern LLM APIs and prompt workflows with Python and Node.js to assist users, process text, and surface insights.",
    position: "bot-right"
  }
]
