"use client";

import { useEffect, useState } from "react";
import { Terminal } from "lucide-react";

export default function LoadingScreen() {
  const [hidden, setHidden] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => setHidden(true), 1800);
    return () => clearTimeout(timer);
  }, []);

  if (!mounted) return null;

  return (
    <div
      id="loading-screen"
      className={hidden ? "hidden" : ""}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 99999,
        background: "hsl(220, 20%, 4%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: "24px",
        transition: "opacity 0.6s ease, visibility 0.6s ease",
        opacity: hidden ? 0 : 1,
        visibility: hidden ? "hidden" : "visible",
        pointerEvents: hidden ? "none" : "all",
      }}
    >
      {/* Logo */}
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center animate-pulse-glow">
        <Terminal size={28} className="text-white" />
      </div>

      {/* Name */}
      <div className="text-center">
        <p className="text-xl font-bold tracking-tight gradient-text">Shivam Kumar</p>
        <p className="text-muted-foreground text-sm mt-1 font-mono">Initializing...</p>
      </div>

      {/* Progress bar */}
      <div className="w-48 h-0.5 bg-border rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-emerald-400 to-cyan-500 rounded-full"
          style={{
            animation: "loading-bar 1.6s ease-out forwards",
          }}
        />
      </div>

      <style>{`
        @keyframes loading-bar {
          0% { width: 0%; }
          60% { width: 70%; }
          100% { width: 100%; }
        }
      `}</style>
    </div>
  );
}
