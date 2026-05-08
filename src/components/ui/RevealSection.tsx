"use client";
import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface RevealSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  stagger?: boolean;
}

/**
 * Wrapper that applies smooth scroll-triggered reveal animation using Framer Motion.
 * Supports standard fade-up and staggered children (cinematic reveal).
 */
export default function RevealSection({ 
  children, 
  className = '', 
  delay = 0,
  yOffset = 30,
  stagger = false
}: RevealSectionProps) {

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: delay / 1000,
      }
    }
  };

  if (stagger) {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className={cn(className)}
      >
        {children}
      </motion.div>
    );
  }

  // Default block reveal
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={{
        hidden: { opacity: 0, y: yOffset },
        visible: { 
          opacity: 1, 
          y: 0,
          transition: { 
            duration: 0.8, 
            ease: [0.22, 1, 0.36, 1] as const,
            delay: delay / 1000 
          }
        }
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

/**
 * Child component for staggered reveals. Must be used inside <RevealSection stagger={true}>.
 */
export function RevealItem({ children, className = '' }: { children: ReactNode, className?: string }) {
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const }
    }
  };

  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}

