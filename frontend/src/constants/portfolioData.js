import selfTrackerImg from '../assets/projects/SelfTracker.webp'
import petsosAdminImg from '../assets/projects/Petsos-Admin.webp'
import petsosMobileImg from '../assets/projects/Petsos-Mobile.webp'
import herkingsImg from '../assets/projects/Herkings.webp'
import pcciLasPiñasImg from '../assets/projects/PCCI.webp'
import eventmanagementImg from '../assets/projects/Event.webp'


// Import Badge Assets
import cloudBadgeImg from '../assets/badges/cloud-badge.png'
import cyberBadgeImg from '../assets/badges/cyber-badge.png'
import networkBadgeImg from '../assets/badges/network-badge.png'
import chatGptBadgeImg from '../assets/badges/ChatGPT-badge.png'
import DigitalBadgeImg from '../assets/badges/Digital-safety.png'

// resume
import resumePdf from '../assets/cv/MarkIvanbern_CV.pdf'

export const POKEDEX_PROFILE = {
  label: 'Trainer Card',
  title: 'Mark Ivanbern Loque',
  description:
    'Full-Stack Developer specializing in React, FastAPI, and modern web technologies. Available for remote opportunities worldwide.',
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
    title: 'Database & Data Modeling',
    level: 'Intermediate',
    stack: ['PostgreSQL', 'Supabase', 'Schema Design', 'Indexing', 'Query Optimization'],
    summary: 'Designing efficient data structures, optimizing queries, and ensuring data integrity at scale.',
  },
  {
    title: 'DevOps and Deployment',
    level: 'Intermediate',
    stack: ['CI/CD', 'Docker', 'Cloud Deployments', 'Monitoring', 'AWS'],
    summary: 'Shipping features faster with automated pipelines and deployment processes that stay reliable.',
  },
  {
    title: 'AI Integration',
    level: 'Beginner',
    stack: ['OpenAI APIs', 'Prompt Engineering', 'Automation'],
    summary: 'Integrating AI capabilities into applications to enhance user experience and productivity.',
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
export const RESUME_URL = resumePdf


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
    name: 'Digital Safety and Security',
    issuer: 'Cisco',
    issued: '2026',
    skills: ['Online Safety', 'Data Protection', 'Cyber Hygiene'],
    verifyUrl: 'https://www.credly.com/badges/3c1f0635-5fc0-4d0d-b527-33eb0003b97e',
    badge: {
      color: 'linear-gradient(135deg, #ff7e5f 0%, #feb47b 100%)',
      glow: 'rgba(254, 180, 123, 0.6)',
      badgeName: 'Digital Safety Badge',
      image: DigitalBadgeImg
    }

  },
  
  {
    id: 'C02',
    name: 'ChatGPT Unleashed: Smart Prompting for Smarter Work',
    issuer: 'DICT',
    issued: '2026',
    skills: ['Prompt Engineering', 'AI Productivity', 'Generative AI'],
    verifyUrl: 'https://drive.google.com/file/d/1mFf_6XRtKStp32xkLGXHmJDfmz1rMcSC/view?usp=drive_link',
    badge: {
      color: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
      glow: 'rgba(56, 239, 125, 0.6)',
      badgeName: 'ThatGPT Badge',
      image: chatGptBadgeImg
    }
  },
  {
    id: 'C03',
    name: 'AWS Essential: A Complete Beginner\u2019s Guide',
    issuer: 'Udemy',
    issued: 'Dec 2025',
    skills: ['Cloud Fundamentals', 'AWS Core Services', 'Security Basics'],
    verifyUrl: 'https://www.udemy.com/certificate/UC-142b0a9b-ee2b-40a4-beff-2349f9e14f13/',
    badge: {
      color: 'linear-gradient(135deg, #00d2ff 0%, #3a7bd5 100%)',
      glow: 'rgba(58, 123, 213, 0.6)',
      badgeName: 'Cloud Badge',
      image: cloudBadgeImg
    }
  },
  {
    id: 'C04',
    name: 'Introduction to Cybersecurity',
    issuer: 'Cisco',
    issued: '2024',
    skills: ['Cybersecurity Fundamentals', 'Network Security', 'Incident Response'],
    verifyUrl: 'https://www.credly.com/badges/6bd3bc8f-c9fd-4e7a-8518-79a6b23c98da/public_url',
    badge: {
      color: 'linear-gradient(135deg, #bc4e9c 0%, #f80759 100%)',
      glow: 'rgba(248, 7, 89, 0.6)',
      badgeName: 'Cyber Badge',
      image: cyberBadgeImg
    }
  },
  {
    id: 'C05',
    name: 'Networking Basics',
    issuer: 'Cisco',
    issued: '2024',
    skills: ['Routing', 'Switching', 'Network Security'],
    verifyUrl: 'https://www.credly.com/badges/68cee455-70c3-41d5-8896-44203754a87a/public_url',
    badge: {
      color: 'linear-gradient(135deg, #f12711 0%, #f5af19 100%)',
      glow: 'rgba(245, 175, 25, 0.6)',
      badgeName: 'Network Badge',
      image: networkBadgeImg
    }
  },
]

export const EMPTY_BADGE_SLOTS = 3

export const PROJECT_ENTRIES = [
  {
    id: '001',
    title: 'Self Tracker',
    category: 'Web Application',
    description: 'A Self Tracker is a workout system inspired by Solo Leveling that tracks your progress and motivates you to level up through consistent training.',
    contributions: [
      'Designed and developed a workout tracking system inspired by RPG/Solo Leveling mechanics.',
      'Built responsive user interfaces using React and Tailwind CSS for stat tracking.',
      'Created interactive leveling algorithms based on user workout consistency.'
    ],
    stack: ['React', 'Tailwind'],
    liveUrl: null,
    codeUrl: 'https://github.com/Ayburnt/SelfTracker',
    accent: 'coral',
    image: selfTrackerImg,
  },
  {
    id: '002',
    title: 'PetSos Admin Web',
    category: 'Web Application',
    description: 'Petsos Admin is a thesis project that monitors and manages animal data through interactive graphs and analytics. It helps track animal status and condition, supports rescue efforts, and ensures proper care through organized and efficient data management.',
    contributions: [
      'Built admin dashboards with data visualization using charting libraries in React/Typescript.',
      'Integrated Supabase database for real-time tracking of stray animals and case statuses.',
      'Formulated and documented key database schemas for rescue-related tables and indexes.'
    ],
    stack: ['Typescript', 'Supabase', 'Tailwind', 'FastAPI'],
    liveUrl: 'https://adminpetsos-frontend.vercel.app/',
    codeUrl: null,
    accent: 'aqua',
    image: petsosAdminImg,
  },
  {
    id: '003',
    title: 'Petsos Mobile App',
    category: 'Mobile Application',
    description: 'Petsos Mobile is an AI-powered app designed to report and assist stray animals. It uses intelligent analysis to prioritize cases, identifying which animals need urgent help first so rescuers can respond more effectively and save more lives.',
    contributions: [
      'Developed a cross-platform mobile application using React Native and Expo.',
      'Integrated OpenAI API for intelligent triage and prioritization of reported animal cases.',
      'Configured secure geolocation tracking to map reported stray animal locations in real-time.'
    ],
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
    contributions: [
      'Built a corporate CMS web platform using React and Tailwind CSS.',
      'Configured Sanity.io backend to allow business editors to publish announcements, articles, and directory info.',
      'Implemented dynamic search and filtering for local business member directories.'
    ],
    stack: ['React', 'Tailwind', 'Sanity'],
    liveUrl: 'https://www.pccilaspinas.org/',
    codeUrl: null,
    accent: 'coral',
    image: pcciLasPiñasImg,
  },
  {
    id: '005',
    title: 'Herkings Website',
    category: 'Web App/CMS',
    description: 'Herkings is a collaborative project that provides solution-oriented products and services for the power, energy, and heavy industries, bringing together expertise from leading engineering companies to deliver reliable equipment, maintenance, and innovative industrial solutions in the Philippines.',
    contributions: [
      'Designed a clean, professional company portal using React, Tailwind CSS, and Sanity.io CMS.',
      'Developed structured Sanity schemas for industrial products, services, and corporate updates.',
      'Optimized image assets and lazy loading for faster load times on industrial client connections.'
    ],
    stack: ['React', 'Tailwind', 'Sanity'],
    liveUrl: 'https://www.herkings.com/',
    codeUrl: null,
    accent: 'aqua',
    image: herkingsImg,
  },
  {
    id: '006',
    title: 'Event Management System',
    category: 'Web Application',
    description: 'Event Management System is a web application that helps manage events, create schedules, enable bookings, and track attendance.',
    contributions: [
      'Developed the backend server using Python and Django web framework.',
      'Implemented secure booking flows and attendance tracking features.',
      'Created clean frontend templates with React and styled them with Tailwind CSS.'
    ],
    stack: ['React', 'Tailwind', 'Python', 'Django'],
    liveUrl: 'https://event.sari-sari.com/',
    codeUrl: null,
    accent: 'mint',
    image: eventmanagementImg,
  },
  {
    id: '007',
    title: 'Garage Opener App',
    category: 'Mobile Application',
    description: 'The Garage Opener App is a school project built using React Native that demonstrates the integration of mobile development with Internet of Things (IoT) technology. The app allows users to remotely open and close a garage door through their smartphone, providing a convenient and modern solution for home automation.',
    contributions: [
      'Built an IoT-integrated mobile remote control app using React Native and Expo Go.',
      'Established API communication with simulated garage door opener hardware.',
      'Designed an intuitive user interface for toggling states and monitoring real-time door status.'
    ],
    stack: ['Typescript', 'React Native', 'Expo Go'],
    liveUrl: null,
    codeUrl: 'https://github.com/Ayburnt/GarageApp',
    accent: 'coral',
    image: null,
  },
  {
    id: '008',
    title: 'Sari-sari Web Development',
    category: 'Web Application',
    description: 'Sari-Sari Web is a collaborative web-based platform that serves as a centralized landing page for users looking to explore or request different types of web projects. Inspired by the idea of a “sari-sari” store offering a variety of options, the platform allows users to easily navigate through available services and project ideas in one place.',
    contributions: [
      'Developed a centralized service catalogue landing page using React and Tailwind CSS.',
      'Designed a clean, modular layout presenting various web project offerings.',
      'Handled responsive layouts and contact redirection routes for inquiries.'
    ],
    stack: ['React', 'Tailwind'],
    liveUrl: 'https://web.sari-sari.com/',
    codeUrl: null,
    accent: 'aqua',
    image: null,
  },
  {
    id: '009',
    title: 'Laro, Ano Tara?',
    category: 'Web Application',
    description: 'Laro, Ano Tara? is a collaborative web application project designed to bring entertainment through classic Filipino fun games in a digital format. The platform allows 2–4 players to join and play together, recreating the excitement and social interaction of traditional group games.',
    contributions: [
      'Built a multiplayer game platform using Next.js, FastAPI, and PostgreSQL.',
      'Implemented real-time synchronization features to support 2–4 concurrent players.',
      'Styled the retro game interfaces using custom CSS and Tailwind CSS classes.'
    ],
    stack: ['NextJs', 'Tailwind', 'PostgreSQL', 'FastAPI'],
    liveUrl: 'https://laro-ano-tara.vercel.app/',
    codeUrl: null,
    accent: 'aqua',
    image: null,
  },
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
