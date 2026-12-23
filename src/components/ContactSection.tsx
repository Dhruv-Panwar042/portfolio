"use client";

import React, { useState } from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { Mail, Phone, MapPin, FileText, Copy, Check, Send, ExternalLink } from "lucide-react";
import { LinkedinIcon, GithubIcon } from "./Icons";
import { CyberWindow, ScrollReveal } from "./CyberWidgets";

export default function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [subject, setSubject] = useState("SDE / Engineering Opportunity — [Company Name]");
  const [message, setMessage] = useState(
    "Hi Dhruv, I reviewed your portfolio and would like to schedule an introductory discussion regarding an engineering opportunity at our team."
  );

  const copyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const copyPhone = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(message)}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="py-20 relative border-t border-[#ff2a4b]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Direct Info & Quick Copy */}
          <div className="lg:col-span-5 space-y-6">
            <ScrollReveal>
              <div>
                <p className="font-mono text-xs tracking-[0.2em] text-[#ffb000]">
                  08 / DIRECT UPLINK
                </p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-100 tracking-tight font-display">
                  Let&apos;s <span className="text-gradient-crimson">Connect</span>
                </h2>
                <p className="text-slate-400 text-sm sm:text-base mt-2 font-sans">
                  Currently sitting for{" "}
                  <strong className="text-slate-100 font-semibold">
                    2027 campus &amp; off-campus placements
                  </strong>
                  . Open to Full-Stack, Backend, and AI Systems Engineering roles.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.08}>
              <div className="space-y-3 font-mono text-xs">
                {/* Email */}
                <div className="cyber-panel p-4 rounded-xl flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2.5 rounded-lg bg-[#ff2a4b]/10 text-[#ff2a4b] border border-[#ff2a4b]/30">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] text-slate-400 uppercase font-bold">
                        DIRECT_EMAIL
                      </div>
                      <div className="text-slate-100 font-bold truncate">
                        {PERSONAL_INFO.email}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="p-2 rounded-lg bg-[#09080c] hover:border-[#ffb000] text-slate-300 hover:text-[#ffb000] transition-colors border border-[#ff2a4b]/25 shrink-0"
                    title="Copy Email"
                  >
                    {copiedEmail ? (
                      <Check className="w-4 h-4 text-[#ffb000]" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="cyber-panel p-4 rounded-xl flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2.5 rounded-lg bg-[#ffb000]/10 text-[#ffb000] border border-[#ffb000]/30">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] text-slate-400 uppercase font-bold">
                        PHONE / WHATSAPP
                      </div>
                      <div className="text-slate-100 font-bold truncate">
                        {PERSONAL_INFO.phone}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={copyPhone}
                    className="p-2 rounded-lg bg-[#09080c] hover:border-[#ffb000] text-slate-300 hover:text-[#ffb000] transition-colors border border-[#ff2a4b]/25 shrink-0"
                    title="Copy Phone"
                  >
                    {copiedPhone ? (
                      <Check className="w-4 h-4 text-[#ffb000]" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="cyber-panel p-4 rounded-xl flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-[#ff2a4b]/10 text-[#ff2a4b] border border-[#ff2a4b]/30">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400 uppercase font-bold">
                      BASE_NODE
                    </div>
                    <div className="text-slate-100 font-bold">
                      VIT Vellore • Open to Relocate Anywhere
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Resume button & Profiles */}
            <ScrollReveal delay={0.12}>
              <div className="pt-2 flex flex-wrap gap-2.5">
                <a
                  href={PERSONAL_INFO.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cyber-amber inline-flex items-center gap-2 px-5 py-2.5 font-mono text-xs"
                >
                  <FileText className="w-4 h-4" />
                  <span>DOWNLOAD RESUME</span>
                  <ExternalLink className="w-3 h-3 opacity-80" />
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cyber-crimson inline-flex items-center gap-2 px-4 py-2.5 rounded-md font-mono text-xs font-bold"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  <span>LINKEDIN</span>
                </a>

                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cyber-crimson inline-flex items-center gap-2 px-4 py-2.5 rounded-md font-mono text-xs font-bold"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GITHUB</span>
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Recruiter Email Composer */}
          <div className="lg:col-span-7">
            <ScrollReveal delay={0.1}>
              <CyberWindow
                title="COMMS // DIRECT_RECRUITER_OUTREACH.SH"
                badge="RESPONSE < 12H"
                accent="amber"
              >
                <form onSubmit={handleSendEmail} className="p-6 sm:p-8 space-y-4 text-xs font-mono">
                  <div>
                    <label className="block text-slate-400 uppercase tracking-wider mb-1.5 text-[11px] font-bold">
                      TARGET_RECIPIENT:
                    </label>
                    <input
                      type="text"
                      disabled
                      value={PERSONAL_INFO.email}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#09080c] border border-[#ff2a4b]/20 text-slate-400 cursor-not-allowed"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 uppercase tracking-wider mb-1.5 text-[11px] font-bold">
                      SUBJECT_HEADER:
                    </label>
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#09080c] border border-[#ff2a4b]/30 text-slate-100 focus:outline-none focus:border-[#ffb000] font-sans text-sm"
                      placeholder="Subject line..."
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 uppercase tracking-wider mb-1.5 text-[11px] font-bold">
                      PAYLOAD_MESSAGE:
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#09080c] border border-[#ff2a4b]/30 text-slate-100 focus:outline-none focus:border-[#ffb000] font-sans text-sm resize-none leading-relaxed"
                      placeholder="Your message..."
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <span className="text-[11px] text-slate-400 font-sans">
                      Launches default mail client with pre-filled details.
                    </span>

                    <button
                      type="submit"
                      className="btn-cyber-amber inline-flex items-center justify-center gap-2 px-5 py-2.5 font-mono text-xs"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>TRANSMIT MESSAGE</span>
                    </button>
                  </div>
                </form>
              </CyberWindow>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
