"use client";

import React from "react";
import { EDUCATION_DATA, CERTIFICATIONS } from "@/data/portfolioData";
import { MapPin, CheckCircle2, ShieldCheck, Hash } from "lucide-react";
import { CyberWindow, ScrollReveal } from "./CyberWidgets";

export default function EducationSection() {
  return (
    <section id="education" className="py-20 relative border-t border-[#ff2a4b]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Education Column */}
          <div className="lg:col-span-6 space-y-6">
            <ScrollReveal>
              <div>
                <p className="font-mono text-xs tracking-[0.2em] text-[#ffb000]">
                  06 / ACADEMIC FOUNDATION
                </p>
                <h2 className="mt-2 text-3xl font-bold text-slate-100 tracking-tight font-display">
                  Education
                </h2>
              </div>
            </ScrollReveal>

            <div className="space-y-5">
              {EDUCATION_DATA.map((edu, idx) => (
                <ScrollReveal key={idx} delay={idx * 0.06}>
                  <CyberWindow
                    title={`EDU_RECORD_0${idx + 1}`}
                    badge={edu.duration}
                    accent={idx === 0 ? "amber" : "crimson"}
                  >
                    <div className="p-6">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
                        <div>
                          <h3 className="text-lg font-bold text-slate-100 tracking-tight font-display">
                            {edu.institution}
                          </h3>
                          <p className="text-xs font-medium text-slate-300 mt-0.5">
                            {edu.degree}
                          </p>
                        </div>

                        <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-[#ffb000]/15 text-[#ffb000] border border-[#ffb000]/40 self-start sm:self-auto shrink-0">
                          {edu.grade}
                        </span>
                      </div>

                      {edu.details && (
                        <p className="pt-3 text-xs text-slate-400 leading-relaxed font-sans">
                          {edu.details}
                        </p>
                      )}

                      <div className="pt-3 flex items-center gap-2 text-[11px] font-mono text-slate-400">
                        <MapPin className="w-3.5 h-3.5 text-[#ff2a4b]" />
                        <span>{edu.location}</span>
                      </div>
                    </div>
                  </CyberWindow>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div id="certifications" className="lg:col-span-6 space-y-6">
            <ScrollReveal>
              <div>
                <p className="font-mono text-xs tracking-[0.2em] text-[#ffb000]">
                  07 / VERIFIED CREDENTIALS
                </p>
                <h2 className="mt-2 text-3xl font-bold text-slate-100 tracking-tight font-display">
                  Certifications
                </h2>
              </div>
            </ScrollReveal>

            <div className="space-y-4">
              {CERTIFICATIONS.map((cert, idx) => (
                <ScrollReveal key={idx} delay={idx * 0.06}>
                  <CyberWindow
                    title={`CERT_0${idx + 1} // VERIFIED`}
                    badge={cert.badgeText}
                    accent={idx % 2 === 0 ? "crimson" : "amber"}
                  >
                    <div className="p-5 flex flex-col justify-between">
                      <div className="space-y-2.5">
                        <div className="flex items-start gap-3">
                          <div className="p-2 rounded-lg bg-[#ff2a4b]/10 border border-[#ff2a4b]/30 text-[#ff2a4b] shrink-0">
                            <ShieldCheck className="w-4 h-4" />
                          </div>
                          <div>
                            <h3 className="text-base font-bold text-slate-100 tracking-tight font-display">
                              {cert.title}
                            </h3>
                            <p className="text-xs text-[#ffb000]/90 font-mono mt-0.5">
                              {cert.issuer} • {cert.date}
                            </p>
                          </div>
                        </div>

                        <p className="text-xs text-slate-400 leading-relaxed font-sans">
                          {cert.description}
                        </p>

                        {cert.credentialId && (
                          <div className="pt-1 flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-slate-400">
                            <Hash className="w-3 h-3 text-[#ff2a4b]" />
                            <span>CREDENTIAL_ID:</span>
                            <span className="text-slate-200 font-semibold select-all">
                              {cert.credentialId}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="pt-3 border-t border-white/10 mt-3 flex items-center gap-2 text-[11px] font-mono text-[#ffb000] font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#ff2a4b]" />
                        <span>VERIFIED CREDENTIAL</span>
                      </div>
                    </div>
                  </CyberWindow>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
