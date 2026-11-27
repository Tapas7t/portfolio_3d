export type TechnologyStatus = 'CORE' | 'BUILDING' | 'EXPLORING'

export interface TechnologyItem {
  name: string
  status: TechnologyStatus
  context: string
  relatedProject?: {
    id: string
    title: string
    role: string
  }
  capabilities: string[]
}

export interface RadarCategory {
  id: string
  label: string
  shortLabel: string
  number: string
  angleDeg: number // Angle in degrees on desktop/tablet circle (0 = 3 o'clock, 90 = 6 o'clock)
  tagline: string
  description: string
  technologies: TechnologyItem[]
  activeTechnologies: string[]
  exploringTechnologies: string[]
}

/**
 * Radar Categories Config
 * Upgraded in Stage 7.3.1 to incorporate rich skill intelligence:
 * authentic engineering statuses (CORE, BUILDING, EXPLORING),
 * practical context descriptions, project cross-references, and capability breakdowns.
 */
export const radarCategories: RadarCategory[] = [
  {
    id: 'frontend',
    label: 'FRONTEND',
    shortLabel: 'Frontend',
    number: '01',
    angleDeg: -60, // Top-Right (~2 o'clock)
    tagline: 'Client Architecture & Performance',
    description: 'Responsive, accessible, and high-performance client web applications engineered with modern component lifecycles.',
    technologies: [
      {
        name: 'React',
        status: 'CORE',
        context: 'Primary component runtime for architecting modular, state-driven user interfaces and complex client interactions.',
        relatedProject: {
          id: 'medconsults',
          title: 'MedConsults',
          role: 'Interactive Clinic Management Platform',
        },
        capabilities: [
          'Modular component hierarchy & custom hooks',
          'Optimistic UI state management & memoized re-renders',
          'Strict accessibility & keyboard navigation standards',
        ],
      },
      {
        name: 'Next.js',
        status: 'BUILDING',
        context: 'Full-stack React framework utilized for server-side rendering, hybrid routing, and optimal asset delivery.',
        relatedProject: {
          id: 'leadflow',
          title: 'LeadFlow',
          role: 'Sales CRM & Pipeline Management',
        },
        capabilities: [
          'App router & nested server/client layouts',
          'Server-side rendering (SSR) & route handlers',
          'Automated bundle splitting & asset caching',
        ],
      },
      {
        name: 'TypeScript',
        status: 'CORE',
        context: 'Static typing foundation applied across all frontend codebases to prevent runtime nullability and structural failures.',
        relatedProject: {
          id: 'medconsults',
          title: 'MedConsults',
          role: 'Full-Stack Type Safety',
        },
        capabilities: [
          'Strict domain interfaces & type narrowing',
          'Generic state abstractions & API contracts',
          'Zero-tolerance tsconfig compliance',
        ],
      },
      {
        name: 'JavaScript (ES6+)',
        status: 'CORE',
        context: 'Fundamental language engine leveraging modern asynchronous patterns, event loops, and DOM manipulation.',
        capabilities: [
          'Async/await, Promises & microtask queue semantics',
          'Closures, modules & scope encapsulation',
          'High-performance DOM & canvas event binding',
        ],
      },
      {
        name: 'HTML5',
        status: 'CORE',
        context: 'Semantic structural markup standard ensuring accessibility, clean document hierarchy, and SEO clarity.',
        capabilities: [
          'ARIA landmark roles & screen-reader semantics',
          'Native forms, validation & media handling',
          'Clean document structure without wrapper bloat',
        ],
      },
      {
        name: 'CSS3',
        status: 'CORE',
        context: 'Styling foundation utilizing modern CSS variables, CSS Grid, Flexbox, and hardware-accelerated transitions.',
        capabilities: [
          'Fluid responsive layouts & container queries',
          'CSS transform/opacity composited transitions',
          'Custom properties & modular design token cascades',
        ],
      },
      {
        name: 'Tailwind CSS',
        status: 'CORE',
        context: 'Utility-first styling architecture for disciplined design token scaling, typography rhythm, and rapid iteration.',
        relatedProject: {
          id: 'medconsults',
          title: 'MedConsults',
          role: 'Design System & Responsive Layout',
        },
        capabilities: [
          'Strict design token mapping (cream, burgundy, bronze)',
          'Responsive breakpoint utility layering',
          'Zero runtime CSS payload overhead',
        ],
      },
    ],
    activeTechnologies: ['React', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'HTML5', 'CSS3'],
    exploringTechnologies: ['WebGL Shaders & GLSL', 'Three.js / R3F Performance'],
  },
  {
    id: 'backend',
    label: 'BACKEND',
    shortLabel: 'Backend',
    number: '02',
    angleDeg: 0, // Mid-Right (3 o'clock)
    tagline: 'Resilient Server Runtimes & REST APIs',
    description: 'Resilient server runtimes, structured routing, and dependable REST contracts engineered for high reliability.',
    technologies: [
      {
        name: 'Node.js',
        status: 'CORE',
        context: 'High-throughput asynchronous JavaScript runtime powering REST services, auth flows, and data transformations.',
        relatedProject: {
          id: 'medconsults',
          title: 'MedConsults',
          role: 'Core Server Engine',
        },
        capabilities: [
          'Non-blocking I/O & asynchronous event-driven pipelines',
          'Stream-based file processing & memory governance',
          'Robust environment & secret management',
        ],
      },
      {
        name: 'Express.js',
        status: 'CORE',
        context: 'Lightweight web framework utilized for orchestrating modular routing, custom middleware, and error containment.',
        relatedProject: {
          id: 'leadflow',
          title: 'LeadFlow',
          role: 'API Routing & Webhook Gateway',
        },
        capabilities: [
          'Modular router separation & middleware cascading',
          'Centralized error-handling & request sanitization',
          'CORS, helmet security headers & rate limiting',
        ],
      },
      {
        name: 'REST APIs',
        status: 'CORE',
        context: 'Predictable, stateless API architecture designed with normalized HTTP verbs, uniform status codes, and clear contracts.',
        relatedProject: {
          id: 'medconsults',
          title: 'MedConsults',
          role: 'Doctor-Patient Data Exchange',
        },
        capabilities: [
          'Stateless CRUD resource modeling & status semantics',
          'Pagination, field projection & payload filtering',
          'Postman-tested endpoints with contract validation',
        ],
      },
    ],
    activeTechnologies: ['Node.js', 'Express.js', 'REST APIs'],
    exploringTechnologies: ['FastAPI Microservices', 'Streaming Architectures'],
  },
  {
    id: 'database',
    label: 'DATABASE',
    shortLabel: 'Database',
    number: '03',
    angleDeg: 60, // Bottom-Right (~4 o'clock)
    tagline: 'Structured Persistence & Schemas',
    description: 'Document and relational persistence, schema validation, and index optimization for mission-critical applications.',
    technologies: [
      {
        name: 'MongoDB',
        status: 'CORE',
        context: 'Distributed document database utilized for flexible, hierarchical records like clinical charts and sales leads.',
        relatedProject: {
          id: 'medconsults',
          title: 'MedConsults',
          role: 'Clinical Records & Appointment Datastore',
        },
        capabilities: [
          'Document modeling with embedded vs referenced strategies',
          'Aggregation pipelines for multi-stage analytics',
          'Compound indexing for low-latency queries',
        ],
      },
      {
        name: 'Mongoose',
        status: 'CORE',
        context: 'Object Data Modeling (ODM) layer providing strict schema enforcement, validation, and lifecycle hooks.',
        relatedProject: {
          id: 'leadflow',
          title: 'LeadFlow',
          role: 'Lead Validation & Model Lifecycle',
        },
        capabilities: [
          'Strict type casting & custom business validators',
          'Pre/post middleware hooks for audit timestamps',
          'Virtual fields & population of referenced models',
        ],
      },
      {
        name: 'SQLite',
        status: 'BUILDING',
        context: 'Zero-configuration, lightweight relational database engine suitable for local testing, embedded tools, and lightweight apps.',
        capabilities: [
          'ACID-compliant relational transactions',
          'Single-file disk storage for portable environments',
          'Fast local relational querying & schema migrations',
        ],
      },
    ],
    activeTechnologies: ['MongoDB', 'Mongoose', 'SQLite'],
    exploringTechnologies: ['Schema Migration Workflows', 'Index Optimization'],
  },
  {
    id: 'programming',
    label: 'PROGRAMMING',
    shortLabel: 'Programming',
    number: '04',
    angleDeg: 120, // Bottom-Left (~8 o'clock)
    tagline: 'Core Multi-Paradigm Languages',
    description: 'Core multi-paradigm languages supporting algorithmic problem-solving, systems engineering, and data processing.',
    technologies: [
      {
        name: 'Python',
        status: 'CORE',
        context: 'Versatile language applied to AI prompt orchestration, data analysis, automation scripts, and server microservices.',
        relatedProject: {
          id: 'navgenie-ai',
          title: 'NavGenie AI',
          role: 'Prompt Pipelines & API Microservices',
        },
        capabilities: [
          'Clean object-oriented & functional paradigms',
          'Rich standard library for file, network & math operations',
          'Integration with LLM SDKs, data formats & APIs',
        ],
      },
      {
        name: 'JavaScript',
        status: 'CORE',
        context: 'Ubiquitous language governing interactive client environments, asynchronous runtime tasks, and full-stack modules.',
        relatedProject: {
          id: 'medconsults',
          title: 'MedConsults',
          role: 'Full-Stack Execution',
        },
        capabilities: [
          'Modern ECMAScript standards (ES2022+)',
          'First-class functions, closures & prototype chains',
          'Event-driven concurrency via microtask queue',
        ],
      },
      {
        name: 'TypeScript',
        status: 'CORE',
        context: 'Type-safe language superset providing compile-time type verification, refactoring safety, and self-documenting codebases.',
        relatedProject: {
          id: 'leadflow',
          title: 'LeadFlow',
          role: 'End-to-End Type Safety',
        },
        capabilities: [
          'Discriminated unions, generics & mapped types',
          'Strict null checks & compiler verification',
          'Rich IDE tooling & maintainable architecture',
        ],
      },
    ],
    activeTechnologies: ['Python', 'JavaScript', 'TypeScript'],
    exploringTechnologies: ['Rust Foundations', 'WebAssembly (Wasm)'],
  },
  {
    id: 'ai-ml',
    label: 'AI & ML',
    shortLabel: 'AI & ML',
    number: '05',
    angleDeg: 180, // Mid-Left (9 o'clock)
    tagline: 'Applied AI & Cognitive Systems',
    description: 'Applied generative AI integrations, LLM workflows, and intelligent system architectures.',
    technologies: [
      {
        name: 'AI Integration',
        status: 'BUILDING',
        context: 'Incorporating cognitive capabilities, contextual embeddings, and natural language interfaces into web applications.',
        relatedProject: {
          id: 'navgenie-ai',
          title: 'NavGenie AI',
          role: 'Contextual Travel Itinerary Generation',
        },
        capabilities: [
          'Context-aware application workflows & responses',
          'Streaming interface feedback for progressive loading',
          'Structured JSON output schema enforcement',
        ],
      },
      {
        name: 'LLM APIs',
        status: 'BUILDING',
        context: 'Interfacing with frontier model providers (Google Gemini, OpenAI) using robust authentication, rate handling, and fallbacks.',
        relatedProject: {
          id: 'navgenie-ai',
          title: 'NavGenie AI',
          role: 'Gemini API Exploration',
        },
        capabilities: [
          'Multi-modal input handling (text, system prompts)',
          'Temperature, top_p, and token budget tuning',
          'Error recovery, retry exponential backoff & fallbacks',
        ],
      },
      {
        name: 'Prompt Engineering',
        status: 'CORE',
        context: 'Designing structured system instructions, few-shot contexts, and deterministic prompting constraints for repeatable outcomes.',
        relatedProject: {
          id: 'navgenie-ai',
          title: 'NavGenie AI',
          role: 'Itinerary Constraint Orchestration',
        },
        capabilities: [
          'Few-shot role prompting & contextual conditioning',
          'Chain-of-thought and step-by-step reasoning scaffolds',
          'Anti-hallucination validation and output guardrails',
        ],
      },
      {
        name: 'AI-Assisted Development',
        status: 'CORE',
        context: 'Employing modern AI pair-programming tools and autonomous agent workflows to accelerate codebase authoring and verification.',
        capabilities: [
          'Agentic task decomposition and automated code review',
          'Unit & regression test generation from specifications',
          'Rapid refactoring and architectural scaffolding',
        ],
      },
      {
        name: 'Machine Learning Fundamentals',
        status: 'EXPLORING',
        context: 'Foundational study of supervised/unsupervised algorithms, evaluation metrics, feature vectorization, and data distributions.',
        capabilities: [
          'Classification, regression & clustering concepts',
          'Model performance evaluation (precision, recall, loss)',
          'Data preprocessing, normalization & feature scaling',
        ],
      },
    ],
    activeTechnologies: ['AI Integration', 'LLM APIs', 'Prompt Engineering', 'AI-Assisted Development'],
    exploringTechnologies: ['Machine Learning Fundamentals', 'Vector Search & Embeddings'],
  },
  {
    id: 'tools-infrastructure',
    label: 'TOOLS & INFRA',
    shortLabel: 'Tools',
    number: '06',
    angleDeg: 240, // Top-Left (~10 o'clock, equivalent to -120 deg)
    tagline: 'Tooling, Versioning & Deployment',
    description: 'Development tooling, version control, build systems, containerization, and deployment infrastructure.',
    technologies: [
      {
        name: 'Git',
        status: 'CORE',
        context: 'Distributed version control system utilized for atomic branching, safe commit histories, rebasing, and merge resolution.',
        capabilities: [
          'Atomic commit hygiene & descriptive semantic conventions',
          'Branching workflows (feature, release, hotfix)',
          'Interactive rebase, cherry-pick & conflict resolution',
        ],
      },
      {
        name: 'GitHub',
        status: 'CORE',
        context: 'Cloud collaboration platform managing code repositories, pull request reviews, issue tracking, and automated workflows.',
        capabilities: [
          'Pull request peer reviews & markdown documentation',
          'Issue management & milestone tracking',
          'Branch protection rules & commit status checks',
        ],
      },
      {
        name: 'Vite',
        status: 'CORE',
        context: 'Lightning-fast modern frontend build tool and development server leveraging native ES modules and Rollup bundling.',
        capabilities: [
          'Instant Hot Module Replacement (HMR)',
          'Optimized production tree-shaking & code splitting',
          'Plugin ecosystem configuration & asset pipeline',
        ],
      },
      {
        name: 'Postman',
        status: 'BUILDING',
        context: 'API collaboration platform used for developing, mocking, testing, and documenting HTTP endpoints across development cycles.',
        relatedProject: {
          id: 'medconsults',
          title: 'MedConsults',
          role: 'API Contract & Endpoint Testing',
        },
        capabilities: [
          'Pre-request scripting & environment variables',
          'Automated assertion suites for status & JSON schemas',
          'Collection documentation & mock server workflows',
        ],
      },
      {
        name: 'Docker',
        status: 'BUILDING',
        context: 'Containerization platform ensuring deterministic environments, reproducible dependencies, and isolated runtimes.',
        capabilities: [
          'Multi-stage Dockerfile creation for lightweight images',
          'Container orchestration with docker-compose',
          'Volume mounting & container networking configuration',
        ],
      },
      {
        name: 'Deployment Platforms',
        status: 'BUILDING',
        context: 'Hosting and continuous delivery platforms (Vercel, Netlify, Render) for publishing production-ready client and API builds.',
        capabilities: [
          'Zero-downtime deployment workflows & preview URLs',
          'Environment variable injection & custom domain routing',
          'Build logs analysis & rollback execution',
        ],
      },
      {
        name: 'Development Tools',
        status: 'CORE',
        context: 'Modern developer toolchain including VS Code, ESLint, Prettier, Oxlint, and browser devtools for rapid profiling and debugging.',
        capabilities: [
          'Static analysis linting & automated code formatting',
          'Browser performance profiling & memory heap tracking',
          'Network payload inspection & DOM accessibility auditing',
        ],
      },
    ],
    activeTechnologies: ['Git', 'GitHub', 'Vite', 'Postman', 'Docker', 'Deployment Platforms', 'Development Tools'],
    exploringTechnologies: ['Automated CI/CD Pipelines', 'Container Orchestration'],
  },
]

export const RADAR_RADIUS = {
  desktop: 215, // px from center (leaves comfortable 48px breathing room in 520px container)
  tablet: 168,  // px from center
} as const

/**
 * Stage 7.3.4 Full-Screen Interactive Technology Constellation Layout
 * Recomposes the section to span 85-95% of the viewport width with spacious, balanced spatial nodes.
 */
export interface ConstellationCategoryNodeConfig {
  id: string
  posXPercent: number // 0-100% from left of constellation canvas
  posYPercent: number // 0-100% from top of constellation canvas
  pipDirection: 'left' | 'right'
}

export const CONSTELLATION_LAYOUT: Record<string, ConstellationCategoryNodeConfig> = {
  frontend: { id: 'frontend', posXPercent: 17, posYPercent: 16, pipDirection: 'right' },
  backend: { id: 'backend', posXPercent: 83, posYPercent: 16, pipDirection: 'left' },
  database: { id: 'database', posXPercent: 86, posYPercent: 50, pipDirection: 'left' },
  programming: { id: 'programming', posXPercent: 81, posYPercent: 84, pipDirection: 'left' },
  'ai-ml': { id: 'ai-ml', posXPercent: 19, posYPercent: 84, pipDirection: 'right' },
  'tools-infrastructure': { id: 'tools-infrastructure', posXPercent: 14, posYPercent: 50, pipDirection: 'right' },
}

export interface ConstellationBranchConfig {
  techName: string
  dx: number // px offset from category node center on desktop
  dy: number
  curveDx: number // bezier control point offset
  curveDy: number
}

export const CONSTELLATION_BRANCHES: Record<string, ConstellationBranchConfig[]> = {
  frontend: [
    { techName: 'React', dx: 140, dy: 10, curveDx: 70, curveDy: -15 },
    { techName: 'Next.js', dx: 175, dy: 75, curveDx: 95, curveDy: 25 },
    { techName: 'TypeScript', dx: 165, dy: 140, curveDx: 90, curveDy: 85 },
    { techName: 'Tailwind CSS', dx: 120, dy: 200, curveDx: 65, curveDy: 135 },
    { techName: 'JavaScript (ES6+)', dx: 30, dy: 230, curveDx: 15, curveDy: 155 },
  ],
  backend: [
    { techName: 'Node.js', dx: -140, dy: 15, curveDx: -70, curveDy: -15 },
    { techName: 'Express.js', dx: -175, dy: 80, curveDx: -95, curveDy: 30 },
    { techName: 'REST APIs', dx: -140, dy: 145, curveDx: -75, curveDy: 95 },
  ],
  database: [
    { techName: 'MongoDB', dx: -145, dy: -70, curveDx: -80, curveDy: -40 },
    { techName: 'Mongoose', dx: -180, dy: 0, curveDx: -100, curveDy: 0 },
    { techName: 'SQLite', dx: -145, dy: 75, curveDx: -80, curveDy: 45 },
  ],
  programming: [
    { techName: 'Python', dx: -140, dy: -20, curveDx: -75, curveDy: 0 },
    { techName: 'JavaScript', dx: -175, dy: -80, curveDx: -95, curveDy: -35 },
    { techName: 'TypeScript', dx: -135, dy: -140, curveDx: -75, curveDy: -85 },
  ],
  'ai-ml': [
    { techName: 'Prompt Engineering', dx: 140, dy: -15, curveDx: 75, curveDy: 0 },
    { techName: 'AI Integration', dx: 175, dy: -75, curveDx: 95, curveDy: -30 },
    { techName: 'LLM APIs', dx: 170, dy: -140, curveDx: 95, curveDy: -85 },
    { techName: 'AI-Assisted Development', dx: 120, dy: -200, curveDx: 65, curveDy: -135 },
    { techName: 'Machine Learning Fundamentals', dx: 30, dy: -230, curveDx: 15, curveDy: -155 },
  ],
  'tools-infrastructure': [
    { techName: 'Git', dx: 145, dy: -70, curveDx: 80, curveDy: -40 },
    { techName: 'GitHub', dx: 180, dy: 0, curveDx: 100, curveDy: 0 },
    { techName: 'Vite', dx: 170, dy: 60, curveDx: 95, curveDy: 30 },
    { techName: 'Postman', dx: 130, dy: 120, curveDx: 75, curveDy: 70 },
    { techName: 'Docker', dx: 40, dy: 155, curveDx: 20, curveDy: 105 },
  ],
}

/**
 * Stage 7.2.7 Experiment Flag: Enclosed Dark Background Environment
 * When true: renders the self-contained, fully opaque deep burgundy/espresso environment.
 * When false: renders the original Stage 7.2.6 transparent layout.
 */
export const ENCLOSED_BACKGROUND_EXPERIMENT = true
