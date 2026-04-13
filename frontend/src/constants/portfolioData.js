export const POKEDEX_PROFILE = {
  label: 'Trainer Card',
  title: 'Mark Ivanbern Loque',
  description:
    'Frontend developer building playful, fast interfaces with React, Tailwind, and modern web APIs.',
}

export const POKEDEX_SKILLS = ['React', 'Tailwind', 'TypeScript']

export const SKILL_CAROUSEL_ITEMS = [
  {
    title: 'Frontend Engineering',
    level: 'Advanced',
    stack: ['React', 'JavaScript', 'TypeScript', 'Tailwind'],
    summary: 'Building responsive, component-driven interfaces with clean architecture and strong UX focus.',
  },
  {
    title: 'Backend Development',
    level: 'Intermediate',
    stack: ['Node.js', 'FastAPI', 'REST APIs', 'SQL'],
    summary: 'Designing scalable APIs, handling business rules, and integrating secure data workflows.',
  },
  {
    title: 'DevOps and Deployment',
    level: 'Intermediate',
    stack: ['CI/CD', 'Docker', 'Cloud Deployments', 'Monitoring'],
    summary: 'Shipping features faster with automated pipelines and deployment processes that stay reliable.',
  },
  {
    title: 'Testing and Quality',
    level: 'Intermediate',
    stack: ['Unit Tests', 'Integration Tests', 'Linting', 'Code Reviews'],
    summary: 'Keeping products stable through test coverage, quality gates, and disciplined engineering habits.',
  },
]

export const POKEDEX_ACTIONS = [
  { href: '#', text: 'Open Projects' },
  { href: '#', text: 'View Skills' },
]

export const EXPERIENCE_ENTRIES = [
  {
    role: 'Full-Stack Developer',
    company: 'Herkings Corporation.',
    period: '2025 - Present',
    location: 'Remote',
    level: 'Level 1',
    summary: 'Development of enterprise web application & B2B solutions using React, FastAPI, and cloud technologies.',
    achievements: [
      'Built scalable microservices architecture',
      'Improved deployment cycle time through CI/CD pipelines',
      'Implemented robust authentication and authorization systems',
    ],
  },
]

export const CERTIFICATION_ENTRIES = [
  {
    id: 'C01',
    name: 'AWS Essential: A Complete Beginer’s Guide',
    issuer: 'Udemy',
    issued: 'Dec 2025',
    skills: ['Cloud Fundamentals', 'AWS Core Services', 'Security Basics'],
    verifyUrl: 'https://www.udemy.com/certificate/UC-142b0a9b-ee2b-40a4-beff-2349f9e14f13/',
  },
  {
    id: 'C02',
    name: 'introduction to Cybersecurity',
    issuer: 'Cisco',
    issued: '2024',
    skills: ['Cybersecurity Fundamentals', 'Network Security', 'Incident Response'],
    verifyUrl: 'https://www.credly.com/badges/6bd3bc8f-c9fd-4e7a-8518-79a6b23c98da/public_url',
  },
  {
    id: 'C03',
    name: 'Networking Basics',
    issuer: 'Cisco',
    issued: '2024',
    skills: ['Routing', 'Switching', 'Network Security'],
    verifyUrl: 'https://www.credly.com/badges/68cee455-70c3-41d5-8896-44203754a87a/public_url',
  },
]

export const PROJECT_ENTRIES = [
  {
    id: '001',
    title: 'Self Tracker',
    category: 'FULL-STACK',
    description: 'A Self Tracker is a workout system inspired by Solo Leveling that tracks your progress and motivates you to level up through consistent training.',
    stack: ['React', 'Tailwind'],
    liveUrl: 'https://example.com/ecommerce-platform',
    codeUrl: 'https://github.com/Ayburnt/SelfTracker',
    accent: 'coral',
  },
  {
    id: '002',
    title: 'Task Management App',
    category: 'SAAS',
    description: 'Collaborative task manager with real-time updates and team workspace features.',
    stack: ['Next.js', 'Firebase', 'Tailwind'],
    liveUrl: 'https://example.com/task-management-app',
    codeUrl: 'https://github.com/Ayburnt/task-management-app',
    accent: 'aqua',
  },
  {
    id: '003',
    title: 'AI Content Generator',
    category: 'AI/ML',
    description: 'AI-powered content creation tool leveraging OpenAI API for marketing copy generation.',
    stack: ['Python', 'FastAPI', 'OpenAI'],
    liveUrl: 'https://example.com/ai-content-generator',
    codeUrl: 'https://github.com/Ayburnt/ai-content-generator',
    accent: 'mint',
  },
  {
    id: '004',
    title: 'Analytics Dashboard',
    category: 'DATA VIZ',
    description: 'Interactive analytics dashboard with KPI tracking, export tools, and role-based reporting.',
    stack: ['React', 'D3.js', 'Express'],
    liveUrl: 'https://example.com/analytics-dashboard',
    codeUrl: 'https://github.com/Ayburnt/analytics-dashboard',
    accent: 'salmon',
  },
  {
    id: '005',
    title: 'Social Media App',
    category: 'MOBILE',
    description: 'Content-first social feed with post scheduling, live notifications, and profile customization.',
    stack: ['React Native', 'Supabase', 'Socket.IO'],
    liveUrl: 'https://example.com/social-media-app',
    codeUrl: 'https://github.com/Ayburnt/social-media-app',
    accent: 'violet',
  },
  {
    id: '006',
    title: 'Portfolio Builder',
    category: 'WEB APP',
    description: 'Drag-and-drop portfolio builder with theme controls and one-click static deployment.',
    stack: ['Vite', 'TypeScript', 'Netlify'],
    liveUrl: 'https://example.com/portfolio-builder',
    codeUrl: 'https://github.com/Ayburnt/portfolio-builder',
    accent: 'rose',
  },
]

export const CONTACT_AVAILABILITY = 'Available for remote opportunities worldwide'

export const CONTACT_CHANNELS = [
  {
    id: 'email',
    label: 'EMAIL',
    value: 'mark.loque@example.com',
    href: 'mailto:mark.loque@example.com',
    tone: 'red',
  },
  {
    id: 'github',
    label: 'GITHUB',
    value: '@markloque',
    href: 'https://github.com/markloque',
    tone: 'charcoal',
  },
  {
    id: 'linkedin',
    label: 'LINKEDIN',
    value: 'Mark Ivanbern Loque',
    href: 'https://www.linkedin.com',
    tone: 'blue',
  },
  {
    id: 'twitter',
    label: 'TWITTER',
    value: '@markloque',
    href: 'https://x.com/markloque',
    tone: 'sky',
  },
]

export const CONTACT_CTA = {
  title: 'Ready to Start a Project?',
  summary: "I'm always interested in hearing about new opportunities and collaborations.",
  actionText: 'GET IN TOUCH',
  actionHref: 'mailto:mark.loque@example.com',
}

export const FOOTER_COPY = '(c) 2026 Mark Ivanbern Loque. All rights reserved.'
