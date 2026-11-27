export interface CertificateItem {
  id: string
  title: string
  issuer: string
  instructor: string
  date: string
  length: string
  url: string
  skills: string[]
}

export const certificatesConfig: CertificateItem[] = [
  {
    id: 'python-ml-beginner-to-pro',
    title: 'Python Machine Learning: From Beginner to Pro',
    issuer: 'Udemy',
    instructor: 'Learnify IT',
    date: 'Nov 2025',
    length: '5.5 hours',
    url: 'https://ude.my/UC-e5b552c3-63e8-404d-b4b5-e57251104a96',
    skills: ['Python', 'Machine Learning', 'Scikit-Learn', 'Data Modeling', 'Model Evaluation']
  },
  {
    id: 'ai-engineer-explorer',
    title: 'AI Engineer Explorer Certificate Course',
    issuer: 'Udemy',
    instructor: 'School of AI',
    date: 'Jul 2026',
    length: '12.5 hours',
    url: 'https://ude.my/UC-7d9776e6-ce04-4c10-914e-7918bbf8413a',
    skills: ['AI Engineering', 'LLM Architectures', 'Prompt Engineering', 'AI System Integration']
  }
]
