"use client";

import React from "react";
import { SKILL_CATEGORIES } from "@/data/portfolioData";
import { Code, Server, Cpu, Wrench } from "lucide-react";
import { CyberWindow, ScrollReveal } from "./CyberWidgets";

export default function SkillsSection() {
  const getCategoryIcon = (category: string) => {
    if (category.includes("Languages")) return <Code className="w-4 h-4 text-[#ffb000]" />;
    if (category.includes("Backend")) return <Server className="w-4 h-4 text-[#ff2a4b]" />;
    if (category.includes("AI")) return <Cpu className="w-4 h-4 text-[#ffb000]" />;
    return <Wrench className="w-4 h-4 text-[#ff2a4b]" />;
  };

  return (
    <section id="skills" className="py-20 border-t border-[#ff2a4b]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-12">
            <p className="font-mono text-xs tracking-[0.2em] text-[#ffb000]">
              05 / HARDWARE &amp; SOFTWARE SCHEMATIC
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-100 tracking-tight font-display">
              Skills &amp; <span className="text-gradient-crimson">Tech Matrix</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-2xl font-sans">
              A balanced engineering toolkit combining low-level systems efficiency with modern
              full-stack and applied AI architectures.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILL_CATEGORIES.map((catGroup, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.06} className="h-full">
              <CyberWindow
                title={`SYS_SKILL_0${idx + 1}`}
                badge="VERIFIED"
                accent={idx % 2 === 0 ? "amber" : "crimson"}
                className="h-full"
              >
                <div className="p-5 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center gap-2.5 pb-4 border-b border-white/10 mb-4">
                      <div className="p-2 rounded-lg bg-[#09080c] border border-[#ff2a4b]/30">
                        {getCategoryIcon(catGroup.category)}
                      </div>
                      <h3 className="text-sm font-bold text-slate-100 tracking-tight font-display">
                        {catGroup.category}
                      </h3>
                    </div>

                    <div className="space-y-2">
                      {catGroup.skills.map((skill, sIdx) => (
                        <div
                          key={sIdx}
                          className="p-2.5 rounded-lg bg-[#09080c]/90 border border-[#ff2a4b]/20 flex items-center justify-between gap-2"
                        >
                          <span className="text-xs font-medium text-slate-200 truncate">
                            {skill.name}
                          </span>
                          <span
                            className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded shrink-0 ${
                              skill.level === "Advanced"
                                ? "bg-[#ffb000]/15 text-[#ffb000] border border-[#ffb000]/40"
                                : skill.level === "Proficient"
                                ? "bg-[#ff2a4b]/15 text-[#ff5973] border border-[#ff2a4b]/35"
                                : "bg-slate-800 text-slate-300 border border-slate-700"
                            }`}
                          >
                            {skill.level}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 mt-4 text-[10px] font-mono text-slate-400 flex items-center justify-between">
                    <span>STATUS: PRODUCTION_TESTED</span>
                    <span className="text-[#ffb000]">● OK</span>
                  </div>
                </div>
              </CyberWindow>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
