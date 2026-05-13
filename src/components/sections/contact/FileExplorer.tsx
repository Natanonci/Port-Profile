"use client";

import React, { useState, useEffect, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Folder, FolderOpen, FileCode, ChevronRight, ChevronDown } from 'lucide-react';
import { CONTACT_DATA, FileNode } from './contact-data';

/**
 * FileExplorer — Left Sidebar Sidebar.
 * Memoized for performance, using centralized branding and tree data.
 */
export const FileExplorer = memo(() => {
  const [openFolders, setOpenFolders] = useState<Set<string>>(new Set(['src', 'components']));

  useEffect(() => {
    const foldersToToggle = ['src', 'components', '.next', 'node_modules'];
    const interval = setInterval(() => {
      setOpenFolders(prev => {
        const next = new Set(prev);
        const randomFolder = foldersToToggle[Math.floor(Math.random() * foldersToToggle.length)];
        if (next.has(randomFolder)) next.delete(randomFolder);
        else next.add(randomFolder);
        return next;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.aside 
      initial={{ x: -50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      style={{ willChange: 'transform, opacity', transform: 'translateZ(0)' }}
      className="hidden lg:flex flex-col w-[16%] min-w-[180px] max-w-[280px] h-full bg-transparent select-none font-mono text-[min(12px,0.8vw)] transition-colors duration-300"
    >
      <div className="flex items-center gap-2 mb-8 px-2 transition-colors duration-300">
        <span className="font-bold bg-gradient-to-r from-[#BF953F] via-[#FCF6BA] to-[#B38728] bg-clip-text text-transparent tracking-tight">
          {CONTACT_DATA.branding.name}
        </span>
      </div>
      
      <div className="flex flex-col gap-1.5 pr-2">
        {CONTACT_DATA.fileTree.map(node => (
          <TreeNode key={node.name} node={node} openFolders={openFolders} depth={0} />
        ))}
      </div>
    </motion.aside>
  );
});

const TreeNode = memo(({ node, openFolders, depth }: { node: FileNode, openFolders: Set<string>, depth: number }) => {
  const isOpen = openFolders.has(node.name);
  const isFolder = node.type === 'folder';

  return (
    <div className="flex flex-col">
      <div 
        className={`flex items-center gap-2 py-1.5 px-2 rounded-md transition-colors cursor-pointer ${
          node.isHighlighted 
            ? 'bg-blue-500/10 dark:bg-white/5 text-blue-700 dark:text-accent-gold font-bold' 
            : 'text-text-primary hover:bg-text-primary/5'
        }`}
        style={{ paddingLeft: `${depth * 12 + 8}px` }}
      >
        {isFolder ? (
          <>
            {isOpen ? <ChevronDown size={14} className="text-text-primary" /> : <ChevronRight size={14} className="text-text-primary" />}
            {isOpen ? <FolderOpen size={18} className="text-blue-600/70 dark:text-accent-gold/60" /> : <Folder size={18} className="text-text-primary/40" />}
          </>
        ) : (
          <FileCode size={18} className={node.isHighlighted ? 'text-blue-700 dark:text-accent-gold' : 'text-text-primary/40'} />
        )}
        <span className="truncate">{node.name}</span>
      </div>

      <AnimatePresence>
        {isFolder && isOpen && node.children && (
          <motion.div
            initial={{ opacity: 0, scaleY: 0, originY: 0 }}
            animate={{ opacity: 1, scaleY: 1, originY: 0 }}
            exit={{ opacity: 0, scaleY: 0, originY: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            style={{ willChange: 'transform, opacity' }}
            className="overflow-hidden"
          >
            {node.children.map(child => (
              <TreeNode key={child.name} node={child} openFolders={openFolders} depth={depth + 1} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});

FileExplorer.displayName = 'FileExplorer';
TreeNode.displayName = 'TreeNode';
