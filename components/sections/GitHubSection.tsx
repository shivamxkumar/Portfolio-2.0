"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { Github, GitBranch, Star, Code2 } from "lucide-react";
import Image from "next/image";

// ============================================================
// REPLACE "shivamkumar" with your actual GitHub username
// ============================================================
const GITHUB_USERNAME = "shivamxkumar";

const statCards = [
  {
    label: "GitHub Profile",
    value: "@" + GITHUB_USERNAME,
    icon: Github,
    color: "cyan",
    link: `https://github.com/${GITHUB_USERNAME}`,
  },
  {
    label: "Primary Languages",
    value: "C++ · Python · JS",
    icon: Code2,
    color: "violet",
  },
  {
    label: "Focus",
    value: "ECE + Data Science",
    icon: GitBranch,
    color: "emerald",
  },
  {
    label: "Open Source",
    value: "Learning & Contributing",
    icon: Star,
    color: "amber",
  },
];

const colorMap: Record<string, { icon: string; border: string }> = {
  cyan: { icon: "text-cyan-400 bg-cyan-500/10", border: "border-cyan-500/20" },
  violet: { icon: "text-violet-400 bg-violet-500/10", border: "border-violet-500/20" },
  emerald: { icon: "text-emerald-400 bg-emerald-500/10", border: "border-emerald-500/20" },
  amber: { icon: "text-amber-400 bg-amber-500/10", border: "border-amber-500/20" },
};

export default function GitHubSection() {
  const { ref, inView } = useInView({ threshold: 0.05 });

  return (
    <section id="github" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-cyan-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div ref={ref}>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="text-xs font-mono text-primary uppercase tracking-widest mb-3"
          >
            07 / GitHub
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-4 section-heading"
          >
            GitHub Activity
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground max-w-xl mb-12"
          >
            Where my code lives. Building consistency, one commit at a time.
          </motion.p>

          {/* Stat cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {statCards.map(({ label, value, icon: Icon, color, link }, i) => {
              const colors = colorMap[color];
              const content = (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.1 + 0.3 }}
                  whileHover={{ y: -4 }}
                  className={`glass glass-hover rounded-2xl p-4 border ${colors.border} transition-all`}
                >
                  <div className={`w-9 h-9 rounded-xl ${colors.icon} flex items-center justify-center mb-3`}>
                    <Icon size={17} />
                  </div>
                  <p className="text-xs text-muted-foreground mb-1">{label}</p>
                  <p className="font-bold text-sm">{value}</p>
                </motion.div>
              );

              return link ? (
                <a key={label} href={link} target="_blank" rel="noopener noreferrer">
                  {content}
                </a>
              ) : (
                <div key={label}>{content}</div>
              );
            })}
          </div>

          {/* Contribution graph & stats */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Contribution graph — full width on mobile, 2/3 on desktop */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
              className="lg:col-span-2 glass rounded-2xl p-5 border border-border overflow-hidden"
            >
              <div className="flex items-center gap-2 mb-4">
                <Github size={16} className="text-muted-foreground" />
                <span className="text-sm font-semibold">{GITHUB_USERNAME}&apos;s contributions</span>
              </div>
              <div className="overflow-x-auto">
                <Image
                  src={`https://ghchart.rshah.org/06b6d4/${GITHUB_USERNAME}`}
                  alt="GitHub Contribution Chart"
                  width={800}
                  height={128}
                  className="w-full h-auto opacity-90 dark:invert-0 invert"
                  unoptimized
                />
              </div>
              <p className="text-xs text-muted-foreground mt-3 text-right font-mono">
                via ghchart.rshah.org
              </p>
            </motion.div>

            {/* GitHub stats card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
              className="glass rounded-2xl p-1 border border-border overflow-hidden"
            >
              <Image
                src={`https://github-readme-stats.vercel.app/api?username=${GITHUB_USERNAME}&show_icons=true&theme=transparent&hide_border=true&title_color=06b6d4&icon_color=8b5cf6&text_color=94a3b8&bg_color=00000000`}
                alt="GitHub Stats"
                width={400}
                height={200}
                className="w-full h-auto"
                unoptimized
              />
              <Image
                src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${GITHUB_USERNAME}&layout=compact&theme=transparent&hide_border=true&title_color=06b6d4&text_color=94a3b8&bg_color=00000000`}
                alt="Top Languages"
                width={400}
                height={160}
                className="w-full h-auto"
                unoptimized
              />
            </motion.div>
          </div>

          {/* GitHub CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.7 }}
            className="mt-8 flex justify-center"
          >
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-foreground/5 hover:bg-foreground/10 border border-border hover:border-primary/30 font-semibold transition-all duration-300 text-sm"
            >
              <Github size={18} />
              Follow me on GitHub
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
