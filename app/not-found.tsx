"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-cyan-500/5 blur-[100px] animate-pulse-glow" />
        <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] rounded-full bg-violet-500/5 blur-[80px] animate-pulse-glow [animation-delay:1s]" />
      </div>

      <div className="relative text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[120px] md:text-[200px] font-bold leading-none gradient-text-cyan-violet opacity-20 select-none">
            404
          </p>
          <div className="-mt-8 md:-mt-16">
            <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
              Page Not Found
            </h1>
            <p className="text-muted-foreground text-lg max-w-md mx-auto mb-10">
              Looks like you ventured into uncharted territory. Let&apos;s get you back on track.
            </p>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <Link
                href="/"
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-500 text-white font-semibold hover:opacity-90 transition-opacity"
              >
                <Home size={18} />
                Back to Home
              </Link>
              <button
                onClick={() => window.history.back()}
                className="flex items-center gap-2 px-6 py-3 rounded-xl glass glass-hover font-semibold"
              >
                <ArrowLeft size={18} />
                Go Back
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
