"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Terminal, Cpu, Scan, FileText } from "lucide-react";
import { CyberWindow, GlitchText } from "./CyberWidgets";
import { PERSONAL_INFO, DSA_HIGHLIGHTS } from "@/data/portfolioData";

const RAG_LOGS = [
  "[INFO] RAG pipeline online • FastAPI + FAISS + ONNX",
  "[INFO] Local all-MiniLM-L6-v2 embeddings warm (235MB RAM)",
  "[INFO] Vector retrieval verified sub-150ms across PDFs",
  "[INFO] PostgreSQL transactional slot holds • 0 race conflicts",
  "[INFO] Uptime: 99.98% • Active inference session",
];

const DIAL_MODES = [
  {
    label: "DIFFICULTY",
    stat: `${DSA_HIGHLIGHTS.totalSolved} DSA`,
    sub: "LEETCODE • CODEFORCES • C++",
    angle: -35,
  },
  {
    label: "ACADEMICS",
    stat: `${PERSONAL_INFO.cgpaValue} CGPA`,
    sub: "VIT VELLORE • B.TECH CSE (2027)",
    angle: 15,
  },
  { label: "SPEED", stat: "< 300ms", sub: "YOLOv8 NANO + FASTAPI PIPELINES", angle: 65 },
];

const LED_HEIGHTS = [0.65, 0.9, 0.48, 0.82, 0.55, 0.96, 0.72, 0.44, 0.88, 0.62];

export default function Hero() {
  const [activeDial, setActiveDial] = useState(0);
  const [logOffset, setLogOffset] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setLogOffset((prev) => (prev + 1) % RAG_LOGS.length);
    }, 2400);
    return () => clearInterval(id);
  }, []);

  const visibleLogs = [
    RAG_LOGS[logOffset % RAG_LOGS.length],
    RAG_LOGS[(logOffset + 1) % RAG_LOGS.length],
    RAG_LOGS[(logOffset + 2) % RAG_LOGS.length],
  ];

  const currentDial = DIAL_MODES[activeDial];

  return (
    <section
      id="hero"
      className="relative mx-auto w-full max-w-7xl px-4 pt-8 pb-20 sm:px-6 lg:pt-12"
    >
      {/* Subtle Tactical Corner Crosshairs */}
      <div className="pointer-events-none absolute top-4 left-4 h-4 w-4 border-t border-l border-[#ff2a4b]/40" />
      <div className="pointer-events-none absolute top-4 right-4 h-4 w-4 border-t border-r border-[#ff2a4b]/40" />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* LEFT COLUMN: Main Hero OS Window + Floating RAG Terminal */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          <CyberWindow
            title="DHRUV_PANWAR // CORE_SYS.EXE // 01"
            badge="SYSTEM ARCHITECT"
            draggable
            delay={0.05}
          >
            <div className="relative p-6 sm:p-9">
              {/* HUD Inner Corner Brackets */}
              <span className="pointer-events-none absolute top-4 left-4 h-3 w-3 border-t border-l border-[#ff2a4b]/40" />
              <span className="pointer-events-none absolute bottom-4 right-4 h-3 w-3 border-b border-r border-[#ffb000]/40" />

              <p className="mb-3 font-mono text-xs tracking-[0.2em] text-[#ffb000]/90">
                01 / SYSTEM ARCHITECT &amp; RESEARCH
              </p>

              <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl xl:text-[3.5rem]">
                Full-Stack &amp;{" "}
                <span className="block sm:inline">
                  <GlitchText
                    text="AI Systems"
                    className="text-gradient-crimson"
                  />
                </span>{" "}
                Developer.
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Building high-concurrency platforms, low-latency computer vision,
                and production RAG microservices. Final Year B.Tech CSE at{" "}
                <span className="text-slate-100 font-medium">
                  Vellore Institute of Technology (VIT)
                </span>{" "}
                •{" "}
                <span className="font-mono text-[#ffb000] text-xs sm:text-sm">
                  {PERSONAL_INFO.cgpaValue} CGPA
                </span>
                .
              </p>

              {/* Chamfered Cyberpunk CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="#projects"
                  className="btn-cyber-amber inline-flex items-center gap-2 px-5 py-2.5 text-sm font-mono tracking-wide"
                >
                  Explore Lab
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="#skills"
                  className="btn-cyber-crimson inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-mono tracking-wide"
                >
                  View Schematic
                </a>
                <a
                  href={PERSONAL_INFO.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-700/80 bg-[#120f16]/80 px-4 py-2.5 text-xs font-mono tracking-wider text-slate-200 transition-colors hover:border-[#ffb000] hover:text-[#ffb000]"
                >
                  <FileText className="h-3.5 w-3.5 text-[#ff2a4b]" />
                  Resume.pdf
                </a>
              </div>
            </div>
          </CyberWindow>

          {/* Floating RAG Pipeline Monitor Terminal */}
          <CyberWindow
            title="TERM // RAG_PIPELINE_MONITOR.SH"
            badge="98ms AVG"
            draggable
            delay={0.2}
            className="lg:ml-10"
          >
            <div className="p-4 sm:p-5">
              <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-slate-400">
                <span className="flex items-center gap-1.5 text-[#ffb000]">
                  <Terminal className="h-3.5 w-3.5 text-[#ff2a4b]" />
                  Sub-150ms Vector Retrieval • 53% RAM Cut
                </span>
                <span className="text-[#ff2a4b] animate-pulse">● LIVE</span>
              </div>

              {/* Animated SVG Pipeline Flow */}
              <div className="mb-4 rounded-lg border border-[#ff2a4b]/20 bg-[#09080c] p-3 overflow-x-auto">
                <svg
                  viewBox="0 0 540 76"
                  className="w-full min-w-[420px] h-auto"
                  fill="none"
                >
                  <defs>
                    <linearGradient id="ragGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#ffb000" />
                      <stop offset="50%" stopColor="#ff2a4b" />
                      <stop offset="100%" stopColor="#ffb000" />
                    </linearGradient>
                  </defs>

                  {/* Connecting Curves */}
                  <path
                    d="M 55 32 C 105 32, 115 32, 175 32 C 235 32, 245 48, 305 48 C 365 48, 395 28, 475 28"
                    stroke="rgba(255,42,75,0.28)"
                    strokeWidth="2.5"
                  />
                  <path
                    d="M 55 32 C 105 32, 115 32, 175 32 C 235 32, 245 48, 305 48 C 365 48, 395 28, 475 28"
                    stroke="url(#ragGrad)"
                    strokeWidth="2.5"
                    className="animate-packet-flow"
                  />

                  {/* Pipeline Nodes */}
                  {[
                    { cx: 55, cy: 32, label: "CLIENT_REQ", color: "#ffb000" },
                    { cx: 175, cy: 32, label: "FASTAPI_GW", color: "#ff2a4b" },
                    { cx: 305, cy: 48, label: "FAISS_VECTOR", color: "#ffb000" },
                    { cx: 475, cy: 28, label: "LLM_SYNTHESIS", color: "#ff2a4b" },
                  ].map((node) => (
                    <g key={node.label}>
                      <circle
                        cx={node.cx}
                        cy={node.cy}
                        r="11"
                        fill={node.color}
                        fillOpacity="0.18"
                      />
                      <circle cx={node.cx} cy={node.cy} r="5.5" fill={node.color} />
                      <text
                        x={node.cx}
                        y={node.cy + 22}
                        textAnchor="middle"
                        fill="#cbd5e1"
                        fontSize="9"
                        fontFamily="monospace"
                      >
                        {node.label}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>

              {/* Streaming Terminal Logs */}
              <div className="space-y-1 font-mono text-[11px] leading-relaxed">
                {visibleLogs.map((line, i) => (
                  <motion.div
                    key={`${line}-${i}`}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25 }}
                    className="truncate text-slate-300"
                  >
                    <span className="text-[#ffb000]">{line.slice(0, 6)}</span>
                    <span>{line.slice(6)}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </CyberWindow>
        </div>

        {/* RIGHT COLUMN: Interactive DSA Synthesizer + Vision HUD */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          {/* Interactive DSA Cyberdeck Synthesizer */}
          <CyberWindow
            title="CYBERDECK // OP-DSA // ALGO_TELEMETRY"
            badge="INTERACTIVE"
            draggable
            delay={0.12}
            accent="amber"
          >
            <div className="p-5">
              <div className="grid grid-cols-12 gap-4 items-center">
                {/* Main Glowing LED Counter */}
                <div className="col-span-7 rounded-lg border border-[#ff2a4b]/35 bg-[#09080c] p-3.5 shadow-[inset_0_0_24px_rgba(255,42,75,0.12)]">
                  <motion.div
                    key={currentDial.stat}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="font-mono text-2xl sm:text-3xl font-bold tracking-tight"
                  >
                    <span className="text-[#ff2a4b] drop-shadow-[0_0_12px_rgba(255,42,75,0.65)]">
                      {currentDial.stat.split(" ")[0]}
                    </span>{" "}
                    <span className="text-[#ffb000] drop-shadow-[0_0_12px_rgba(255,176,0,0.55)]">
                      {currentDial.stat.split(" ").slice(1).join(" ")}
                    </span>
                  </motion.div>
                  <p className="mt-1 font-mono text-[9px] tracking-wider text-slate-400 truncate">
                    {currentDial.sub}
                  </p>
                </div>

                {/* Animated LED Spectrum Bars */}
                <div className="col-span-5 flex h-[76px] items-end justify-between gap-1 rounded-lg border border-[#ff2a4b]/25 bg-[#09080c] p-2.5">
                  {LED_HEIGHTS.map((h, idx) => (
                    <motion.div
                      key={idx}
                      className="w-full rounded-xs origin-bottom"
                      style={{
                        height: `${h * 100}%`,
                        background:
                          idx % 2 === 0
                            ? "linear-gradient(to top, #ff2a4b, #ffb000)"
                            : "linear-gradient(to top, #b91c1c, #ff2a4b)",
                      }}
                      animate={{
                        scaleY: [0.35, 1, 0.55, 0.9, 0.35],
                      }}
                      transition={{
                        duration: 1.4 + (idx % 4) * 0.25,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: idx * 0.08,
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Clickable Hardware Rotary Dials */}
              <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/5 pt-4">
                <div className="flex items-center gap-4">
                  {DIAL_MODES.map((dial, idx) => {
                    const isActive = activeDial === idx;
                    return (
                      <button
                        key={dial.label}
                        type="button"
                        onClick={() => setActiveDial(idx)}
                        className="group flex flex-col items-center gap-1.5 focus:outline-none"
                      >
                        <motion.div
                          animate={{ rotate: isActive ? dial.angle + 45 : dial.angle }}
                          transition={{ type: "spring", stiffness: 260, damping: 18 }}
                          className={`relative flex h-10 w-10 items-center justify-center rounded-full border-2 transition-colors ${
                            isActive
                              ? "border-[#ffb000] bg-[#1a141b] shadow-[0_0_16px_rgba(255,176,0,0.45)]"
                              : "border-[#ff2a4b]/45 bg-[#120f15] group-hover:border-[#ff2a4b]"
                          }`}
                        >
                          <span
                            className={`absolute top-1.5 h-2.5 w-0.5 rounded-full ${
                              isActive ? "bg-[#ffb000]" : "bg-[#ff2a4b]"
                            }`}
                          />
                        </motion.div>
                        <span
                          className={`font-mono text-[9px] tracking-wider ${
                            isActive ? "text-[#ffb000]" : "text-slate-400"
                          }`}
                        >
                          {dial.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="hidden sm:flex flex-col items-end font-mono text-[9px] text-slate-400">
                  <span className="flex items-center gap-1 text-[#ff2a4b]">
                    <Cpu className="h-3 w-3" /> CLICK DIALS
                  </span>
                  <span>TO CYCLE STATS</span>
                </div>
              </div>
            </div>
          </CyberWindow>

          {/* Tactical Computer Vision Node */}
          <CyberWindow
            title="VISION_NODE_01 // REALTIME_CAM.RAW"
            badge="80 COCO"
            draggable
            delay={0.26}
          >
            <div className="p-4 sm:p-5">
              {/* Animated Targeting Canvas */}
              <div className="relative h-40 w-full overflow-hidden rounded-lg border border-[#ff2a4b]/35 bg-[#09070c]">
                {/* Inner Radar Grid */}
                <div
                  className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(255,42,75,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,42,75,0.25) 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                  }}
                />

                {/* Scanning Laser Bar */}
                <div className="animate-scan-sweep absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#ffb000] to-transparent shadow-[0_0_14px_#ffb000]" />

                {/* Bounding Box 1 */}
                <motion.div
                  animate={{ x: [0, 6, 0], y: [0, -3, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute left-[14%] top-[28%] h-16 w-14 border border-[#ffb000]/80 bg-[#ffb000]/5"
                >
                  <span className="absolute -top-4 left-0 bg-[#ffb000] px-1 font-mono text-[8px] font-bold text-[#08070a]">
                    OBJ 0.96
                  </span>
                </motion.div>

                {/* Center Reticle */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
                    className="h-14 w-14 rounded-full border border-dashed border-[#ff2a4b]/60"
                  />
                  <Scan className="absolute h-5 w-5 text-[#ff2a4b]" />
                </div>

                {/* Bounding Box 2 */}
                <motion.div
                  animate={{ x: [0, -5, 0], y: [0, 4, 0] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute right-[14%] top-[20%] h-22 w-16 border border-[#ff2a4b]/85 bg-[#ff2a4b]/5"
                >
                  <span className="absolute -top-4 right-0 bg-[#ff2a4b] px-1 font-mono text-[8px] font-bold text-white">
                    YOLOv8 0.99
                  </span>
                </motion.div>

                <span className="absolute bottom-2 left-2.5 font-mono text-[9px] text-[#ffb000]/90">
                  TARGET ACQUIRED • 97% PAYLOAD CUT
                </span>
              </div>

              <div className="mt-3.5 flex items-center justify-between">
                <h3 className="font-display text-base font-semibold text-white">
                  VisionMind AI Pipeline
                </h3>
                <span className="font-mono text-[10px] text-[#ff2a4b]">35s → 1.2s</span>
              </div>

              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {["YOLOv8n", "OpenCV", "Gemini Vision", "FastAPI", "ReportLab"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[#ff2a4b]/30 bg-[#ff2a4b]/10 px-2 py-0.5 font-mono text-[10px] text-slate-200"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </CyberWindow>
        </div>
      </div>
    </section>
  );
}
