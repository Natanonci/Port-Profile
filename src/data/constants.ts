// ─── Personal Data ─────────────────────────────────────
export const PERSONAL = {
  name: 'Natanon Chaipromnaruepai',
  firstName: 'Natanon',
  title: 'Creative Full Stack Developer',
  bio: `Creative Full Stack Developer with a unique background in Culinary Arts, bringing a chef's meticulous eye for detail and customer satisfaction to UX/UI and Frontend development. Passionate about translating complex logic into beautiful, user-centric web applications where aesthetic design meets seamless functionality.`,
  email: 'Natanon.ci@gmail.com',
  phone: '097-079-1924',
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
  icon: string; // SVG path or simple emoji/unicode
  color?: string; // Brand color for the icon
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
