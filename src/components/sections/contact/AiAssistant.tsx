"use client";

import React, { useState, useEffect, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Send } from 'lucide-react';
import { CONTACT_DATA, ChatMessage } from './contact-data';

/**
 * AiAssistant — Right-hand NCBi. Ai widget.
 * Memoized for performance, using centralized dialogue scripts.
 */
export const AiAssistant = memo(() => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [currentTopicIndex, setCurrentTopicIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let mounted = true;

    const runSequence = async () => {
      const currentTopic = CONTACT_DATA.chatTopics[currentTopicIndex];
      
      for (const msg of currentTopic) {
        if (!mounted) return;

        // Artificial delay before message
        await new Promise(r => setTimeout(r, 1500));

        if (msg.role === 'ai') {
          setIsTyping(true);
          await new Promise(r => setTimeout(r, 1200));
          if (!mounted) return;
          setIsTyping(false);
        }

        setMessages(prev => [...prev, msg]);
      }

      // Wait 5 seconds after topic finished
      await new Promise(r => setTimeout(r, 5000));
      if (!mounted) return;

      // Clear chat smoothly
      setIsVisible(false);
      await new Promise(r => setTimeout(r, 800));
      if (!mounted) return;

      setMessages([]);
      setCurrentTopicIndex(prev => (prev + 1) % CONTACT_DATA.chatTopics.length);
      setIsVisible(true);
    };

    runSequence();

    return () => { mounted = false; };
  }, [currentTopicIndex]);

  return (
    <motion.aside 
      initial={{ x: 50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      style={{ willChange: 'transform, opacity', transform: 'translateZ(0)' }}
      className="hidden lg:flex flex-col w-[16%] min-w-[180px] max-w-[280px] h-full bg-transparent border-none shadow-none p-0 select-none transition-colors duration-300"
    >
      <div className="flex items-center gap-3 mb-10 transition-colors duration-300">
        <div className="w-9 h-9 rounded-lg bg-accent-gold/10 flex items-center justify-center text-accent-gold border border-accent-gold/20 font-bold text-xl font-heading">
          {CONTACT_DATA.branding.name.charAt(0)}
        </div>
        <div>
          <h3 className="text-text-primary font-mono text-sm font-bold uppercase tracking-wider">
            {CONTACT_DATA.branding.aiName}
          </h3>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[10px] text-text-primary/40 uppercase tracking-widest font-bold">Active System</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-8 mb-10 min-h-[220px]">
        <AnimatePresence mode="wait">
          {isVisible && (
            <motion.div
              key={currentTopicIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -10 }}
              style={{ willChange: 'transform, opacity' }}
              className="flex flex-col gap-8"
            >
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ willChange: 'transform, opacity' }}
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div 
                    className={`max-w-full font-mono text-sm font-medium leading-relaxed ${
                      msg.role === 'user' 
                        ? 'text-blue-600 dark:text-blue-400 border-r-2 border-blue-500/30 pr-4' 
                        : 'text-text-primary border-l-2 border-text-primary/10 pl-4'
                    }`}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-1.5 pl-4"
                >
                  <span className="w-1.5 h-1.5 bg-text-primary rounded-full animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-1.5 h-1.5 bg-text-primary rounded-full animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-1.5 h-1.5 bg-text-primary rounded-full animate-bounce" />
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="relative pt-8 border-t border-text-primary/10 opacity-40 hover:opacity-100 transition-opacity">
        <div className="absolute inset-y-0 left-0 flex items-center text-text-primary/20 pt-8">
          <Terminal size={14} />
        </div>
        <div className="w-full bg-transparent py-2 pl-7 pr-10 text-[11px] font-mono text-text-primary/40 italic font-bold">
          Query system...
        </div>
        <div className="absolute inset-y-0 right-0 flex items-center text-accent-gold/40 pt-8">
          <Send size={14} />
        </div>
      </div>
    </motion.aside>
  );
});

AiAssistant.displayName = 'AiAssistant';
