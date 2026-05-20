"use client";

import { motion } from "framer-motion";
import { Github } from "lucide-react";
import { useInView } from "@/hooks/useInView";

export default function ProjectsSection() {
  const { ref, inView } = useInView({ threshold: 0.1 });

  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-violet-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div ref={ref}>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="text-xs font-mono text-primary uppercase tracking-widest mb-3"
          >
            04 / Projects
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-4 section-heading"
          >
            Projects
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground max-w-xl mb-10"
          >
            All my projects live on GitHub. Visit my profile to explore what I&apos;m building.
          </motion.p>

          {/* GitHub CTA card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="glass rounded-2xl border border-border p-10 flex flex-col items-center justify-center text-center gap-6 hover:border-primary/30 transition-all duration-300 group"
          >
            {/* GitHub icon */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-violet-600/20 border border-border flex items-center justify-center group-hover:border-primary/40 transition-colors"
            >
              <Github size={40} className="text-muted-foreground group-hover:text-foreground transition-colors" />
            </motion.div>

            <div>
              <h3 className="text-2xl font-bold mb-2">View My Work on GitHub</h3>
              <p className="text-muted-foreground max-w-sm">
                My GitHub profile is the best place to see my projects, contributions, and code. Everything is there — raw and real.
              </p>
            </div>

            <a
              href="https://github.com/shivamxkumar"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-500 text-white font-semibold hover:opacity-90 transition-opacity text-base"
            >
              <Github size={20} />
              github.com/shivamxkumar
            </a>

            {/* Stats row */}
            <div className="flex items-center gap-8 pt-2 border-t border-border/40 w-full justify-center">
              <div className="text-center">
                <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider mb-1">Domain</p>
                <p className="text-sm font-semibold">ECE + Data Science</p>
              </div>
              <div className="w-px h-8 bg-border" />
              <div className="text-center">
                <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider mb-1">Languages</p>
                <p className="text-sm font-semibold">C++ · Python · JS</p>
              </div>
              <div className="w-px h-8 bg-border" />
              <div className="text-center">
                <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider mb-1">Status</p>
                <div className="flex items-center gap-1.5 justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <p className="text-sm font-semibold text-emerald-400">Building</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
