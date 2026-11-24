import type { ServiceItemData } from '../types'

export const servicesConfig: ServiceItemData[] = [
  {
    number: "01",
    title: "Full-Stack Web Architecture",
    tagline: "End-to-end web applications engineered for scalability and longevity",
    description: "Designing and developing robust web applications from relational/document database schemas through performant API layers to responsive client applications.",
    deliverables: [
      "Clean architecture & domain-driven service modularity",
      "RESTful API design, validation & error handling",
      "State management & optimized client data fetching"
    ]
  },
  {
    number: "02",
    title: "Interactive & Spatial Web Interfaces",
    tagline: "Bridging the gap between engineering rigor and creative expression",
    description: "Crafting tactile, memorable user interfaces using modern web graphics, smooth transitions, and subtle spatial depth that amplify narrative engagement without sacrificing accessibility.",
    deliverables: [
      "WebGL & Three.js canvas integration",
      "Scroll-driven storytelling & choreographed transitions",
      "Responsive design systems & accessible typography"
    ]
  },
  {
    number: "03",
    title: "Backend Systems & Database Design",
    tagline: "Resilient data modeling and dependable server runtimes",
    description: "Implementing performant server architectures using Node.js, Express, and Python, paired with structured data models in MongoDB or SQLite.",
    deliverables: [
      "Data modeling, indexing & query optimization",
      "Authentication, authorization & security hygiene",
      "Third-party integrations & webhook handlers"
    ]
  },
  {
    number: "04",
    title: "AI-Augmented Product Development",
    tagline: "Integrating intelligent reasoning into practical digital workflows",
    description: "Architecting applications that harness modern LLM APIs and intelligent processing to automate complex tasks, parse unstructured data, and enhance user productivity.",
    deliverables: [
      "Model API integration & prompt orchestration",
      "Streaming data processing & asynchronous job queues",
      "Intuitive human-in-the-loop interfaces"
    ]
  }
]
