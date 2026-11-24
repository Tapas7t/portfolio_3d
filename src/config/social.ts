import type { SocialLink } from '../types'

export const socialConfig: SocialLink[] = [
  {
    label: "Email",
    platform: "email",
    url: null, // Configure your email e.g. "mailto:youremail@domain.com"
    handle: "Configure Email in config/social.ts"
  },
  {
    label: "GitHub",
    platform: "github",
    url: null, // Configure your GitHub URL e.g. "https://github.com/yourusername"
    handle: "github.com (configurable)"
  },
  {
    label: "LinkedIn",
    platform: "linkedin",
    url: null, // Configure your LinkedIn URL e.g. "https://linkedin.com/in/yourusername"
    handle: "linkedin.com (configurable)"
  },
  {
    label: "Resume",
    platform: "resume",
    url: null, // Link to your PDF resume when ready
    handle: "Available upon request"
  }
]
