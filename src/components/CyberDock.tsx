"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Terminal,
  Layers,
  Code2,
  Briefcase,
  Cpu,
  Mail,
  FileText,
} from "lucide-react";
import { GithubIcon } from "./Icons";
import { PERSONAL_INFO, DSA_HIGHLIGHTS } from "@/data/portfolioData";

interface DockItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  external?: boolean;
  highlight?: boolean;
}

const DOCK_ITEMS: DockItem[] = [
  { label: "CORE_SYS", href: "#hero", icon: <Terminal className="h-4 w-4" /> },
  { label: "PROJECTS", href: "#projects", icon: <Layers className="h-4 w-4" /> },
  { label: `DSA_${DSA_HIGHLIGHTS.totalSolved}`, href: "#dsa", icon: <Code2 className="h-4 w-4" /> },
  { label: "EXPERIENCE", href: "#experience", icon: <Briefcase className="h-4 w-4" /> },
  { label: "SKILLS", href: "#skills", icon: <Cpu className="h-4 w-4" /> },
  { label: "CONTACT", href: "#contact", icon: <Mail className="h-4 w-4" /> },
];

export default function CyberDock() {
  return (
    <motion.nav
      aria-label="Quick CyberDock Navigation"
      initial={{ y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 max-w-[calc(100vw-1.25rem)]"
    >
      <div className="cyber-panel flex items-center gap-1 sm:gap-1.5 rounded-2xl border-[#ff2a4b]/35 bg-[#0e0c12]/90 px-2.5 py-2 shadow-[0_14px_40px_rgba(0,0,0,0.9)] backdrop-blur-xl">
        {DOCK_ITEMS.map((item) => (
          <motion.a
            key={item.href}
            href={item.href}
            whileHover={{ y: -8, scale: 1.18 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 420, damping: 22 }}
            className="group relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-transparent bg-white/[0.03] text-slate-300 transition-colors hover:border-[#ff2a4b]/60 hover:bg-[#ff2a4b]/15 hover:text-[#ffb000]"
            aria-label={item.label}
          >
            {item.icon}
            <span className="pointer-events-none absolute -top-9 hidden sm:group-hover:block whitespace-nowrap rounded border border-[#ff2a4b]/40 bg-[#0b0a0e]/95 px-2 py-0.5 font-mono text-[10px] tracking-wider text-[#ffb000] shadow-lg">
              {item.label}
            </span>
          </motion.a>
        ))}

        <div className="mx-1 h-6 w-px bg-[#ff2a4b]/25" />

        <motion.a
          href={PERSONAL_INFO.github}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ y: -8, scale: 1.18 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 420, damping: 22 }}
          className="group relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-transparent bg-white/[0.03] text-slate-300 transition-colors hover:border-[#ff2a4b]/60 hover:bg-[#ff2a4b]/15 hover:text-white"
          aria-label="GitHub"
        >
          <GithubIcon className="h-4 w-4" />
          <span className="pointer-events-none absolute -top-9 hidden sm:group-hover:block whitespace-nowrap rounded border border-[#ff2a4b]/40 bg-[#0b0a0e]/95 px-2 py-0.5 font-mono text-[10px] tracking-wider text-white shadow-lg">
            GITHUB ↗
          </span>
        </motion.a>

        <motion.a
          href={PERSONAL_INFO.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ y: -8, scale: 1.18 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 420, damping: 22 }}
          className="group relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-[#ffb000]/45 bg-[#ffb000]/15 text-[#ffb000] transition-colors hover:bg-[#ffb000] hover:text-[#08070a]"
          aria-label="Resume PDF"
        >
          <FileText className="h-4 w-4" />
          <span className="pointer-events-none absolute -top-9 hidden sm:group-hover:block whitespace-nowrap rounded border border-[#ffb000]/50 bg-[#0b0a0e]/95 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-[#ffb000] shadow-lg">
            RESUME.PDF ↗
          </span>
        </motion.a>
      </div>
    </motion.nav>
  );
}
