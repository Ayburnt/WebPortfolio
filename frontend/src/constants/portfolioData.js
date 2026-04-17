import selfTrackerImg from '../assets/SelfTracker.png'
import petsosAdminImg from '../assets/Petsos-Admin.png'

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

// Replace '#' with a shareable Google Drive or direct link to your CV PDF
export const RESUME_URL = '#'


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
    name: 'AWS Essential: A Complete Beginner’s Guide',
    issuer: 'Udemy',
    issued: 'Dec 2025',
    skills: ['Cloud Fundamentals', 'AWS Core Services', 'Security Basics'],
    verifyUrl: 'https://www.udemy.com/certificate/UC-142b0a9b-ee2b-40a4-beff-2349f9e14f13/',
    badge: {
      color: 'linear-gradient(135deg, #00d2ff 0%, #3a7bd5 100%)',
      glow: 'rgba(58, 123, 213, 0.6)',
      badgeName: 'Cloud Badge',
      iconSvg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z" /></svg>'
    }
  },
  {
    id: 'C02',
    name: 'introduction to Cybersecurity',
    issuer: 'Cisco',
    issued: '2024',
    skills: ['Cybersecurity Fundamentals', 'Network Security', 'Incident Response'],
    verifyUrl: 'https://www.credly.com/badges/6bd3bc8f-c9fd-4e7a-8518-79a6b23c98da/public_url',
    badge: {
      color: 'linear-gradient(135deg, #bc4e9c 0%, #f80759 100%)',
      glow: 'rgba(248, 7, 89, 0.6)',
      badgeName: 'Cyber Badge',
      iconSvg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z" /></svg>'
    }
  },
  {
    id: 'C03',
    name: 'Networking Basics',
    issuer: 'Cisco',
    issued: '2024',
    skills: ['Routing', 'Switching', 'Network Security'],
    verifyUrl: 'https://www.credly.com/badges/68cee455-70c3-41d5-8896-44203754a87a/public_url',
    badge: {
      color: 'linear-gradient(135deg, #f12711 0%, #f5af19 100%)',
      glow: 'rgba(245, 175, 25, 0.6)',
      badgeName: 'Network Badge',
      iconSvg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" /></svg>'
    }
  },
]

export const EMPTY_BADGE_SLOTS = 5

export const PROJECT_ENTRIES = [
  {
    id: '001',
    title: 'Self Tracker',
    category: 'Web Application',
    description: 'A Self Tracker is a workout system inspired by Solo Leveling that tracks your progress and motivates you to level up through consistent training.',
    stack: ['React', 'Tailwind'],
    liveUrl: 'https://example.com/ecommerce-platform',
    codeUrl: 'https://github.com/Ayburnt/SelfTracker',
    accent: 'coral',
    image: selfTrackerImg,
  },
  {
    id: '002',
    title: 'PetSos Admin Web',
    category: 'Web Application',
    description: 'Petsos Admin is a thesis project that monitors and manages animal data through interactive graphs and analytics. It helps track animal status and condition, supports rescue efforts, and ensures proper care through organized and efficient data management.',
    stack: ['Typescript', 'Supabase', 'Tailwind', 'FastAPI'],
    liveUrl: null,
    codeUrl: 'https://adminpetsos-frontend.vercel.app/',
    accent: 'aqua',
    image: petsosAdminImg,
  },
  {
    id: '003',
    title: 'Petsos Mobile App',
    category: 'Mobile Application',
    description: 'Petsos Mobile is an AI-powered app designed to report and assist stray animals. It uses intelligent analysis to prioritize cases, identifying which animals need urgent help first so rescuers can respond more effectively and save more lives.',
    stack: ['Typescript', 'React Native', 'Expo Go', 'OpenAI', 'Supabase'],
    liveUrl: null,
    codeUrl: null,
    accent: 'mint',
    image: null,
  },
  {
    id: '004',
    title: 'PCCI Las Piñas Website',
    category: 'Web App/CMS',
    description: 'PCCI Las Piñas is a collaborative project that unites local businesses, professionals, and stakeholders to strengthen the city’s economic network. It fosters partnerships, supports enterprise growth, and promotes shared initiatives for sustainable development in Las Piñas.',
    stack: ['React', 'Tailwind', 'Sanity'],
    liveUrl: 'https://www.pccilaspinas.org/',
    codeUrl: null,
    accent: 'coral',
    image: null,
  },
  {
    id: '005',
    title: 'Herkings Website',
    category: 'Web App/CMS',
    description: 'Herkings is a collaborative project that provides solution-oriented products and services for the power, energy, and heavy industries, bringing together expertise from leading engineering companies to deliver reliable equipment, maintenance, and innovative industrial solutions in the Philippines.',
    stack: ['React', 'Tailwind', 'Sanity'],
    liveUrl: 'https://www.herkings.com/',
    codeUrl: null,
    accent: 'aqua',
    image: null,
  },
  {
    id: '006',
    title: 'Event Management System',
    category: 'Web Application',
    description: 'Event Management System is a web application that helps manage events, create schedules, enable bookings, and track attendance.',
    stack: ['React', 'Tailwind', 'Python', 'Django'],
    liveUrl: 'https://event.sari-sari.com/',
    codeUrl: null,
    accent: 'mint',
    image: null,
  }
]

export const CONTACT_AVAILABILITY = 'Available for remote opportunities worldwide'

export const CONTACT_CHANNELS = [
  {
    id: 'email',
    label: 'EMAIL',
    value: 'ivanbern024@gmail.com',
    href: 'mailto:ivanbern024@gmail.com',
    tone: 'red',
  },
  {
    id: 'github',
    label: 'GITHUB',
    value: '@ayburnt',
    href: 'https://github.com/Ayburnt',
    tone: 'charcoal',
  },
  {
    id: 'linkedin',
    label: 'LINKEDIN',
    value: 'Mark Ivanbern Loque',
    href: 'https://www.linkedin.com/in/markivanloque/',
    tone: 'blue',
  },
]

export const CONTACT_CTA = {
  title: 'Ready to Start a Project?',
  summary: "I'm always interested in hearing about new opportunities and collaborations.",
  actionText: 'GET IN TOUCH',
  actionHref: 'mailto:ivanber024@gmail.com',
}

export const FOOTER_COPY = '(c) 2026 Mark Ivanbern Loque. All rights reserved.'
