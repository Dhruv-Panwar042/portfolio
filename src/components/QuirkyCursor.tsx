"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";

interface PulseRing {
  id: number;
  x: number;
  y: number;
}

function subscribePointerFine(callback: () => void) {
  const mq = window.matchMedia("(pointer: fine)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getPointerFineSnapshot() {
  return window.matchMedia("(pointer: fine)").matches;
}

function getPointerFineServerSnapshot() {
  return false;
}

export default function QuirkyCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const isPointerFine = useSyncExternalStore(
    subscribePointerFine,
    getPointerFineSnapshot,
    getPointerFineServerSnapshot
  );

  const [isPointerInside, setIsPointerInside] = useState(true);
  const [hoverType, setHoverType] = useState<"link" | "button" | "drag" | "card" | null>(null);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [pulses, setPulses] = useState<PulseRing[]>([]);

  const target = useRef({ x: -100, y: -100 });
  const trail = useRef({ x: -100, y: -100 });

  useEffect(() => {
    if (!isPointerFine) return;

    const handleMouseMove = (e: MouseEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }
      if (glowRef.current) {
        glowRef.current.style.background = `radial-gradient(540px circle at ${e.clientX}px ${e.clientY}px, rgba(255, 42, 75, 0.1), transparent 70%)`;
      }

      const el = (e.target as HTMLElement | null)?.closest(
        "[data-cursor='drag'], a, button, input, textarea, [role='button'], .interactive-hover"
      );

      if (el) {
        if (el.getAttribute("data-cursor") === "drag") setHoverType("drag");
        else if (el.tagName === "A") setHoverType("link");
        else if (el.tagName === "BUTTON") setHoverType("button");
        else setHoverType("card");
      } else {
        setHoverType(null);
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      setIsMouseDown(true);
      const id = Date.now() + Math.random();
      setPulses((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setPulses((prev) => prev.filter((p) => p.id !== id));
      }, 520);
    };

    const handleMouseUp = () => setIsMouseDown(false);
    const handleLeave = () => setIsPointerInside(false);
    const handleEnter = () => setIsPointerInside(true);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    let rafId = 0;
    const animate = () => {
      trail.current.x += (target.current.x - trail.current.x) * 0.16;
      trail.current.y += (target.current.y - trail.current.y) * 0.16;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${trail.current.x}px, ${trail.current.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
      cancelAnimationFrame(rafId);
    };
  }, [isPointerFine]);

  if (!isPointerFine || !isPointerInside) return null;

  const isHovering = hoverType !== null;

  return (
    <>
      {/* Ambient Crimson Spotlight */}
      <div
        ref={glowRef}
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
      />

      {/* Tactical Sonar Click Rings */}
      {pulses.map((p) => (
        <div
          key={p.id}
          className="pointer-events-none fixed z-50 h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#ffb000] animate-ping"
          style={{ left: p.x, top: p.y }}
        />
      ))}

      {/* Core Laser Dot */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-50 rounded-full transition-[width,height,background-color] duration-150"
        style={{
          width: isMouseDown ? "5px" : isHovering ? "8px" : "6px",
          height: isMouseDown ? "5px" : isHovering ? "8px" : "6px",
          backgroundColor: isHovering ? "#ffb000" : "#ff2a4b",
          boxShadow: isHovering
            ? "0 0 12px #ffb000"
            : "0 0 10px rgba(255, 42, 75, 0.9)",
        }}
      />

      {/* Lagging HUD Lock-On Reticle */}
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-50 flex items-center justify-center font-mono text-[10px] font-bold transition-[width,height,border-color,background-color,border-radius] duration-200 ease-out"
        style={{
          width: isHovering ? (isMouseDown ? "38px" : "46px") : "28px",
          height: isHovering ? (isMouseDown ? "38px" : "46px") : "28px",
          borderRadius: isHovering ? "8px" : "9999px",
          border: isHovering
            ? "1.5px solid rgba(255, 176, 0, 0.9)"
            : "1px solid rgba(255, 42, 75, 0.45)",
          backgroundColor: isHovering ? "rgba(255, 42, 75, 0.1)" : "transparent",
          boxShadow: isHovering ? "0 0 18px rgba(255, 42, 75, 0.28)" : "none",
        }}
      >
        {isHovering && (
          <span className="text-[#ffb000] select-none">
            {hoverType === "drag"
              ? "✥"
              : hoverType === "link"
              ? "↗"
              : hoverType === "button"
              ? "+"
              : "•"}
          </span>
        )}
      </div>
    </>
  );
}
