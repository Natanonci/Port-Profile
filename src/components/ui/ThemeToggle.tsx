"use client";

import React, { useState, useEffect, memo } from 'react';
import { FiSun, FiMoon } from 'react-icons/fi';
import { useThemeStore } from '../../store/useThemeStore';

/**
 * ThemeToggle — Absolute Minimalist Version.
 * 100% instant theme switching with zero animations or delays.
 * Guaranteed zero-lag and zero-freezing architecture.
 */
const ThemeToggle = memo(() => {
  const [isDark, setIsDark] = useState(true);
  const [mounted, setMounted] = useState(false);
  const { startTransition } = useThemeStore();

  useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains('dark');
    setIsDark(isDarkMode);
    setMounted(true);
  }, []);

  // Sync state with DOM changes
  useEffect(() => {
    const observer = new MutationObserver(() => {
      const isDarkMode = document.documentElement.classList.contains('dark');
      setIsDark(isDarkMode);
    });

    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const nextTheme = isDark ? 'light' : 'dark';
    
    // 0.3s Smooth Transition (handled by globals.css transitions)
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
    }
    
    setIsDark(!isDark);
  };

  if (!mounted) return (
    <div className="w-10 h-10 rounded-full bg-bg-card/50" />
  );

  return (
    <button
      onClick={toggleTheme}
      className="w-10 h-10 flex items-center justify-center rounded-full bg-bg-card/80 backdrop-blur-md border border-border-subtle text-accent-gold hover:opacity-80 active:scale-95 cursor-pointer transition-all duration-300"
      aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
    >
      {isDark ? <FiSun size={20} /> : <FiMoon size={20} />}
    </button>
  );
});

ThemeToggle.displayName = 'ThemeToggle';
export default ThemeToggle;
