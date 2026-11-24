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
  liveUrl?: string
  githubUrl?: string
  coverSlot: string
  year: string
}

export interface SkillCategory {
  title: string
  description: string
  skills: {
    name: string
    focus: string
    isCore?: boolean
  }[]
}

export interface ServiceItemData {
  number: string
  title: string
  tagline: string
  description: string
  deliverables: string[]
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
  platform: string
  url: string
  handle: string
}

export interface SiteConfig {
  developer: {
    name: string
    role: string
    location: string
    availabilityStatus: string
    headline: string
    editorialStatement: string
    narrativeBio: string[]
    primaryInterests: string[]
  }
  contact: {
    email: string
    locationNotice: string
  }
}
