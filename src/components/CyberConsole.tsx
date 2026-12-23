"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Terminal,
  Play,
  RotateCcw,
  Copy,
  Check,
  CheckCircle2,
  ChevronRight,
  FileText,
} from "lucide-react";
import {
  PERSONAL_INFO,
  QUICK_STATS,
  DSA_HIGHLIGHTS,
  CERTIFICATIONS,
  PROJECTS,
} from "@/data/portfolioData";
import { CyberWindow } from "./CyberWidgets";

type ConsoleTab = "profile" | "shell" | "tests";

interface ShellEntry {
  id: number;
  kind: "cmd" | "info" | "accent" | "success" | "warn";
  text: string;
}

const QUICK_COMMANDS = ["whoami", "run-tests", "dsa", "projects", "certs", "help", "clear"];

const TEST_STEPS: { delayMs: number; kind: ShellEntry["kind"]; text: string }[] = [
  {
    delayMs: 320,
    kind: "success",
    text: "✓ [PASS] Concurrency: PostgreSQL slot hold locks verified (0 race conflicts / 100 concurrent holds)",
  },
  {
    delayMs: 740,
    kind: "success",
    text: "✓ [PASS] Memory: FastEmbed local ONNX CPU inference verified at ~235MB peak RAM (53% reduction)",
  },
  {
    delayMs: 1160,
    kind: "success",
    text: "✓ [PASS] Latency: Client HTML5 canvas downscaling slashes payload by 97% (~4MB -> ~120KB)",
  },
  {
    delayMs: 1580,
    kind: "success",
    text: `✓ [PASS] Algorithmic Core: ${DSA_HIGHLIGHTS.totalSolved} DSA solutions verified across LeetCode & Codeforces`,
  },
  {
    delayMs: 1920,
    kind: "accent",
    text: `✓ [ALL GREEN] Systems verified (${PERSONAL_INFO.cgpaValue} CGPA @ VIT). Candidate is deployment-ready.`,
  },
];

export default function CyberConsole() {
  const [activeTab, setActiveTab] = useState<ConsoleTab>("profile");
  const [copiedJson, setCopiedJson] = useState(false);
  const [runningTests, setRunningTests] = useState(false);
  const [testLogs, setTestLogs] = useState<ShellEntry[]>([]);
  const [commandInput, setCommandInput] = useState("");
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [shellLogs, setShellLogs] = useState<ShellEntry[]>([
    {
      id: 1,
      kind: "accent",
      text: "DHRUV.OS Kernel Console v4.2 — Type a command or click a shortcut pill below.",
    },
    {
      id: 2,
      kind: "info",
      text: `Loaded profile: ${PERSONAL_INFO.name} • ${PERSONAL_INFO.cgpaValue} CGPA • ${DSA_HIGHLIGHTS.totalSolved} DSA`,
    },
  ]);

  const timersRef = useRef<number[]>([]);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const entryCounterRef = useRef(10);

  const nextId = () => {
    entryCounterRef.current += 1;
    return entryCounterRef.current;
  };

  const clearScheduledTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearScheduledTimers();
  }, [clearScheduledTimers]);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [shellLogs, testLogs, activeTab]);

  const runDiagnostics = useCallback(() => {
    clearScheduledTimers();
    setActiveTab("tests");
    setRunningTests(true);
    setTestLogs([
      { id: nextId(), kind: "info", text: "Initializing diagnostic runner v3.2.0..." },
      {
        id: nextId(),
        kind: "accent",
        text: `Target: ${PERSONAL_INFO.name} Full-Stack & AI Systems Suite`,
      },
    ]);

    TEST_STEPS.forEach((step, idx) => {
      const tid = window.setTimeout(() => {
        setTestLogs((prev) => [...prev, { id: nextId(), kind: step.kind, text: step.text }]);
        if (idx === TEST_STEPS.length - 1) {
          setRunningTests(false);
        }
      }, step.delayMs);
      timersRef.current.push(tid);
    });
  }, [clearScheduledTimers]);

  const copyJsonProfile = () => {
    const payload = {
      name: PERSONAL_INFO.name,
      education: `B.Tech CSE @ VIT (${PERSONAL_INFO.cgpaValue} CGPA)`,
      status: PERSONAL_INFO.status,
      targetRoles: ["Full-Stack SDE", "Backend Engineer", "AI Systems Developer"],
      dsaSolved: `${DSA_HIGHLIGHTS.totalSolved} (LeetCode & Codeforces)`,
      keyMetrics: QUICK_STATS.map((s) => `${s.label}: ${s.value}`),
      certifications: CERTIFICATIONS.map((c) => c.title),
      links: {
        portfolio: "https://dhruvpanwar.vercel.app/",
        github: PERSONAL_INFO.github,
        linkedin: PERSONAL_INFO.linkedin,
        leetcode: PERSONAL_INFO.leetcode,
        resume: `https://dhruvpanwar.vercel.app${PERSONAL_INFO.resumeUrl}`,
      },
    };

    navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
    setCopiedJson(true);
    window.setTimeout(() => setCopiedJson(false), 2400);
  };

  const executeCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    const normalized = trimmed.toLowerCase();
    setCmdHistory((prev) => [trimmed, ...prev].slice(0, 20));
    setHistoryIdx(-1);
    setCommandInput("");

    if (normalized === "clear") {
      setShellLogs([]);
      setActiveTab("shell");
      return;
    }

    if (normalized === "run-tests" || normalized === "test") {
      runDiagnostics();
      return;
    }

    setActiveTab("shell");

    const appendEntries = (entries: { kind: ShellEntry["kind"]; text: string }[]) => {
      setShellLogs((prev) => [
        ...prev,
        { id: nextId(), kind: "cmd", text: `dhruv@os:~$ ${trimmed}` },
        ...entries.map((e) => ({ id: nextId(), ...e })),
      ]);
    };

    switch (normalized) {
      case "help":
        appendEntries([
          {
            kind: "accent",
            text: "Available commands: whoami, run-tests, dsa, projects, certs, resume, clear",
          },
        ]);
        break;
      case "whoami":
        appendEntries([
          {
            kind: "success",
            text: `${PERSONAL_INFO.name} — ${PERSONAL_INFO.role}`,
          },
          {
            kind: "info",
            text: `Education: ${PERSONAL_INFO.degree} @ ${PERSONAL_INFO.college} (CGPA: ${PERSONAL_INFO.cgpa})`,
          },
          {
            kind: "info",
            text: `Experience: AI/ML & Software Engineering Intern @ MPOnline Limited (TCS JV)`,
          },
          { kind: "accent", text: `Status: ${PERSONAL_INFO.status}` },
        ]);
        break;
      case "dsa":
      case "metrics":
        appendEntries([
          {
            kind: "success",
            text: `Total Algorithmic Solved: ${DSA_HIGHLIGHTS.totalSolved} problems across platforms`,
          },
          ...DSA_HIGHLIGHTS.platforms.map((p) => ({
            kind: "info" as const,
            text: `• ${p.name}: ${p.solved} (${p.focus})`,
          })),
          ...QUICK_STATS.map((s) => ({
            kind: "accent" as const,
            text: `• ${s.label}: ${s.value} — ${s.subtext}`,
          })),
        ]);
        break;
      case "projects":
        appendEntries(
          PROJECTS.slice(0, 4).map((proj, idx) => ({
            kind: proj.liveUrl ? ("success" as const) : ("info" as const),
            text: `[0${idx + 1}] ${proj.title} :: ${proj.liveUrl ?? proj.githubUrl}`,
          }))
        );
        break;
      case "certs":
        appendEntries(
          CERTIFICATIONS.map((c) => ({
            kind: "info" as const,
            text: `✓ ${c.title} (${c.issuer}, ${c.date})`,
          }))
        );
        break;
      case "resume":
        appendEntries([
          {
            kind: "accent",
            text: `Resume PDF ready at: https://dhruvpanwar.vercel.app${PERSONAL_INFO.resumeUrl}`,
          },
        ]);
        break;
      default:
        appendEntries([
          {
            kind: "warn",
            text: `Unknown command "${trimmed}". Try: whoami, run-tests, dsa, projects, certs, resume, help`,
          },
        ]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const next = Math.min(historyIdx + 1, cmdHistory.length - 1);
      setHistoryIdx(next);
      setCommandInput(cmdHistory[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setCommandInput("");
      } else {
        const next = historyIdx - 1;
        setHistoryIdx(next);
        setCommandInput(cmdHistory[next]);
      }
    }
  };

  return (
    <CyberWindow
      title="TERM // DHRUV_OS_CONSOLE.SH"
      badge="INTERACTIVE SHELL"
      accent="crimson"
    >
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between px-5 py-3.5 bg-[#0d0b10] border-b border-[#ff2a4b]/20 gap-3">
        <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
          <Terminal className="w-4 h-4 text-[#ff2a4b]" />
          <span className="font-bold text-slate-100">DHRUV.OS Console</span>
        </div>

        {/* Mode Switch Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#08070a] border border-[#ff2a4b]/25 text-xs font-mono">
            {(
              [
                { id: "profile", label: "engineer_profile.ts" },
                { id: "shell", label: "command_shell" },
                { id: "tests", label: "diagnostics" },
              ] as const
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    if (tab.id === "tests" && testLogs.length === 0) {
                      runDiagnostics();
                    } else {
                      setActiveTab(tab.id);
                    }
                  }}
                  className={`relative px-2.5 py-1 rounded transition-colors ${
                    active ? "text-[#08070a] font-bold" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="dsaConsoleTab"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded bg-[#ffb000]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={runDiagnostics}
            disabled={runningTests}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#ff2a4b]/40 bg-[#ff2a4b]/10 hover:border-[#ffb000] text-slate-200 hover:text-[#ffb000] text-xs font-mono font-semibold transition-colors disabled:opacity-60"
          >
            {runningTests ? (
              <RotateCcw className="w-3.5 h-3.5 animate-spin text-[#ffb000]" />
            ) : (
              <Play className="w-3.5 h-3.5 text-[#ffb000]" />
            )}
            <span>{runningTests ? "Running..." : "Run Tests"}</span>
          </button>

          <button
            type="button"
            onClick={copyJsonProfile}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#ff2a4b]/30 bg-[#120f16] hover:border-[#ffb000] text-slate-300 hover:text-[#ffb000] text-xs font-mono transition-colors"
            title="Copy structured JSON profile"
          >
            {copiedJson ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#ffb000]" />
                <span className="text-[#ffb000] font-bold">JSON Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Copy JSON</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Console Viewport */}
      <div
        ref={scrollContainerRef}
        className="p-5 sm:p-6 bg-[#08070a]/95 min-h-[300px] max-h-[360px] overflow-y-auto font-mono text-xs leading-relaxed"
      >
        {activeTab === "profile" && (
          <div className="space-y-1 text-slate-300">
            <div>
              <span className="text-[#ff2a4b] font-semibold">export const</span>{" "}
              <span className="text-[#ffb000]">candidate</span> = &#123;
            </div>
            <div className="pl-4 sm:pl-6 space-y-1">
              <p>
                <span className="text-[#ff5973]">name:</span>{" "}
                <span className="text-emerald-300">&quot;{PERSONAL_INFO.name}&quot;</span>,
              </p>
              <p>
                <span className="text-[#ff5973]">education:</span>{" "}
                <span className="text-emerald-300">
                  &quot;B.Tech CSE @ VIT ({PERSONAL_INFO.cgpaValue} CGPA)&quot;
                </span>
                ,
              </p>
              <p>
                <span className="text-[#ff5973]">targetRoles:</span> [
                <span className="text-[#ffb000]">&quot;Full-Stack SDE&quot;</span>,{" "}
                <span className="text-[#ffb000]">&quot;Backend Engineer&quot;</span>,{" "}
                <span className="text-[#ffb000]">&quot;AI Systems Developer&quot;</span>
                ],
              </p>
              <p>
                <span className="text-[#ff5973]">dsaSolved:</span>{" "}
                <span className="text-[#ffb000] font-bold">{DSA_HIGHLIGHTS.solvedCount}</span>,{" "}
                <span className="text-slate-500">
                  {`// ${DSA_HIGHLIGHTS.totalSolved} across LeetCode & Codeforces`}
                </span>
              </p>
              <p>
                <span className="text-[#ff5973]">engineeringWins:</span> &#123;
              </p>
              <div className="pl-4 sm:pl-6 space-y-0.5 text-slate-300">
                <p>
                  <span className="text-slate-400">concurrency:</span>{" "}
                  <span className="text-emerald-300">
                    &quot;Race-safe PostgreSQL slot holds&quot;
                  </span>
                  ,
                </p>
                <p>
                  <span className="text-slate-400">memoryOptimization:</span>{" "}
                  <span className="text-emerald-300">
                    &quot;53% indexing RAM cut via local ONNX FastEmbed&quot;
                  </span>
                  ,
                </p>
                <p>
                  <span className="text-slate-400">latencyCut:</span>{" "}
                  <span className="text-emerald-300">
                    &quot;35s -&gt; 1.2s via client canvas downscaling (97% smaller)&quot;
                  </span>
                </p>
              </div>
              <p>&#125;,</p>
              <p>
                <span className="text-[#ff5973]">experience:</span>{" "}
                <span className="text-emerald-300">
                  &quot;MPOnline Limited (TCS Joint Venture)&quot;
                </span>
                ,
              </p>
              <p>
                <span className="text-[#ff5973]">certifications:</span> [
                <span className="text-[#ffb000]">&quot;Deep Learning (IIT Ropar)&quot;</span>,{" "}
                <span className="text-[#ffb000]">&quot;OCI Generative AI Professional&quot;</span>
                ]
              </p>
            </div>
            <div>&#125;;</div>
          </div>
        )}

        {activeTab === "shell" && (
          <div className="space-y-2">
            {shellLogs.map((entry) => (
              <div
                key={entry.id}
                className={
                  entry.kind === "cmd"
                    ? "text-[#ffb000] font-bold pt-1"
                    : entry.kind === "success"
                    ? "text-emerald-400"
                    : entry.kind === "accent"
                    ? "text-[#ffb000]/95"
                    : entry.kind === "warn"
                    ? "text-[#ff5973]"
                    : "text-slate-300"
                }
              >
                {entry.text}
              </div>
            ))}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                executeCommand(commandInput);
              }}
              className="flex items-center gap-2 pt-2 border-t border-white/10"
            >
              <span className="text-[#ff2a4b] font-bold shrink-0 flex items-center gap-1">
                dhruv@os:~$ <ChevronRight className="w-3.5 h-3.5" />
              </span>
              <input
                type="text"
                value={commandInput}
                onChange={(e) => setCommandInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type help, whoami, run-tests, dsa, projects..."
                className="w-full bg-transparent text-slate-100 placeholder:text-slate-500 focus:outline-none"
                aria-label="Terminal command input"
              />
            </form>
          </div>
        )}

        {activeTab === "tests" && (
          <div className="space-y-2">
            <div className="flex items-center justify-between pb-2 border-b border-white/10 text-slate-400">
              <span>TestSuite: dhruv_os_readiness_suite.spec.ts</span>
              <button
                type="button"
                onClick={runDiagnostics}
                disabled={runningTests}
                className="flex items-center gap-1 text-[#ffb000] hover:text-white transition-colors"
              >
                <RotateCcw className={`w-3 h-3 ${runningTests ? "animate-spin" : ""}`} />
                <span>Re-run</span>
              </button>
            </div>

            {testLogs.map((entry) => (
              <div
                key={entry.id}
                className={
                  entry.kind === "success"
                    ? "text-emerald-400"
                    : entry.kind === "accent"
                    ? "text-[#ffb000] font-bold"
                    : "text-slate-400"
                }
              >
                {entry.text}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Interactive Quick Command Shortcuts + Status Footer */}
      <div className="px-5 py-3 bg-[#0e0c12] border-t border-[#ff2a4b]/20 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
          <span className="text-slate-500 mr-1 uppercase tracking-wider">QUICK_CMD:</span>
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => executeCommand(cmd)}
              className="rounded border border-[#ff2a4b]/30 bg-[#141118] px-2 py-0.5 text-slate-300 transition-colors hover:border-[#ffb000] hover:text-[#ffb000]"
            >
              {cmd}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4 text-[11px] font-mono">
          <a
            href={PERSONAL_INFO.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#ffb000] hover:underline"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>OPEN RESUME.PDF</span>
          </a>
          <span className="hidden sm:flex items-center gap-1.5 text-slate-400">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#ff2a4b]" />
            SYSTEM READY
          </span>
        </div>
      </div>
    </CyberWindow>
  );
}
