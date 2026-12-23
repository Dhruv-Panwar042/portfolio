"use client";

import React, { useEffect, useState } from "react";
import { Menu, X, Wifi, Activity } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { PERSONAL_INFO } from "@/data/portfolioData";

const NAV_LINKS = [
  { label: "PROJECTS", href: "#projects" },
  { label: "DSA", href: "#dsa" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "SKILLS", href: "#skills" },
  { label: "CONTACT", href: "#contact" },
];

export default function Navbar() {
  const [time, setTime] = useState("--:--:--");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-IN", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };
    const initTimeout = setTimeout(updateClock, 0);
    const id = setInterval(updateClock, 1000);
    return () => {
      clearTimeout(initTimeout);
      clearInterval(id);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#ff2a4b]/20 bg-[#08070a]/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Left: OS Brand + Availability Pill */}
        <div className="flex items-center gap-3">
          <a
            href="#hero"
            className="font-mono text-sm font-bold tracking-widest text-white flex items-center gap-2"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-[#ff2a4b] shadow-[0_0_10px_#ff2a4b] animate-pulse" />
            DHRUV.OS
          </a>
          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#ffb000] px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-[#08070a] shadow-[0_0_14px_rgba(255,176,0,0.45)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#08070a]" />
            VIT CSE • AVAILABLE
          </span>
        </div>

        {/* Center: Nav Links */}
        <nav className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs tracking-widest text-slate-400 transition-colors hover:text-[#ffb000]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Telemetry Readout */}
        <div className="hidden lg:flex items-center gap-4 font-mono text-[11px] text-slate-400">
          <span className="flex items-center gap-1.5 text-[#ffb000]/90">
            <Activity className="h-3.5 w-3.5 text-[#ff2a4b]" />
            SYS_STATUS: 99.9%
          </span>
          <span className="text-slate-600">•</span>
          <span className="text-slate-300">RAG_ACTIVE</span>
          <Wifi className="h-3.5 w-3.5 text-slate-400" />
          <span className="rounded border border-[#ff2a4b]/25 bg-[#141118] px-2 py-0.5 text-slate-200 tabular-nums">
            [{time}]
          </span>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="md:hidden rounded-lg border border-[#ff2a4b]/30 p-2 text-slate-200 hover:border-[#ffb000] hover:text-[#ffb000]"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-[#ff2a4b]/20 bg-[#0c0a0f]/95 md:hidden"
          >
            <div className="flex flex-col gap-3 px-6 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-mono text-xs tracking-widest text-slate-300 hover:text-[#ffb000]"
                >
                  {`// ${link.label}`}
                </a>
              ))}
              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="font-mono text-xs tracking-widest text-[#ffb000]"
              >
                {`// RESUME.PDF`}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
