// ─── Personal Data ─────────────────────────────────────
export const PERSONAL = {
  name: 'Natanon Chaipromnaruepai',
  firstName: 'Natanon',
  title: 'Creative Full Stack Developer',
  bio: `Creative Full Stack Developer with a unique background in Culinary Arts, bringing a chef's meticulous eye for detail and customer satisfaction to UX/UI and Frontend development. Passionate about translating complex logic into beautiful, user-centric web applications where aesthetic design meets seamless functionality.`,
  email: 'Natanon.ci@gmail.com',
  phone: '097-079-1924',
  website: 'www.natanon.ciqnail.com',
} as const;

// ─── Navigation Links ──────────────────────────────────
export const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Journey', href: '#experience' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;

// ─── Skills Data ───────────────────────────────────────
export interface Skill {
  name: string;
  icon: string;
  color?: string;
}

export interface SkillCategory {
  category: string;
  label: string;
  items: Skill[];
}

export const SKILLS: SkillCategory[] = [
  {
    category: 'frontend',
    label: 'Frontend',
    items: [
      { name: 'HTML', icon: 'html5', color: '#E34F26' },
      { name: 'CSS', icon: 'css3', color: '#1572B6' },
      { name: 'JavaScript', icon: 'javascript', color: '#F7DF1E' },
      { name: 'TypeScript', icon: 'typescript', color: '#3178C6' },
      { name: 'React.js', icon: 'react', color: '#61DAFB' },
      { name: 'Next.js', icon: 'nextjs', color: '#FFFFFF' },
      { name: 'TailwindCSS', icon: 'tailwind', color: '#06B6D4' },
      { name: 'SASS', icon: 'sass', color: '#CC6699' },
      { name: 'Zustand', icon: 'zustand', color: '#A78BFA' },
      { name: 'Framer Motion', icon: 'motion', color: '#FF0080' },
    ],
  },
  {
    category: 'backend',
    label: 'Backend',
    items: [
      { name: 'Node.js', icon: 'nodejs', color: '#339933' },
      { name: 'Express.js', icon: 'express', color: '#FFFFFF' },
      { name: 'Socket.io', icon: 'socketio', color: '#FFFFFF' },
      { name: 'JWT', icon: 'jwt', color: '#D63AFF' },
      { name: 'Bcrypt', icon: 'bcrypt', color: '#FFFFFF' },
      { name: 'MySQL', icon: 'mysql', color: '#4479A1' },
      { name: 'Prisma', icon: 'prisma', color: '#FFFFFF' },
    ],
  },
  {
    category: 'tools',
    label: 'Tools & Others',
    items: [
      { name: 'Git', icon: 'git', color: '#F05032' },
      { name: 'GitHub', icon: 'github', color: '#FFFFFF' },
      { name: 'Docker', icon: 'docker', color: '#2496ED' },
      { name: 'Vercel', icon: 'vercel', color: '#FFFFFF' },
      { name: 'Postman', icon: 'postman', color: '#FF6C37' },
      { name: 'Swagger', icon: 'swagger', color: '#85EA2D' },
      { name: 'Figma', icon: 'figma', color: '#F24E1E' },
      { name: 'React Testing Library', icon: 'testing-library', color: '#E33332' },
    ],
  },
];

export const PROFICIENCIES = [
  { name: 'Frontend Architecture', level: 95 },
  { name: 'Backend Scalability', level: 85 },
  { name: 'UX/UI Engineering', level: 90 },
  { name: 'Real-time Systems', level: 80 },
] as const;

export const LIBS = [
  { name: 'React', color: '#61DAFB', icon: 'react' },
  { name: 'Next.js', color: '#FFFFFF', icon: 'nextjs' },
  { name: 'Tailwind CSS', color: '#06B6D4', icon: 'tailwind' },
  { name: 'Framer Motion', color: '#FF0080', icon: 'motion' },
  { name: 'Zustand', color: '#443E38', icon: 'zustand' },
  { name: 'Prisma', color: '#2D3748', icon: 'prisma' },
] as const;

export const SKILL_DESCRIPTIONS: Record<string, string> = {
  'HTML': "The skeleton of the internet. No <div> left behind.",
  'CSS': "Making things pretty since 1996. Aesthetics matter.",
  'JavaScript': "The logic of the web. Everything is an object.",
  'TypeScript': "JavaScript with a seatbelt. Type-safe and solid.",
  'React.js': "A JavaScript library for building user interfaces.",
  'Next.js': "The React framework for production. Speed and SEO.",
  'TailwindCSS': "Utility-first CSS framework for rapid UI development.",
  'SASS': "CSS but with a brain. Nesting and variables are my love.",
  'Zustand': "Small, fast, and scalable state-management solution.",
  'Node.js': "JavaScript runtime for server-side applications.",
  'Express.js': "Minimal and flexible Node.js web framework.",
  'Socket.io': "Real-time, bi-directional communication library.",
  'JWT': "Secure URL-safe tokens for modern authentication.",
  'Bcrypt': "Because passwords should never be stored in plain text.",
  'MySQL': "Open-source relational database management system.",
  'Prisma': "Next-generation ORM for faster database development.",
  'Git': "Distributed version control for tracking code changes.",
  'GitHub': "The platform where your code lives and collaborates.",
  'Docker': "It works on my machine—and now it works everywhere.",
  'Vercel': "Deploying the future. Faster than a coffee break.",
  'Postman': "API platform for designing and building APIs.",
  'Swagger': "Tools for API design, documentation, and consumption.",
  'Figma': "Collaborative interface design for modern teams.",
  'React Testing Library': "Testing components with a focus on user behavior.",
};

export const TOOLTIP_DATA: Record<string, { title: string; color: string; desc: string }> = {
  'React.js': {
    title: 'LIB: React',
    color: '#61DAFB',
    desc: 'Primary Use: SPAs, SSR (Next.js), Native Mobile. Core Concepts: Components, Virtual DOM, Hooks, Context. Integration: Tailwind, GraphQL, Axios, Docker. Source: JavaScript, Primary usage (FE), Advanced proficiency.',
  },
  'Docker': {
    title: 'TOOL: Docker',
    color: '#2496ED',
    desc: 'Concept: Containerization, Images, layers, Registries. Volume management, Microservices orchestration. Expertise: Intermediate.',
  }
};

// ─── UI Config ─────────────────────────────────────────
export const UI_CONFIG = {
  SKILLS: {
    TITLE: "SKILLS",
    HINT: "(hint: hover or press a key)",
    KEY_DEPTH: 10,
  },
  PRELOADER: {
    LOADING: "Loading...",
    COMPLETE: "Complete!",
  }
} as const;

// ─── Projects Data ─────────────────────────────────────
export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  tags: string[];
  githubFrontend: string;
  githubBackend: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'project-1',
    number: '01',
    title: '4B1K',
    subtitle: 'Interactive Music & Event Platform',
    description:
      'Developed a dynamic frontend achieving 100% responsive score. Engineered a real-time chat with Socket.io (100+ concurrent users) and integrated Mapbox API.',
    highlights: [
      '100% responsive score',
      'Real-time chat — 100+ concurrent users',
      'Mapbox API integration',
    ],
    tags: ['React.js', 'Socket.io', 'Mapbox', 'TailwindCSS'],
    githubFrontend: 'https://github.com/phansith222-png/4B1K-frontend.git',
    githubBackend: 'https://github.com/phansith222-png/4b1k-backend.git',
  },
  {
    id: 'project-2',
    number: '02',
    title: 'Personal Project',
    subtitle: 'Store Management Platform',
    description:
      'Designed a scalable RESTful API with Node.js and Prisma ORM, handling 50+ API endpoints for comprehensive store and reservation management.',
    highlights: [
      '50+ RESTful API endpoints',
      'Prisma ORM for type-safe queries',
      'Scalable architecture',
    ],
    tags: ['Node.js', 'Express.js', 'Prisma', 'MySQL'],
    githubFrontend: 'https://github.com/Natanonci/personal-project-frontend.git',
    githubBackend: 'https://github.com/Natanonci/personal-project-backend.git',
  },
];

// ─── Experience / Education Data ───────────────────────
export interface TimelineItem {
  id: string;
  type: 'education' | 'experience';
  title: string;
  organization: string;
  description: string;
  period: string;
}

export const TIMELINE: TimelineItem[] = [
  {
    id: 'exp-1',
    type: 'experience',
    title: 'Fullstack Developer',
    organization: 'CodeCamp #22',
    description:
      'Intensive MERN Stack bootcamp covering React, Node.js, Express, MongoDB, TypeScript, and modern deployment workflows.',
    period: '2024',
  },
  {
    id: 'edu-1',
    type: 'education',
    title: 'Bachelor of Culinary Arts',
    organization: 'Dusit Thani College',
    description:
      'Specialized in culinary arts, developing a meticulous eye for detail, time management, and customer-centric thinking that now powers my approach to UX/UI development.',
    period: '2019 — 2023',
  },
];
