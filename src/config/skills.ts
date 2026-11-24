import type { SkillCategory } from '../types'

export const skillsConfig: SkillCategory[] = [
  {
    title: "Frontend Engineering",
    description: "Creating responsive, accessible, and high-performance interfaces",
    skills: [
      { name: "React", focus: "Component architecture, hooks & lifecycle", isCore: true },
      { name: "Next.js", focus: "App Router, SSR & performance optimization", isCore: true },
      { name: "TypeScript", focus: "Strict typing, generics & domain models", isCore: true },
      { name: "JavaScript (ES6+)", focus: "Modern asynchronous execution & DOM APIs", isCore: true },
      { name: "Tailwind CSS", focus: "Design systems, responsive utilities & tokens", isCore: true }
    ]
  },
  {
    title: "Backend & Systems",
    description: "Architecting reliable server runtimes and data pipelines",
    skills: [
      { name: "Node.js", focus: "Event-driven architecture & asynchronous runtime", isCore: true },
      { name: "Express.js", focus: "RESTful API routes, middleware & validation", isCore: true },
      { name: "REST APIs", focus: "Contract design, rate limiting & error handling", isCore: true }
    ]
  },
  {
    title: "Databases & Storage",
    description: "Designing structured persistence models and query layers",
    skills: [
      { name: "MongoDB", focus: "Document modeling, aggregation pipelines & indexing", isCore: true },
      { name: "Mongoose", focus: "Schema validation, virtuals & middleware", isCore: true },
      { name: "SQLite", focus: "Embedded relational storage & local prototyping", isCore: false }
    ]
  },
  {
    title: "Programming Languages",
    description: "Core languages applied across systems and application layers",
    skills: [
      { name: "JavaScript", focus: "Full-stack runtime & browser capabilities", isCore: true },
      { name: "Python", focus: "Scripting, data processing & AI API workflows", isCore: true }
    ]
  },
  {
    title: "Tooling & Collaboration",
    description: "Version control and modern development practices",
    skills: [
      { name: "Git", focus: "Branching strategies, history management & rebasing", isCore: true },
      { name: "GitHub", focus: "Code review, workflows & release management", isCore: true }
    ]
  }
]
