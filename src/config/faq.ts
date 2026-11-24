import type { FAQItem } from '../types'

export const faqConfig: FAQItem[] = [
  {
    question: "What types of projects do you primarily take on?",
    answer: "I specialize in end-to-end full-stack web applications, interactive web experiences, and AI-assisted workflows. Whether designing a clinic operations platform from scratch or building an editorial web experience, I focus on clean architecture, maintainability, and refined user experience."
  },
  {
    question: "How do you approach the balance between 3D aesthetics and site performance?",
    answer: "Aesthetics must never compromise accessibility or loading speed. 3D elements are treated as narrative accents rather than blockers: canvases run non-blocking rendering loops, geometry is procedurally optimized or compressed, and accessible HTML fallbacks guarantee full content accessibility even on low-power devices."
  },
  {
    question: "Can you collaborate with existing teams or do you work independently?",
    answer: "Both. I frequently operate as an autonomous end-to-end builder handling database through frontend, as well as an embedded developer collaborating via Git, PR reviews, and shared architectural guidelines."
  },
  {
    question: "What is your typical project development workflow?",
    answer: "I follow a structured methodology: first principles requirement definition, database schema modeling, modular API contract design, progressive UI implementation, and thorough multi-device testing."
  }
]
