"use client";

import React, { memo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROJECTS, UI_CONFIG, Project } from '../../constants';
import { useCarouselStore } from '../../store/useCarouselStore';
import { 
  ExternalLink, 
  Layout, 
  Server, 
  Sparkle 
} from 'lucide-react';

const GithubIcon = ({ size = 16 }: { size?: number }) => (
  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 496 512" style={{ width: size, height: size }} xmlns="http://www.w3.org/2000/svg">
    <path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8z" />
  </svg>
);

const getProjectAssets = (id: string) => {
  if (id === 'project-1') {
    return {
      liveUrl: 'https://4b1k.vercel.app/',
      mainImage: '/4b1k-main.png',
      floatingImage1: '/4b1k-map.png',
      floatingImage2: '/4b1k-feed.png',
    };
  }
  return {
    liveUrl: 'https://personal-project-frontend.vercel.app/',
    mainImage: '/Pet1.png',
    floatingImage1: '/Pet2.png',
    floatingImage2: '/Pet3.png',
  };
};

const getProjectDescription = (id: string) => {
  if (id === 'project-1') {
    return "A full-stack, real-time platform connecting music lovers with live events. Features a seamless community feed, live chat powered by Socket.io, and an interactive concert map using Mapbox GL to discover nearby festivals.";
  }
  return "Pet Lover is a comprehensive pet care and store management platform. It streamlines appointment scheduling, inventory tracking, and customer profiles, all built on a robust Node.js and Prisma backend.";
};

/**
 * Projects section — Fullscreen snap scrolling with stacked cards effect.
 */
const ProjectCard = memo(({ project, offset, direction }: { project: Project; offset: number; direction: number }) => {
  const assets = getProjectAssets(project.id);
  const description = getProjectDescription(project.id);
  const [activeCard, setActiveCard] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const cardImages = [
    { src: assets.mainImage, alt: `${project.title} Main Interface` },
    { src: assets.floatingImage1, alt: `${project.title} Live Map` },
    { src: assets.floatingImage2, alt: `${project.title} Community Feed` },
  ];

  return (
    <motion.div
      initial={{ 
        x: direction > 0 ? '100%' : '-100%', 
        opacity: 0,
        scale: 0.95
      }}
      animate={{
        x: offset === 0 ? 0 : (offset < 0 ? '-100%' : '100%'),
        scale: offset === 0 ? 1 : 0.95,
        opacity: offset === 0 ? 1 : 0,
        pointerEvents: offset === 0 ? 'auto' : 'none',
        zIndex: 10 - Math.abs(offset),
      }}
      exit={{ 
        x: direction < 0 ? '100%' : '-100%', 
        opacity: 0,
        scale: 0.9
      }}
      transition={{ 
        x: { type: "tween", duration: 1.0, ease: [0.43, 0.13, 0.23, 0.96] },
        opacity: { duration: 0.8, ease: "easeInOut" }
      }}
      className="absolute w-full h-full overflow-y-auto lg:overflow-visible transform-gpu flex items-center justify-center"
      style={{
        willChange: 'transform, opacity',
        transform: 'translateZ(0)'
      }}
    >
      <div className="w-full px-4 md:px-8 max-w-7xl mx-auto overflow-visible">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-24 w-full h-full items-center min-h-[500px] overflow-visible">
          {/* Left Column: Content (3 Cols) */}
          <div className="lg:col-span-3 flex flex-col text-left gap-y-6 pl-16 lg:pl-32 overflow-visible">
            <span className="text-xs md:text-sm font-mono tracking-[0.2em] text-[#a78bfa] font-bold">
              {project.number} — {project.subtitle.toUpperCase()}
            </span>
            
            <h2 className="text-5xl lg:text-7xl font-bold font-sans text-text-primary tracking-tighter leading-none">
              {project.title}
            </h2>
            
            <p className="text-sm md:text-base text-text-secondary leading-relaxed font-light">
              {description}
            </p>

            {/* Bullet Highlights */}
            <ul className="flex flex-col gap-3">
              {project.highlights.map((highlight, index) => (
                <li key={index} className="flex items-start gap-3 text-xs md:text-sm text-text-secondary leading-relaxed font-light">
                  <Sparkle className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
            
            {/* Action Buttons (No Restrictive Wrapper - Simple Flex Row) */}
            <div className="flex items-center gap-4 mt-6">
              {/* Live Button (Clickable Ghost Link) */}
              <a 
                href={assets.liveUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-5 py-3 text-text-secondary hover:text-[#a78bfa] hover:-translate-y-1 hover:underline underline-offset-4 text-lg font-semibold flex items-center gap-2 transition-all duration-300 cursor-pointer"
                aria-label={`Visit live site for ${project.title}`}
              >
                <ExternalLink size={18} />
                Live Demo
              </a>

              {/* GitHub Split Button Dropdown */}
              <div className="relative group">
                <button 
                  className="px-5 py-3 text-text-secondary hover:text-[#a78bfa] hover:-translate-y-1 hover:underline underline-offset-4 text-lg font-semibold flex items-center gap-2 transition-all duration-300 cursor-pointer"
                  aria-label={`View GitHub repositories for ${project.title}`}
                >
                  <GithubIcon size={18} />
                  Code
                </button>
                {/* Floating Dropdown */}
                <div className="absolute left-0 mt-2 w-40 py-2 rounded-xl border border-white/10 bg-[#111118]/95 backdrop-blur-xl opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300 z-50 flex flex-col shadow-xl">
                  <a 
                    href={project.githubFrontend}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 text-xs text-text-secondary hover:text-text-primary hover:bg-white/5 flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Layout size={12}/> Frontend Repo
                  </a>
                  <a 
                    href={project.githubBackend}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="px-4 py-2.5 text-xs text-text-secondary hover:text-text-primary hover:bg-white/5 flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <Server size={12}/> Backend Repo
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Massive 3D Depth Image Stack (9 Cols) */}
          <div className="lg:col-span-9 w-full h-full min-h-[400px] lg:min-h-[600px] flex items-center justify-center relative group shrink-0 overflow-visible">
            <div 
              className="relative w-full max-w-[700px] aspect-video flex items-center justify-center overflow-visible"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              {cardImages.map((img, idx) => {
                const stackIndex = (idx - activeCard + 3) % 3;
                return (
                  <motion.div
                    key={idx}
                    className="absolute w-full aspect-video rounded-2xl overflow-hidden cursor-pointer shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10 bg-[#0a0a0f]/80"
                    style={{ originY: 0 }}
                    animate={{
                      x: isHovered ? 0 : (stackIndex === 0 ? 0 : (stackIndex === 1 ? 15 : -15)),
                      y: isHovered ? (stackIndex === 0 ? -140 : (stackIndex === 1 ? 0 : 140)) : (stackIndex === 0 ? 0 : (stackIndex === 1 ? 15 : -15)),
                      rotate: isHovered ? 0 : (stackIndex === 0 ? 0 : (stackIndex === 1 ? 3 : -3)),
                      scale: isHovered ? 1.02 : 1 - stackIndex * 0.05,
                      zIndex: 30 - stackIndex,
                      opacity: stackIndex === 0 ? 1 : (stackIndex === 1 ? 0.85 : 0.65),
                    }}
                    transition={{ type: "spring", stiffness: 120, damping: 20 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveCard((prev) => (prev + 1) % 3);
                    }}
                  >
                    <img src={img.src} alt={img.alt} className="w-full h-full object-contain" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
});

ProjectCard.displayName = 'ProjectCard';

const Projects = memo(() => {
  const { projectIndex, direction } = useCarouselStore();

  return (
    <section id="projects" className="relative w-full min-h-screen flex items-center justify-center px-4 md:px-8 py-16 overflow-visible">
      <div className="relative w-full min-h-screen flex items-center justify-center perspective-[1000px] overflow-visible">
        <AnimatePresence initial={false}>
          {PROJECTS.map((project, idx) => {
            const offset = idx - projectIndex;
            if (offset < -1 || offset > 1) return null;

            return (
              <ProjectCard 
                key={project.id} 
                project={project} 
                offset={offset} 
                direction={direction} 
              />
            );
          })}
        </AnimatePresence>
      </div>
    </section>
  );
});

Projects.displayName = 'Projects';
export default Projects;
