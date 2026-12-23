"use client";

import React, { useState, useCallback, useSyncExternalStore } from "react";
import { motion, useDragControls } from "framer-motion";

interface CyberWindowProps {
  title: string;
  badge?: string;
  children: React.ReactNode;
  className?: string;
  draggable?: boolean;
  delay?: number;
  accent?: "crimson" | "amber";
}

function subscribeDesktopDrag(callback: () => void) {
  const mq = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getDesktopDragSnapshot() {
  return window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches;
}

function getDesktopDragServerSnapshot() {
  return false;
}

export function CyberWindow({
  title,
  badge,
  children,
  className = "",
  draggable = false,
  delay = 0,
  accent = "crimson",
}: CyberWindowProps) {
  const dragControls = useDragControls();
  const isDesktopPointer = useSyncExternalStore(
    subscribeDesktopDrag,
    getDesktopDragSnapshot,
    getDesktopDragServerSnapshot
  );
  const canDrag = draggable && isDesktopPointer;

  const borderGlow =
    accent === "amber"
      ? "hover:border-[#ffb000]/60"
      : "hover:border-[#ff2a4b]/60";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      drag={canDrag}
      dragListener={false}
      dragControls={dragControls}
      dragSnapToOrigin
      dragElastic={0.14}
      whileDrag={{ scale: 1.02, zIndex: 40, boxShadow: "0 24px 60px rgba(255,42,75,0.28)" }}
      className={`cyber-panel rounded-xl overflow-hidden relative ${borderGlow} ${className}`}
    >
      {/* Window Titlebar */}
      <div
        data-cursor={canDrag ? "drag" : undefined}
        onPointerDown={(e) => {
          if (canDrag) dragControls.start(e);
        }}
        className={`flex items-center justify-between px-3.5 py-2.5 border-b border-[#ff2a4b]/20 bg-white/[0.02] select-none ${
          canDrag ? "cursor-grab active:cursor-grabbing" : ""
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff2a4b] shadow-[0_0_8px_#ff2a4b]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#ffb000] shadow-[0_0_8px_#ffb000]" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
          </div>
          <span className="font-mono text-[11px] tracking-wider text-slate-300 truncate">
            {title}
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {canDrag && (
            <span className="hidden xl:inline-block font-mono text-[9px] uppercase tracking-widest text-slate-500 border border-slate-700/80 rounded px-1.5 py-0.5">
              drag
            </span>
          )}
          {badge && (
            <span className="font-mono text-[10px] text-[#ffb000]/90 tracking-wider">
              {badge}
            </span>
          )}
        </div>
      </div>

      {/* Window Content */}
      <div className="relative">{children}</div>
    </motion.div>
  );
}

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/\\_#$*";

export function GlitchText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const [display, setDisplay] = useState(text);

  const scramble = useCallback(() => {
    let iteration = 0;
    const interval = window.setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((char, idx) => {
            if (char === " ") return " ";
            if (idx < iteration) return text[idx];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("")
      );
      iteration += 0.5;
      if (iteration >= text.length) {
        window.clearInterval(interval);
        setDisplay(text);
      }
    }, 28);
  }, [text]);

  return (
    <span
      onMouseEnter={scramble}
      className={`inline-block cursor-default ${className}`}
    >
      {display}
    </span>
  );
}

export function ScrollReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
