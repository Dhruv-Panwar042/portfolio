"use client";

import React, { useState } from "react";
import { Project } from "@/data/portfolioData";
import {
  X,
  Layers,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  Zap,
  Server,
  Database,
} from "lucide-react";
import { GithubIcon } from "./Icons";

interface ArchitectureModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ArchitectureModal({ project, onClose }: ArchitectureModalProps) {
  const [activeTab, setActiveTab] = useState<"architecture" | "concurrency" | "impact">(
    "architecture"
  );

  if (!project) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#08070a]/80 backdrop-blur-md"
    >
      <div
        className="cyber-panel relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl border-[#ff2a4b]/40 overflow-hidden shadow-[0_24px_70px_rgba(255,42,75,0.25)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#ff2a4b]/25 bg-[#0e0c12]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2 rounded-xl border border-[#ff2a4b]/40 bg-[#ff2a4b]/10 text-[#ff2a4b]">
              <Layers className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-bold text-slate-100 tracking-tight font-display truncate">
                  {project.title}
                </h3>
                <span className="px-2 py-0.5 text-[10px] font-mono rounded border border-[#ffb000]/40 bg-[#ffb000]/10 text-[#ffb000] font-semibold">
                  {project.category.toUpperCase()}
                </span>
              </div>
              <p className="text-xs text-slate-400 font-mono mt-0.5 truncate">
                {project.subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg border border-transparent text-slate-400 hover:border-[#ff2a4b]/40 hover:text-[#ffb000] hover:bg-[#ff2a4b]/10 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 px-6 pt-2 border-b border-[#ff2a4b]/20 bg-[#0b0a0e] text-xs font-mono">
          <button
            type="button"
            onClick={() => setActiveTab("architecture")}
            className={`px-3.5 py-2.5 border-b-2 font-bold transition-colors ${
              activeTab === "architecture"
                ? "border-[#ffb000] text-[#ffb000]"
                : "border-transparent text-slate-400 hover:text-slate-100"
            }`}
          >
            System Pipeline &amp; Design
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("concurrency")}
            className={`px-3.5 py-2.5 border-b-2 font-bold transition-colors ${
              activeTab === "concurrency"
                ? "border-[#ffb000] text-[#ffb000]"
                : "border-transparent text-slate-400 hover:text-slate-100"
            }`}
          >
            Key Engineering Decisions
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("impact")}
            className={`px-3.5 py-2.5 border-b-2 font-bold transition-colors ${
              activeTab === "impact"
                ? "border-[#ffb000] text-[#ffb000]"
                : "border-transparent text-slate-400 hover:text-slate-100"
            }`}
          >
            Metrics &amp; Benchmarks
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm text-slate-300 bg-[#0c0a10]/95">
          {/* Tab 1: Architecture Pipeline */}
          {activeTab === "architecture" && (
            <div className="space-y-6">
              <div className="p-4 rounded-xl bg-[#08070a] border border-[#ff2a4b]/25 font-mono text-xs">
                <div className="text-[#ffb000] uppercase tracking-wider text-[11px] font-bold mb-3 flex items-center gap-2">
                  <Server className="w-4 h-4 text-[#ff2a4b]" />
                  <span>Component Flow &amp; Data Pipeline</span>
                </div>

                {project.id === "healthcare-manager" && (
                  <div className="space-y-2.5 text-slate-300">
                    <div className="p-3 rounded-lg bg-[#120f17] border border-[#ff2a4b]/20">
                      <strong className="text-[#ffb000]">1. Client Tier:</strong> Patient/Doctor/Admin Portals (React + Vite + Tailwind CSS) with JWT auth and real-time appointment slot state.
                    </div>
                    <div className="p-3 rounded-lg bg-[#120f17] border border-[#ff2a4b]/20">
                      <strong className="text-[#ffb000]">2. Concurrency Engine:</strong> Express API + PostgreSQL (Prisma). Implements atomic slot holds with TTL timestamp expiration, preventing double bookings under high concurrent traffic.
                    </div>
                    <div className="p-3 rounded-lg bg-[#120f17] border border-[#ff2a4b]/20">
                      <strong className="text-[#ffb000]">3. AI Triage Pipeline:</strong> Groq LLM evaluates patient symptom descriptions during slot confirmation; outputs physician pre-visit summary and patient plain-language care plan.
                    </div>
                    <div className="p-3 rounded-lg bg-[#120f17] border border-[#ff2a4b]/20">
                      <strong className="text-[#ffb000]">4. Async Workers:</strong> node-cron orchestrator handling hold auto-expiry, Google Calendar OAuth event synchronization, and Nodemailer SMTP retries.
                    </div>
                  </div>
                )}

                {project.id === "docuvault-ai" && (
                  <div className="space-y-2.5 text-slate-300">
                    <div className="p-3 rounded-lg bg-[#120f17] border border-[#ff2a4b]/20">
                      <strong className="text-[#ffb000]">1. Zero-Disk Ingestion:</strong> Multi-PDF uploads parsed directly in RAM via{" "}
                      <code className="text-[#ffb000] bg-[#08070a] px-1 py-0.5 rounded">io.BytesIO</code> with pypdf, eliminating filesystem locks and temporary storage overhead.
                    </div>
                    <div className="p-3 rounded-lg bg-[#120f17] border border-[#ff2a4b]/20">
                      <strong className="text-[#ffb000]">2. Local ONNX Inference:</strong> FastEmbed running{" "}
                      <code className="text-[#ffb000] bg-[#08070a] px-1 py-0.5 rounded">all-MiniLM-L6-v2</code> on CPU. Generates 384-dimensional dense embeddings without external API costs or rate limit bottlenecks.
                    </div>
                    <div className="p-3 rounded-lg bg-[#120f17] border border-[#ff2a4b]/20">
                      <strong className="text-[#ffb000]">3. Memory-Optimized FAISS:</strong> Slashed peak vector indexing RAM by 53% (~235MB vs. ~500MB with PyTorch), fitting comfortably in cloud free-tier 512MB RAM containers.
                    </div>
                    <div className="p-3 rounded-lg bg-[#120f17] border border-[#ff2a4b]/20">
                      <strong className="text-[#ffb000]">4. Resilient LLM Routing:</strong> Gemini 2.5 Flash with fallback cascading (Flash Lite -&gt; Flash Latest) to handle HTTP 429 rate limits gracefully + ReportLab PDF brief export.
                    </div>
                  </div>
                )}

                {project.id === "visionmind-ai" && (
                  <div className="space-y-2.5 text-slate-300">
                    <div className="p-3 rounded-lg bg-[#120f17] border border-[#ff2a4b]/20">
                      <strong className="text-[#ffb000]">1. Client Downscale Engine:</strong> Browser-side HTML5 canvas downscaling slashes raw ~4MB images to ~120KB (97% payload cut), cutting cloud latency from 35s to 1.2s on 0.5 vCPU hosts.
                    </div>
                    <div className="p-3 rounded-lg bg-[#120f17] border border-[#ff2a4b]/20">
                      <strong className="text-[#ffb000]">2. Ultralytics YOLOv8n:</strong> Sub-300ms CPU inference across 80 object classes at 640x640 resolution with OpenCV annotation bounding boxes.
                    </div>
                    <div className="p-3 rounded-lg bg-[#120f17] border border-[#ff2a4b]/20">
                      <strong className="text-[#ffb000]">3. Multimodal Reasoning:</strong> Gemini Vision API interpreting scene context, spatial relationships, and automated object counting.
                    </div>
                    <div className="p-3 rounded-lg bg-[#120f17] border border-[#ff2a4b]/20">
                      <strong className="text-[#ffb000]">4. Automated Audits:</strong> Programmatic multi-page ReportLab PDF generation streaming forensic inspection briefs in under 600ms.
                    </div>
                  </div>
                )}

                {project.id !== "healthcare-manager" &&
                  project.id !== "docuvault-ai" &&
                  project.id !== "visionmind-ai" && (
                    <div className="space-y-2">
                      {project.architecturePoints.map((pt, i) => (
                        <div key={i} className="p-2.5 rounded-lg bg-[#120f17] border border-[#ff2a4b]/20">
                          {pt}
                        </div>
                      ))}
                    </div>
                  )}
              </div>

              {/* Core Features List */}
              <div>
                <h4 className="text-xs uppercase font-mono font-bold tracking-wider text-slate-400 mb-3">
                  Key Technical Features
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {project.keyFeatures.map((feat, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-[#120f17] border border-[#ff2a4b]/20 flex items-start gap-2.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#ff2a4b] shrink-0 mt-0.5" />
                      <span className="text-xs text-slate-300 leading-relaxed">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Concurrency & Engineering Decisions */}
          {activeTab === "concurrency" && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[#120f17] border border-[#ff2a4b]/25 space-y-3">
                <h4 className="text-sm font-bold text-slate-100 flex items-center gap-2 font-display">
                  <ShieldCheck className="w-4 h-4 text-[#ffb000]" />
                  Engineering Rationale &amp; Trade-offs
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {project.longDescription}
                </p>
              </div>

              <div className="space-y-2">
                <h5 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                  Architectural Pillars
                </h5>
                {project.architecturePoints.map((point, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-[#120f17] border border-[#ff2a4b]/20 text-xs text-slate-300 flex items-start gap-2.5"
                  >
                    <Zap className="w-4 h-4 text-[#ffb000] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: Metrics & Impact */}
          {activeTab === "impact" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {project.metrics.map((m, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-[#120f17] border border-[#ff2a4b]/25 text-center"
                  >
                    <div className="text-xl sm:text-2xl font-bold font-mono text-[#ffb000]">
                      {m.value}
                    </div>
                    <div className="text-xs font-semibold text-slate-400 mt-1">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-[#120f17] border border-[#ff2a4b]/20 space-y-2 text-xs text-slate-300">
                <p className="font-bold text-slate-100 font-mono">STACK &amp; DEPENDENCIES:</p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded border border-[#ff2a4b]/30 bg-[#ff2a4b]/10 text-slate-200 font-mono text-[11px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer with Actions */}
        <div className="px-6 py-4 border-t border-[#ff2a4b]/25 bg-[#0e0c12] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cyber-amber inline-flex items-center gap-1.5 px-4 py-2 text-xs font-mono"
              >
                <span>LIVE_DEMO</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {project.apiUrl && (
              <a
                href={project.apiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cyber-crimson inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-mono font-bold"
              >
                <Database className="w-3.5 h-3.5" />
                <span>API_DOCS</span>
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-slate-700 bg-[#141118] hover:border-[#ffb000] text-slate-200 hover:text-[#ffb000] text-xs font-mono font-bold transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>SOURCE_REPO</span>
            </a>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-md border border-slate-700 bg-[#16121b] hover:border-[#ff2a4b] text-slate-300 hover:text-white text-xs font-mono font-bold transition-colors"
          >
            CLOSE_WINDOW
          </button>
        </div>
      </div>
    </div>
  );
}
