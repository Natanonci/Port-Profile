"use client";

import React, { memo } from "react";
import { FileExplorer } from "./contact/FileExplorer";
import { CodeWorkspace } from "./contact/CodeWorkspace";
import { AiAssistant } from "./contact/AiAssistant";

/**
 * Contact — High-Performance Orchestrator.
 * Modular architecture with zero-lag interaction and rigid box centering.
 */
const Contact = memo(() => {
  return (
    <footer 
      id="contact" 
      className="relative w-full min-h-[calc(100vh-80px)] flex items-center justify-center pt-8 pb-8 bg-transparent overflow-hidden px-6 lg:px-10 transition-colors duration-300"
    >
      {/* ── RIGID BOX CONTAINER ── */}
      <div 
        className="flex flex-row items-start justify-between w-full max-w-[95vw] h-[600px] lg:h-[700px] gap-12 relative"
        style={{ willChange: 'transform', transform: 'translateZ(0)' }}
      >
        {/* ── LEFT PANE: Explorer ── */}
        <FileExplorer />

        {/* ── CENTER PANE: Workspace ── */}
        <CodeWorkspace />

        {/* ── RIGHT PANE: AI Assistant ── */}
        <AiAssistant />
      </div>
    </footer>
  );
});

Contact.displayName = 'Contact';
export default Contact;
