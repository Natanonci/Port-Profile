import { PERSONAL } from "../../../constants";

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
};
