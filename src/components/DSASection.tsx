"use client";

import React from "react";
import { DSA_HIGHLIGHTS } from "@/data/portfolioData";
import {
  Code2,
  ExternalLink,
  Trophy,
  CheckCircle2,
  Flame,
  Cpu,
} from "lucide-react";
import { CyberWindow, ScrollReveal } from "./CyberWidgets";
import CyberConsole from "./CyberConsole";

export default function DSASection() {
  const leetCodeStat = DSA_HIGHLIGHTS.platforms[0];
  const codeforcesStat = DSA_HIGHLIGHTS.platforms[1];

  return (
    <section id="dsa" className="py-20 relative border-t border-[#ff2a4b]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          {/* Section Heading */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-mono text-xs tracking-[0.2em] text-[#ffb000]">
                03 / COMPETITIVE CORE
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-100 tracking-tight font-display">
                Data Structures &amp;{" "}
                <span className="text-gradient-crimson">Algorithms</span>
              </h2>
              <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-2xl font-sans">
                Rigorous foundation in low-level algorithmic efficiency, asymptotic complexity
                analysis, and memory bounds in{" "}
                <strong className="text-slate-100 font-semibold">C++ (STL)</strong> and{" "}
                <strong className="text-slate-100 font-semibold">Python</strong>.
              </p>
            </div>

            <div className="cyber-panel inline-flex items-center gap-3 px-4 py-2.5 rounded-xl text-slate-100 font-mono text-sm self-start md:self-auto">
              <Flame className="w-4 h-4 text-[#ffb000]" />
              <span>
                <strong className="text-[#ff2a4b]">{DSA_HIGHLIGHTS.totalSolved} Problems</strong>{" "}
                Solved Across Platforms
              </span>
            </div>
          </div>
        </ScrollReveal>

        {/* Platform Cards */}
        <ScrollReveal delay={0.08}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {/* LeetCode Card */}
            <CyberWindow title="ALGO_NODE // LEETCODE" badge={leetCodeStat.solved} accent="amber">
              <div className="p-6 flex flex-col justify-between h-full">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#ffb000]/10 flex items-center justify-center text-[#ffb000] border border-[#ffb000]/30">
                        <Code2 className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-100 text-base font-display">
                          {leetCodeStat.name}
                        </h3>
                        <p className="text-xs text-slate-400 font-mono">@DhruvPanwar</p>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 text-xs font-mono font-bold rounded bg-[#ffb000]/15 text-[#ffb000] border border-[#ffb000]/35">
                      {leetCodeStat.solved} Solved
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed font-sans">
                    Focus areas: {leetCodeStat.focus}. Deep fluency in sliding windows, monotonic
                    binary search, graph shortest paths, and dynamic programming.
                  </p>
                </div>

                <div className="pt-5 border-t border-white/10 mt-6">
                  <a
                    href={leetCodeStat.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-cyber-amber w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-mono tracking-wide"
                  >
                    <span>OPEN LEETCODE</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </CyberWindow>

            {/* Codeforces Card */}
            <CyberWindow title="ALGO_NODE // CODEFORCES" badge={codeforcesStat.solved}>
              <div className="p-6 flex flex-col justify-between h-full">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#ff2a4b]/10 flex items-center justify-center text-[#ff2a4b] border border-[#ff2a4b]/30">
                        <Trophy className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-100 text-base font-display">
                          {codeforcesStat.name}
                        </h3>
                        <p className="text-xs text-slate-400 font-mono">@dhruvspanwar12</p>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 text-xs font-mono font-bold rounded bg-[#ff2a4b]/15 text-[#ff5973] border border-[#ff2a4b]/35">
                      {codeforcesStat.solved} Solved
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed font-sans">
                    Regular participation in timed algorithmic rounds emphasizing rapid correctness
                    and edge-case resilience.
                  </p>
                </div>

                <div className="pt-5 border-t border-white/10 mt-6">
                  <a
                    href={codeforcesStat.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-cyber-crimson w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-xs font-mono font-bold tracking-wide"
                  >
                    <span>OPEN CODEFORCES</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </CyberWindow>

            {/* Core Foundations Card */}
            <CyberWindow title="ALGO_NODE // STL_PATTERNS" badge="C++20">
              <div className="p-6 flex flex-col justify-between h-full">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#ff2a4b]/10 flex items-center justify-center text-[#ffb000] border border-[#ff2a4b]/30">
                      <Cpu className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-100 text-base font-display">
                        Core Focus Areas
                      </h3>
                      <p className="text-xs text-slate-400 font-mono">C++ STL &amp; Complexity</p>
                    </div>
                  </div>

                  <ul className="space-y-2.5 text-xs text-slate-300">
                    {DSA_HIGHLIGHTS.coreConcepts.slice(0, 3).map((c) => (
                      <li key={c.title} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#ff2a4b] shrink-0 mt-0.5" />
                        <span>
                          <strong className="text-slate-100">{c.title}:</strong> {c.desc}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-white/10 mt-6 flex items-center justify-between text-xs text-slate-400 font-mono">
                  <span>Primary: C++20 / C++17</span>
                  <span className="text-[#ffb000] font-bold">Optimal O(N log N)</span>
                </div>
              </div>
            </CyberWindow>
          </div>
        </ScrollReveal>

        {/* Interactive DHRUV.OS Terminal Console */}
        <ScrollReveal delay={0.14}>
          <CyberConsole />
        </ScrollReveal>
      </div>
    </section>
  );
}
