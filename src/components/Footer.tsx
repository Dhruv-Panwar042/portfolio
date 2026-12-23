"use client";

import React from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { ArrowUp, Code2, Mail, FileText } from "lucide-react";
import { LinkedinIcon, GithubIcon } from "./Icons";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-12 bg-[#08070a]/90 border-t border-[#ff2a4b]/20 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div className="flex flex-col items-center md:items-start space-y-1">
            <span className="text-base font-bold text-slate-100 tracking-tight font-display">
              {PERSONAL_INFO.name}
            </span>
            <span className="text-slate-400 font-sans">
              B.Tech Computer Science Engineering • Vellore Institute of Technology (VIT &apos;27)
            </span>
          </div>

          <div className="flex items-center gap-2.5 text-slate-400">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg border border-transparent hover:border-[#ff2a4b]/40 hover:text-[#ffb000] hover:bg-[#ff2a4b]/10 transition-all"
              aria-label="GitHub"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg border border-transparent hover:border-[#ff2a4b]/40 hover:text-[#ffb000] hover:bg-[#ff2a4b]/10 transition-all"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg border border-transparent hover:border-[#ff2a4b]/40 hover:text-[#ffb000] hover:bg-[#ff2a4b]/10 transition-all"
              aria-label="LeetCode"
            >
              <Code2 className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="p-2 rounded-lg border border-transparent hover:border-[#ff2a4b]/40 hover:text-[#ffb000] hover:bg-[#ff2a4b]/10 transition-all"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg border border-transparent hover:border-[#ff2a4b]/40 hover:text-[#ffb000] hover:bg-[#ff2a4b]/10 transition-all"
              aria-label="Resume"
            >
              <FileText className="w-4 h-4" />
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="btn-cyber-crimson flex items-center gap-1.5 px-3.5 py-1.5 rounded-md font-mono text-xs font-semibold"
          >
            <span>BACK_TO_TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="pt-8 flex items-center justify-center text-[11px] font-medium">
          <span className="text-[#ffb000] font-mono font-bold flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#ff2a4b] shadow-[0_0_8px_#ff2a4b] animate-pulse" />
            <span>STATUS: PLACEMENT_READY &amp; DEPLOYMENTS_ONLINE</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
