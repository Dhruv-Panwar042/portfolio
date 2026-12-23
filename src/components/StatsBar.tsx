"use client";

import React from "react";
import { QUICK_STATS } from "@/data/portfolioData";
import { Code2, Rocket, Cpu, Zap, GraduationCap } from "lucide-react";
import { ScrollReveal } from "./CyberWidgets";

export default function StatsBar() {
  const getIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Code2 className="w-5 h-5 text-[#ffb000]" />;
      case 1:
        return <Rocket className="w-5 h-5 text-[#ff2a4b]" />;
      case 2:
        return <Cpu className="w-5 h-5 text-[#ffb000]" />;
      case 3:
        return <Zap className="w-5 h-5 text-[#ff2a4b]" />;
      case 4:
        return <GraduationCap className="w-5 h-5 text-[#ffb000]" />;
      default:
        return <Code2 className="w-5 h-5 text-[#ffb000]" />;
    }
  };

  return (
    <section className="py-8 border-y border-[#ff2a4b]/20 bg-[#0d0b10]/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-4">
            {QUICK_STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className="cyber-panel flex flex-col items-center text-center p-4 rounded-xl"
              >
                <div className="p-2.5 rounded-lg bg-[#09080c] border border-[#ff2a4b]/25 mb-3">
                  {getIcon(idx)}
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight font-mono">
                  <span className={idx % 2 === 0 ? "text-[#ffb000]" : "text-[#ff2a4b]"}>
                    {stat.value}
                  </span>
                </div>
                <div className="text-xs font-bold text-slate-200 mt-1 font-display">
                  {stat.label}
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5 max-w-[170px] font-mono">
                  {stat.subtext}
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
