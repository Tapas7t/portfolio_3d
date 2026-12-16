export type ProjectStatus = 'In Development' | 'Active Exploration' | 'MVP Complete' | 'Production' | 'Archived'

export interface ProjectItem {
  id: string
  title: string
  subtitle: string
  summary: string
  problemStatement: string
  status: ProjectStatus
  category: 'Full-Stack' | 'AI Product' | 'Interactive Web' | 'Backend System'
  technologies: string[]
  architectureHighlights: string[]
  liveUrl?: string | null
  githubUrl?: string | null
  detailsUrl?: string | null
  coverSlot: string
  coverImage?: string
  year: string
}

export interface PhilosophyStep {
  number: string
  title: string
  summary: string
  principles: string[]
}

export interface TechFactGroup {
  category: string
  technologies: string[]
  isExploring?: boolean
}

export interface CapabilityItem {
  id: string
  title: string
  tagline: string
  description: string
  position: 'top-left' | 'top-right' | 'mid-left' | 'mid-right' | 'bot-left' | 'bot-right'
}

export interface FAQItem {
  question: string
  answer: string
  category?: string
}

export interface NavLink {
  label: string
  href: string
  number: string
}

export interface SocialLink {
  label: string
  platform: 'github' | 'linkedin' | 'email' | 'resume' | string
  url: string | null
  handle?: string
}

export interface SiteConfig {
  developer: {
    name: string
    wordmark: string
    role: string
    location: string
    availabilityStatus: string
    heroHeadline: string
    heroSupporting: string
    narrativeHeadline: string
    narrativeStatement: string
    aboutStatement: string
    aboutBio: string[]
    approachHeadline: string
  }
  contact: {
    email: string | null
    resumeUrl: string | null
    locationNotice: string
  }
}
