export interface RadarCategory {
  id: string
  label: string
  shortLabel: string
  number: string
  angleDeg: number // Angle in degrees on desktop/tablet circle (0 = 3 o'clock, 90 = 6 o'clock)
  description: string
  activeTechnologies: string[]
  exploringTechnologies: string[]
}

/**
 * Radar Categories Config
 * Preserves the verified skills data from Stage 7.0 audit, organized into the
 * 6 approved categories with balanced angles leaving vertical breathing room.
 */
export const radarCategories: RadarCategory[] = [
  {
    id: 'frontend',
    label: 'FRONTEND',
    shortLabel: 'Frontend',
    number: '01',
    angleDeg: -60, // Top-Right (~2 o'clock)
    description: 'Responsive, accessible, high-performance client web applications',
    activeTechnologies: ['React', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'HTML5', 'CSS3'],
    exploringTechnologies: ['WebGL Shaders & GLSL', 'Three.js / R3F Performance'],
  },
  {
    id: 'backend',
    label: 'BACKEND',
    shortLabel: 'Backend',
    number: '02',
    angleDeg: 0, // Mid-Right (3 o'clock)
    description: 'Resilient server runtimes, micro-endpoints and dependable REST contracts',
    activeTechnologies: ['Node.js', 'Express.js', 'Python', 'REST APIs'],
    exploringTechnologies: ['FastAPI Microservices', 'Streaming Architectures'],
  },
  {
    id: 'database',
    label: 'DATABASE',
    shortLabel: 'Database',
    number: '03',
    angleDeg: 60, // Bottom-Right (~4 o'clock)
    description: 'Structured data persistence, indexing and schema validation',
    activeTechnologies: ['MongoDB', 'Mongoose', 'SQLite'],
    exploringTechnologies: ['Schema Migration Workflows', 'Index Optimization'],
  },
  {
    id: 'ai-ml',
    label: 'AI / ML',
    shortLabel: 'AI / ML',
    number: '04',
    angleDeg: 120, // Bottom-Left (~8 o'clock)
    description: 'Generative AI integrations, prompt pipelines and semantic workflows',
    activeTechnologies: ['Google AI Studio', 'Gemini API Integration', 'Prompt Engineering', 'Python'],
    exploringTechnologies: ['Vector Search & Embeddings', 'LLM Agent Orchestration'],
  },
  {
    id: 'tools-platforms',
    label: 'TOOLS & PLATFORMS',
    shortLabel: 'Tools',
    number: '05',
    angleDeg: 180, // Mid-Left (9 o'clock)
    description: 'Modern development workflows, package ecosystems and versioning',
    activeTechnologies: ['Git', 'GitHub', 'Vite', 'npm', 'Postman'],
    exploringTechnologies: ['Bundle Profiling', 'Performance Budgets'],
  },
  {
    id: 'devops',
    label: 'DEVOPS',
    shortLabel: 'DevOps',
    number: '06',
    angleDeg: 240, // Top-Left (~10 o'clock, equivalent to -120 deg)
    description: 'Verified compilation pipelines, automated linting and code quality',
    activeTechnologies: ['Vite Build Pipeline', 'TypeScript Compiler (tsc)', 'Oxlint / Code Quality', 'Environment Config (.env)', 'Semantic Versioning'],
    exploringTechnologies: ['Automated CI/CD Workflows'],
  },
]

export const RADAR_RADIUS = {
  desktop: 215, // px from center (leaves comfortable 48px breathing room in 520px container)
  tablet: 168,  // px from center
} as const

/**
 * Stage 7.2.7 Experiment Flag: Enclosed Dark Background Environment
 * When true: renders the self-contained, fully opaque deep burgundy/espresso environment.
 * When false: renders the original Stage 7.2.6 transparent layout.
 */
export const ENCLOSED_BACKGROUND_EXPERIMENT = true

