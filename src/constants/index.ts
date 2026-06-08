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

// ─── Theme Colors (Semantic Palette) ───────────────────
export const THEME_COLORS = {
  starryNight: {
    bgApp: '#0a0e17',      // Deepest Navy-Black
    bgSurface: '#141c2f',  // Mid-Night Blue
    textPrimary: '#fbefcb', // Warm Cream-Yellow
    textSecondary: '#8b9bb4', // Cool Grey-Blue
    brand: '#ffd700',       // Brilliant Gold-Yellow
    accent: '#1a5fa1',      // Cobalt Blue
    border: '#ffffff10',    // White 6% Opacity
  },
  daybreak: {
    bgApp: '#f8fafc',      // Fresh Morning White
    bgSurface: '#ffffff',  // Pure White
    textPrimary: '#1e293b', // Crisp readable text
    textSecondary: '#64748b', // Sub-headings
    brand: '#f97316',       // Rising Sun Warmth
    accent: '#0ea5e9',      // Clear Sky Blue
    border: '#00000010',    // Black 6% Opacity
  }
} as const;

// ─── UI Config ─────────────────────────────────────────
export const UI_CONFIG = {
  NAVBAR: {
    TYPEWRITER_PHRASES: ["BUILDING THE FUTURE", "WRITING ELEGANT CODE", "CRAFTING EXPERIENCES", "NCBi. Spaces"],
    LOGO_LABEL: "NCBi. Home",
    THEME_LABEL: "Toggle Theme",
  },
  HERO: {
    HEADING_TOP: "Building ",
    HEADING_ACCENT: "digital",
    HEADING_SUB: "experiences.",
    SUBHEADING: "full-stack developer transforming complex problems into elegant, user-centric web applications.",
    HIRE_LABEL: "HIRE ME",
    WORK_LABEL: "VIEW WORK",
  },
  SKILLS: {
    TITLE: "SKILLS",
    HINT: "(hint: hover or press a key)",
    KEY_DEPTH: 10,
  },
  PROJECTS: {
    INTERFACE_LABEL: "Interface",
    VIEW_GITHUB: "GitHub",
    VIEW_LIVE: "Live",
  },
  CONTACT: {
    STATUS_LABEL: "Active System",
    QUERY_HINT: "Query system...",
    ATTRIBUTION_PREFIX: "\u00a9",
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
    title: 'Pet Lover',
    subtitle: 'Pet Care & Store Management',
    description:
      'A comprehensive pet store and service management platform. Features include appointment scheduling for grooming, inventory tracking for pet products, and a secure customer management system.',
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

// ─── Experience Data ──────────────────────────────────
export interface TimelineItem {
  id: string;
  period: string;
  title: string;
  organization: string;
  description: string;
  type: 'experience' | 'education';
}

export const TIMELINE: TimelineItem[] = [
  {
    id: 'exp-1',
    period: '2023 - Present',
    title: 'Full Stack Developer',
    organization: 'Freelance / Personal Projects',
    description: 'Developing high-performance web applications using React, Next.js, and Node.js. Focus on scalable architecture and premium UI/UX.',
    type: 'experience'
  },
  {
    id: 'exp-2',
    period: '2022 - 2023',
    title: 'Frontend Developer Trainee',
    organization: 'Tech Academy',
    description: 'Mastered modern frontend technologies including React, TypeScript, and TailwindCSS. Built several responsive web applications.',
    type: 'experience'
  },
  {
    id: 'edu-1',
    period: '2019 - 2022',
    title: 'Culinary Arts Degree',
    organization: 'Culinary Institute',
    description: 'Learned the importance of precision, timing, and customer satisfaction—skills now translated into meticulous code and UI design.',
    type: 'education'
  }
];

// ─── Contact & IDE Data ────────────────────────────────
export interface FileNode {
  name: string;
  type: 'file' | 'folder';
  children?: FileNode[];
  isHighlighted?: boolean;
}

export interface ChatMessage {
  role: 'user' | 'ai';
  text: string;
}

export const CONTACT_DATA = {
  branding: {
    name: "NCBi.",
    aiName: "NCBi. Ai",
    terminalPrompt: "NCBi@sql",
    terminalPath: "/d/Code/ncbi",
    gitBranch: "((861eef6...))"
  },
  
  fileTree: [
    { name: '.next', type: 'folder' },
    { name: 'node_modules', type: 'folder' },
    { 
      name: 'src', 
      type: 'folder',
      children: [
        { name: 'app', type: 'folder' },
        { 
          name: 'components', 
          type: 'folder',
          children: [
            { name: 'ui', type: 'folder' },
            { name: 'sections', type: 'folder' },
            { name: 'contact.tsx', type: 'file', isHighlighted: true },
          ]
        },
        { name: 'constants', type: 'folder' },
      ]
    },
    { name: 'package.json', type: 'file' },
    { name: 'tailwind.config.ts', type: 'file' },
  ] as FileNode[],

  chatTopics: [
    [
      { role: 'user', text: "Who is Natanon?" },
      { role: 'ai', text: "A Full-Stack Developer bridging robust engineering with pixel-perfect design." },
    ],
    [
      { role: 'user', text: "What is his tech stack?" },
      { role: 'ai', text: "React, Next.js, Redux, Node.js, and Tailwind CSS." },
    ],
    [
      { role: 'user', text: "How does he work?" },
      { role: 'ai', text: "Highly collaborative, focusing on clean code, scalable architecture, and performant interfaces." },
    ],
  ] as ChatMessage[][],

  terminal: {
    command: "npm install mail phone github linkedin",
    links: [
      {
        type: 'email',
        href: `mailto:${PERSONAL.email}`,
        label: PERSONAL.email,
        icon: 'mail'
      },
      {
        type: 'phone',
        href: "tel:+66970791924",
        label: "+66 97 079 1924",
        icon: 'phone'
      },
      {
        type: 'github',
        href: "https://github.com/Natanonci",
        label: "github.com/Natanonci",
        icon: 'github'
      },
      {
        type: 'linkedin',
        href: "https://linkedin.com/in/natanon-chaipromnaruepai-832042408/",
        label: "linkedin.com/in/Natanon",
        icon: 'linkedin'
      }
    ]
  }
} as const;
