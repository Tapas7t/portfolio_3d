import type { TechFactGroup } from '../types'

export const technicalFactsConfig: TechFactGroup[] = [
  {
    category: "Frontend Technologies",
    technologies: ["React", "Next.js", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS"],
    isExploring: false
  },
  {
    category: "Backend Technologies",
    technologies: ["Node.js", "Express.js"],
    isExploring: false
  },
  {
    category: "Databases & Storage",
    technologies: ["MongoDB", "Mongoose", "SQLite"],
    isExploring: false
  },
  {
    category: "Programming Languages",
    technologies: ["Python", "JavaScript", "TypeScript"],
    isExploring: false
  },
  {
    category: "Tools & Workflow",
    technologies: ["Git", "GitHub", "REST APIs", "Vite", "npm"],
    isExploring: false
  },
  {
    category: "Areas Currently Exploring",
    technologies: [
      "Vector Search & Embeddings",
      "LLM Agent Orchestration",
      "Real-time WebGL Shaders & GLSL",
      "Event-Driven Streaming Architectures"
    ],
    isExploring: true
  }
]
