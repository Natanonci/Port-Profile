"use client";

import { 
  SiHtml5, SiCss, SiJavascript, SiTypescript, SiReact, SiNextdotjs, 
  SiTailwindcss, SiSass, SiNodedotjs, SiExpress, SiSocketdotio, 
  SiJsonwebtokens, SiMysql, SiPrisma, SiGit, SiGithub, SiDocker, 
  SiVercel, SiPostman, SiSwagger, SiFigma, SiTestinglibrary,
  SiFramer, SiSanity, SiContentful, SiPostgresql, SiMongodb,
  SiZod, SiPnpm, SiBun, SiExpo, SiLinux, SiClerk
} from "react-icons/si";
import { FaAws } from "react-icons/fa6";
import { IconType } from "react-icons";

/**
 * SkillIcon — renders high-quality brand icons from react-icons.
 * Uses SimpleIcons for most tech, and FontAwesome for AWS as fallback.
 */
interface Props {
  icon: string;
  color?: string;
  size?: number;
}

const iconMap: Record<string, IconType> = {
  // Frontend
  'html5': SiHtml5,
  'css3': SiCss,
  'css': SiCss,
  'javascript': SiJavascript,
  'typescript': SiTypescript,
  'react': SiReact,
  'react.js': SiReact,
  'nextjs': SiNextdotjs,
  'next.js': SiNextdotjs,
  'tailwind': SiTailwindcss,
  'tailwindcss': SiTailwindcss,
  'sass': SiSass,
  'zustand': SiReact, // Fallback
  'motion': SiFramer,
  'sanity': SiSanity,
  'contentful': SiContentful,
  
  // Backend
  'nodejs': SiNodedotjs,
  'node.js': SiNodedotjs,
  'express': SiExpress,
  'express.js': SiExpress,
  'socketio': SiSocketdotio,
  'socket.io': SiSocketdotio,
  'jwt': SiJsonwebtokens,
  'bcrypt': SiJsonwebtokens, // Fallback
  'mysql': SiMysql,
  'prisma': SiPrisma,
  'postgresql': SiPostgresql,
  'mongodb': SiMongodb,
  'zod': SiZod,
  
  // Tools / Others
  'git': SiGit,
  'github': SiGithub,
  'docker': SiDocker,
  'vercel': SiVercel,
  'postman': SiPostman,
  'swagger': SiSwagger,
  'figma': SiFigma,
  'testing-library': SiTestinglibrary,
  'react testing library': SiTestinglibrary,
  'pnpm': SiPnpm,
  'bun': SiBun,
  'aws': FaAws,
  'expo': SiExpo,
  'linux': SiLinux,
  'clerk': SiClerk,
};

export default function SkillIcon({ icon, color = 'currentColor', size = 24 }: Props) {
  const normalizedKey = icon.toLowerCase();
  const Icon = iconMap[normalizedKey];

  if (!Icon) {
    return <span style={{ color, fontSize: size }}>{icon[0]}</span>;
  }

  return <Icon style={{ color, width: size, height: size }} />;
}
