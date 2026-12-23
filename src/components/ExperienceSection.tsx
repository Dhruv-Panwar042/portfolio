"use client";

import React from "react";
import { EXPERIENCES } from "@/data/portfolioData";
import { Calendar, MapPin, CheckCircle2, Building2 } from "lucide-react";
import { CyberWindow, ScrollReveal } from "./CyberWidgets";

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 relative border-t border-[#ff2a4b]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-12">
            <p className="font-mono text-xs tracking-[0.2em] text-[#ffb000]">
              04 / INDUSTRY TELEMETRY
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-100 tracking-tight font-display">
              Work <span className="text-gradient-crimson">Experience</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-2xl font-sans">
              Enterprise delivery experience across{" "}
              <strong className="text-slate-100 font-semibold">agile software engineering</strong>,
              RESTful API workflows, and production{" "}
              <strong className="text-slate-100 font-semibold">data &amp; ML pipelines</strong>.
            </p>
          </div>
        </ScrollReveal>

        <div className="space-y-6">
          {EXPERIENCES.map((exp, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.08}>
              <CyberWindow
                title={`EXP_LOG_0${idx + 1} // ${exp.company.toUpperCase()}`}
                badge={exp.duration}
                accent={idx === 0 ? "amber" : "crimson"}
              >
                <div className="p-6 sm:p-8">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
                    <div className="flex items-center gap-3">
                      <span className="p-2.5 rounded-lg bg-[#ff2a4b]/10 text-[#ff2a4b] border border-[#ff2a4b]/35">
                        <Building2 className="w-5 h-5" />
                      </span>
                      <div>
                        <h3 className="text-xl font-bold text-slate-100 tracking-tight font-display">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-mono font-semibold text-[#ffb000]">
                          {exp.company}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                      <span className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#09080c] border border-[#ff2a4b]/25 text-slate-300">
                        <Calendar className="w-3.5 h-3.5 text-[#ffb000]" />
                        {exp.duration}
                      </span>
                      <span className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#09080c] border border-[#ff2a4b]/25 text-slate-300">
                        <MapPin className="w-3.5 h-3.5 text-[#ff2a4b]" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="py-6 space-y-3">
                    <h4 className="text-xs uppercase font-mono font-bold tracking-wider text-slate-400">
                      Key Accomplishments &amp; Impact
                    </h4>
                    <ul className="space-y-3">
                      {exp.highlights.map((h, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-xs sm:text-sm text-slate-300 leading-relaxed font-sans"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#ff2a4b] shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Skills Tags */}
                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-400 mr-2">
                      STACK_MODULES:
                    </span>
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 text-xs font-mono rounded border border-[#ff2a4b]/30 bg-[#ff2a4b]/10 text-slate-200"
                      >
                        {skill}
                      </span>
                    ))}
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
