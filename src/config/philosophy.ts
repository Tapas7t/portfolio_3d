import type { PhilosophyStep } from '../types'

export const philosophyConfig: PhilosophyStep[] = [
  {
    number: "01",
    title: "Understanding the problem",
    summary: "Root causes before code.",
    principles: [
      "Interrogating user assumptions and clarifying actual real-world constraints.",
      "Pinpointing failure modes, edge conditions, and data volume expectations early.",
      "Ensuring business intent and user convenience guide every architectural choice."
    ]
  },
  {
    number: "02",
    title: "Designing the experience",
    summary: "Clarity, hierarchy and tactility.",
    principles: [
      "Establishing calm, legible typographic hierarchies and clear visual anchors.",
      "Designing responsive layouts that communicate state intuitively across viewports.",
      "Introducing micro-interactions and motion only when they clarify relationships."
    ]
  },
  {
    number: "03",
    title: "Structuring the application",
    summary: "Modularity and strict contracts.",
    principles: [
      "Designing normalized, scalable data models in MongoDB or SQLite.",
      "Enforcing strict domain typing in TypeScript from database adapters to UI components.",
      "Keeping components decoupled, reusable, and single-responsibility."
    ]
  },
  {
    number: "04",
    title: "Building and integrating systems",
    summary: "Resilient APIs and pragmatic tools.",
    principles: [
      "Constructing RESTful endpoints with defensive input validation and clean error handling.",
      "Leveraging proven frameworks (React, Next.js, Node.js) with zero bloat.",
      "Implementing AI capabilities and external integrations via structured adapters."
    ]
  },
  {
    number: "05",
    title: "Testing and improving",
    summary: "Measurable performance and polish.",
    principles: [
      "Auditing keyboard navigation, ARIA semantics, and screen reader accessibility.",
      "Benchmarking bundle sizes, layout stability, and rendering framerates.",
      "Refining based on real-world usage patterns and progressive feedback."
    ]
  }
]
