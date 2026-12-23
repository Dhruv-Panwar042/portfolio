"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Layers } from "lucide-react";
import { PROJECTS, Project } from "@/data/portfolioData";
import { GithubIcon } from "./Icons";
import { CyberWindow, ScrollReveal } from "./CyberWidgets";
import ArchitectureModal from "./ArchitectureModal";

type Category = "ALL" | "AI / RAG" | "VISION" | "FULL-STACK";

const CATEGORIES: Category[] = ["ALL", "AI / RAG", "VISION", "FULL-STACK"];

function getProjectTabCategory(project: Project): Exclude<Category, "ALL"> {
  if (project.id === "visionmind-ai" || project.id === "smart-retail-ai") {
    return "VISION";
  }
  if (project.id === "docuvault-ai" || project.id === "fact-knowledge-layer") {
    return "AI / RAG";
  }
  return "FULL-STACK";
}

export default function ProjectsSection() {
  const [selected, setSelected] = useState<Category>("ALL");
  const [activeProjectForModal, setActiveProjectForModal] = useState<Project | null>(null);

  const filtered =
    selected === "ALL"
      ? PROJECTS
      : PROJECTS.filter((p) => getProjectTabCategory(p) === selected);

  return (
    <section id="projects" className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6">
      <ScrollReveal>
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-[#ffb000]">
              02 / DEPLOYED ARCHITECTURES
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-slate-100 sm:text-4xl">
              Featured <span className="text-gradient-crimson">Systems</span>
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400">
              Engineered with strict guarantees around{" "}
              <span className="text-slate-200 font-medium">concurrency safety</span>,{" "}
              <span className="text-slate-200 font-medium">RAM efficiency</span>, and{" "}
              <span className="text-slate-200 font-medium">latency SLAs</span>.
            </p>
          </div>

          {/* Animated Category Filter Tabs */}
          <div className="inline-flex flex-wrap gap-1 rounded-lg border border-[#ff2a4b]/25 bg-[#100d14] p-1 self-start sm:self-auto">
            {CATEGORIES.map((cat) => {
              const active = selected === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelected(cat)}
                  className={`relative rounded-md px-3 py-1.5 font-mono text-[11px] tracking-wider transition-colors ${
                    active ? "text-[#08070a] font-bold" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-md bg-[#ffb000] shadow-[0_0_16px_rgba(255,176,0,0.45)]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>
      </ScrollReveal>

      <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, idx) => {
            const tabCategory = getProjectTabCategory(project);
            const moduleCode = `MOD_0${idx + 1} // ${tabCategory}`;
            const leadMetric = project.metrics[0]
              ? `${project.metrics[0].label.toUpperCase()}: ${project.metrics[0].value}`
              : project.category.toUpperCase();

            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
              >
                <CyberWindow
                  title={moduleCode}
                  badge={leadMetric}
                  accent={project.featured ? "amber" : "crimson"}
                  className="h-full"
                >
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      {/* Screenshot Preview Strip if available */}
                      {project.screenshots && project.screenshots.length > 0 && (
                        <div className="relative h-44 w-full overflow-hidden border-b border-[#ff2a4b]/20 bg-[#09070c] group">
                          <Image
                            src={project.screenshots[0]}
                            alt={project.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover object-top opacity-80 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-95"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#110f14] via-[#110f14]/45 to-transparent" />
                          {project.featured && (
                            <span className="absolute top-3 right-3 rounded border border-[#ffb000]/50 bg-[#08070a]/85 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-[#ffb000]">
                              ● LIVE DEPLOY
                            </span>
                          )}
                        </div>
                      )}

                      <div className="p-6 pb-4">
                        <div className="mb-2 flex items-center justify-between gap-2 font-mono text-[11px] text-[#ff2a4b]">
                          <span className="inline-flex items-center gap-1.5">
                            <Layers className="h-3.5 w-3.5" />
                            {project.category.toUpperCase()}
                          </span>
                          {!project.screenshots?.length && project.featured && (
                            <span className="text-[#ffb000]">● LIVE DEPLOY</span>
                          )}
                        </div>

                        <h3 className="font-display text-xl font-bold text-slate-100 leading-snug">
                          {project.title}
                        </h3>
                        <p className="mt-1 font-mono text-[11px] text-slate-400">
                          {project.subtitle}
                        </p>

                        <p className="mt-3 text-sm leading-relaxed text-slate-400">
                          {project.description}
                        </p>

                        {/* 3-Column Metrics HUD */}
                        <div className="mt-4 grid grid-cols-3 gap-2 rounded-lg border border-[#ff2a4b]/20 bg-[#09080c]/90 p-2.5 text-center font-mono">
                          {project.metrics.map((m, mIdx) => (
                            <div key={mIdx} className="min-w-0">
                              <div className="truncate text-xs font-bold text-[#ffb000]">
                                {m.value}
                              </div>
                              <div className="truncate text-[9px] uppercase tracking-wider text-slate-400">
                                {m.label}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="p-6 pt-2">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 6).map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-[#ff2a4b]/30 bg-[#ff2a4b]/10 px-2.5 py-0.5 font-mono text-[11px] text-slate-200"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.tags.length > 6 && (
                          <span className="self-center px-1.5 font-mono text-[10px] text-slate-400">
                            +{project.tags.length - 6}
                          </span>
                        )}
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                        <div className="flex flex-wrap items-center gap-4">
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300 transition-colors hover:text-[#ffb000]"
                          >
                            <GithubIcon className="h-4 w-4" />
                            SOURCE_CODE
                          </a>
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 font-mono text-xs text-[#ff2a4b] transition-colors hover:text-[#ffb000]"
                            >
                              <ExternalLink className="h-4 w-4" />
                              LIVE_DEPLOY
                            </a>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => setActiveProjectForModal(project)}
                          className="inline-flex items-center gap-1.5 rounded border border-[#ff2a4b]/35 bg-[#ff2a4b]/10 px-2.5 py-1 font-mono text-[11px] text-slate-200 transition-colors hover:border-[#ffb000] hover:text-[#ffb000]"
                        >
                          <Layers className="h-3 w-3 text-[#ff2a4b]" />
                          ARCHITECTURE
                        </button>
                      </div>
                    </div>
                  </div>
                </CyberWindow>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {activeProjectForModal && (
        <ArchitectureModal
          project={activeProjectForModal}
          onClose={() => setActiveProjectForModal(null)}
        />
      )}
    </section>
  );
}
