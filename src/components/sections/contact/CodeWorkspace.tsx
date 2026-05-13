"use client";

import React, { useState, useEffect, memo, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, ExternalLink } from "lucide-react";
import { FaGithub as Github, FaLinkedinIn as Linkedin } from "react-icons/fa6";
import { VscIssues, VscOutput, VscDebugConsole, VscTerminal } from "react-icons/vsc";
import { CONTACT_DATA } from "./contact-data";

type TokenType = 'keyword' | 'string' | 'function' | 'tag' | 'comment' | 'text' | 'attr';

interface Token {
  text: string;
  type: TokenType;
}

/**
 * CodeWorkspace — Center Container.
 * Manages the typewriter sequence and terminal output.
 * Optimized for performance with GPU acceleration and memoization.
 */
const CODE_SNIPPET: Token[] = [
  { text: '// contact_handler.tsx\n', type: 'comment' },
  { text: 'import', type: 'keyword' },
  { text: ' { ', type: 'text' },
  { text: 'Mail', type: 'tag' },
  { text: ', ', type: 'text' },
  { text: 'Phone', type: 'tag' },
  { text: ', ', type: 'text' },
  { text: 'Github', type: 'tag' },
  { text: ', ', type: 'text' },
  { text: 'Linkedin', type: 'tag' },
  { text: ' } ', type: 'text' },
  { text: 'from', type: 'keyword' },
  { text: ' "lucide-react"', type: 'string' },
  { text: ';\n\n', type: 'text' },
  { text: 'export default function', type: 'keyword' },
  { text: ' ', type: 'text' },
  { text: 'Contact', type: 'function' },
  { text: '() {\n  ', type: 'text' },
  { text: 'return', type: 'keyword' },
  { text: ' (\n    <', type: 'text' },
  { text: 'div', type: 'tag' },
  { text: ' ', type: 'text' },
  { text: 'className', type: 'attr' },
  { text: '="flex flex-col gap-4">\n      <', type: 'text' },
  { text: 'a', type: 'tag' },
  { text: ' ', type: 'text' },
  { text: 'href', type: 'attr' },
  { text: `="mailto:${CONTACT_DATA.terminal.links[0].label}">\n        <`, type: 'string' },
  { text: 'Mail', type: 'tag' },
  { text: ' /> ', type: 'text' },
  { text: CONTACT_DATA.terminal.links[0].label, type: 'text' },
  { text: '\n      </', type: 'text' },
  { text: 'a', type: 'tag' },
  { text: '>\n      <', type: 'text' },
  { text: 'a', type: 'tag' },
  { text: ' ', type: 'text' },
  { text: 'href', type: 'attr' },
  { text: '="tel:+66970791924">\n        <', type: 'string' },
  { text: 'Phone', type: 'tag' },
  { text: ' /> +66 97 079 1924\n      </', type: 'text' },
  { text: 'a', type: 'tag' },
  { text: '>\n      <', type: 'text' },
  { text: 'a', type: 'tag' },
  { text: ' ', type: 'text' },
  { text: 'href', type: 'attr' },
  { text: '="https://github.com/Natanonci">\n        <', type: 'string' },
  { text: 'Github', type: 'tag' },
  { text: ' /> Natanonci\n      </', type: 'text' },
  { text: 'a', type: 'tag' },
  { text: '>\n      <', type: 'text' },
  { text: 'a', type: 'tag' },
  { text: ' ', type: 'text' },
  { text: 'href', type: 'attr' },
  { text: '="https://linkedin.com/in/natanon-chaipromnaruepai-832042408/">\n        <', type: 'string' },
  { text: 'Linkedin', type: 'tag' },
  { text: ' /> Natanon Chaipromnaruepai\n      </', type: 'text' },
  { text: 'a', type: 'tag' },
  { text: '>\n    </', type: 'text' },
  { text: 'div', type: 'tag' },
  { text: '>\n  );\n}', type: 'text' },
];

/**
 * CodeWorkspace — Center Container.
 */
export const CodeWorkspace = memo(() => {
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  return (
    <div className="flex-1 flex flex-col gap-8 relative z-10" style={{ transform: 'translateZ(0)' }}>
      {/* Code Area */}
      <div className="font-mono text-[min(11px,0.75vw)] leading-tight tracking-tight text-left select-none">
        <TypewriterCode 
          tokens={CODE_SNIPPET} 
          onComplete={() => setIsTypingComplete(true)} 
        />
      </div>

      {/* Terminal Block */}
      <TerminalBlock isVisible={isTypingComplete} />

      {/* Footer Attribution */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={isTypingComplete ? { opacity: 0.3 } : { opacity: 0 }}
        className="absolute -bottom-28 left-1/2 -translate-x-1/2 font-mono text-[min(10px,0.7vw)] tracking-[0.8em] uppercase text-text-primary whitespace-nowrap font-bold"
      >
        &copy; {new Date().getFullYear()} Natanon Chaipromnaruepai
      </motion.div>
    </div>
  );
});

const getSyntaxClass = (type: TokenType) => {
  switch (type) {
    case 'keyword': return 'text-blue-600 dark:text-blue-400 font-bold';
    case 'string': return 'text-green-700 dark:text-green-400';
    case 'function': return 'text-orange-600 dark:text-yellow-300 font-bold';
    case 'tag': return 'text-blue-600 dark:text-blue-400';
    case 'comment': return 'text-text-primary/50 dark:text-text-primary/20 italic';
    case 'attr': return 'text-orange-600 dark:text-yellow-300';
    case 'text': return 'text-text-primary';
    default: return 'text-text-primary';
  }
};

const TerminalBlock = memo(({ isVisible }: { isVisible: boolean }) => {
  const [commandText, setCommandText] = useState("");
  const [isCommandDone, setIsCommandDone] = useState(false);

  useEffect(() => {
    if (isVisible) {
      let currentIdx = 0;
      const interval = setInterval(() => {
        if (currentIdx < CONTACT_DATA.terminal.command.length) {
          setCommandText(CONTACT_DATA.terminal.command.slice(0, currentIdx + 1));
          currentIdx++;
        } else {
          clearInterval(interval);
          setTimeout(() => setIsCommandDone(true), 600);
        }
      }, 40);
      return () => clearInterval(interval);
    }
  }, [isVisible]);

  return (
    <motion.div 
      initial={{ y: 20, opacity: 0 }}
      animate={isVisible ? { y: 0, opacity: 1 } : {}}
      transition={{ duration: 0.6, ease: "easeOut" }}
      style={{ willChange: 'transform, opacity' }}
      className="w-full bg-transparent border-none shadow-none overflow-hidden"
    >
      <div className="flex items-center justify-between py-2 bg-transparent border-b border-text-primary/10 mb-4">
        <div className="flex items-center gap-6">
          <TerminalTab icon={<VscIssues />} label="Problems" count={31} />
          <TerminalTab icon={<VscOutput />} label="Output" />
          <TerminalTab icon={<VscDebugConsole />} label="Debug" />
          <TerminalTab label="Terminal" active />
        </div>
        <div className="hidden sm:flex items-center gap-4 text-text-primary/40 font-bold">
          <VscTerminal size={14} />
          <span className="text-[11px] font-mono">node</span>
        </div>
      </div>

      <div className="font-mono text-[min(11px,0.7vw)] leading-tight text-text-primary">
        <AnimatePresence>
          {isVisible && (
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap gap-2">
                <span className="text-green-700 dark:text-green-400 font-bold">{CONTACT_DATA.branding.terminalPrompt}</span>
                <span className="text-text-primary/40 font-bold">MINGW64</span>
                <span className="text-yellow-600 dark:text-yellow-400 font-bold">{CONTACT_DATA.branding.terminalPath}</span>
                <span className="text-blue-600 dark:text-blue-400 font-bold">{CONTACT_DATA.branding.gitBranch}</span>
                <span className="text-text-primary font-bold">$</span>
                <span className="ml-1 font-bold">{commandText}</span>
                {!isCommandDone && (
                  <motion.span 
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                    className="w-2 h-4 bg-text-primary inline-block align-middle"
                  />
                )}
              </div>

              {isCommandDone && (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  className="flex flex-col gap-3 pl-4 border-l-2 border-text-primary/10"
                >
                  {CONTACT_DATA.terminal.links.map((link, idx) => (
                    <TerminalOutputLink key={idx} {...link} />
                  ))}
                </motion.div>
              )}
            </div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
});

const TerminalTab = memo(({ icon, label, count, active }: { icon?: React.ReactNode, label: string, count?: number, active?: boolean }) => (
  <div className={`flex items-center gap-1.5 pb-2 transition-all relative cursor-pointer ${active ? 'text-text-primary font-bold border-b-2 border-blue-500' : 'text-text-primary/40 hover:text-text-primary'}`}>
    {icon}
    <span className="text-[11px] uppercase tracking-wider font-bold">{label}</span>
    {count && (
      <span className="text-text-primary/30 text-[9px] font-bold">
        ({count})
      </span>
    )}
  </div>
));

const TypewriterCode = memo(({ tokens, onComplete }: { tokens: Token[], onComplete: () => void }) => {
  const [visibleChars, setVisibleChars] = useState(0);
  const totalChars = useMemo(() => tokens.reduce((acc, t) => acc + t.text.length, 0), [tokens]);

  useEffect(() => {
    if (visibleChars < totalChars) {
      const timeout = setTimeout(() => setVisibleChars(prev => prev + 1), 10);
      return () => clearTimeout(timeout);
    } else {
      onComplete();
    }
  }, [visibleChars, totalChars, onComplete]);

  const lines = useMemo(() => {
    const result: any[] = [];
    let currentLine: any[] = [];
    let globalCharOffset = 0;

    tokens.forEach((token) => {
      const parts = token.text.split('\n');
      parts.forEach((part, index) => {
        if (part.length > 0 || currentLine.length === 0) {
          currentLine.push({ text: part, type: token.type, start: globalCharOffset });
        }
        if (index < parts.length - 1) {
          result.push(currentLine);
          currentLine = [];
          globalCharOffset += part.length + 1;
        } else {
          globalCharOffset += part.length;
        }
      });
    });
    if (currentLine.length > 0) result.push(currentLine);
    return result;
  }, [tokens]);

  return (
    <div className="flex gap-6">
      <div className="flex flex-col text-right select-none opacity-20 pr-4 border-r border-text-primary/10 text-text-primary font-bold">
        {lines.map((_, i) => (
          <span key={i} className="min-h-[1.4em]">{i + 1}</span>
        ))}
      </div>
      <pre className="whitespace-pre">
        {lines.map((line, li) => {
          if (line.length === 0) return null;
          return (
            <div key={li} className="flex min-h-[1.4em]">
              {line.map((part: any, pi: number) => {
                const visibleInPart = Math.max(0, Math.min(part.text.length, visibleChars - part.start));
                return (
                  <span key={pi} className={getSyntaxClass(part.type)}>
                    {part.text.substring(0, visibleInPart)}
                  </span>
                );
              })}
            </div>
          );
        })}
      </pre>
    </div>
  );
});

const TerminalOutputLink = memo(({ href, icon, label, type }: any) => {
  const Icon = type === 'mail' ? Mail : type === 'phone' ? Phone : type === 'github' ? Github : Linkedin;
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ x: 5 }}
      style={{ willChange: 'transform' }}
      className="group flex items-center gap-4 text-text-primary hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 cursor-pointer"
    >
      <span className="transition-all duration-300 group-hover:scale-125 text-[#FFD700] drop-shadow-[0_0_8px_rgba(255,215,0,0.3)]">
        <Icon size={14} />
      </span>
      <span className="text-[13px] font-mono tracking-tight transition-colors duration-300 font-bold">
        {label}
      </span>
      <ExternalLink size={12} className="opacity-0 group-hover:opacity-40 transition-opacity duration-300" />
    </motion.a>
  );
});

CodeWorkspace.displayName = 'CodeWorkspace';
TerminalBlock.displayName = 'TerminalBlock';
TerminalTab.displayName = 'TerminalTab';
TypewriterCode.displayName = 'TypewriterCode';
TerminalOutputLink.displayName = 'TerminalOutputLink';
