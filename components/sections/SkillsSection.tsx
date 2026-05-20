"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { Code2, Cpu, Brain, Wrench } from "lucide-react";

const skillCategories = [
  {
    id: "programming",
    label: "Programming",
    icon: Code2,
    color: "cyan",
    skills: [
      { name: "C++", level: "Learning" },
      { name: "Python", level: "Learning" },
      { name: "JavaScript", level: "Learning" },
      { name: "TypeScript", level: "Learning" },
      { name: "C", level: "Learning" },
    ],
  },
  {
    id: "ece",
    label: "Core ECE",
    icon: Cpu,
    color: "violet",
    skills: [
      { name: "Digital Electronics", level: "Learning" },
      { name: "Embedded Systems", level: "Learning" },
      { name: "Signals & Systems", level: "Learning" },
      { name: "Communication Systems", level: "Learning" },
      { name: "Microcontrollers", level: "Learning" },
      { name: "VLSI Design", level: "Learning" },
    ],
  },
  {
    id: "ai",
    label: "Data & AI",
    icon: Brain,
    color: "emerald",
    skills: [
      { name: "Machine Learning", level: "Learning" },
      { name: "NumPy", level: "Learning" },
      { name: "Pandas", level: "Learning" },
      { name: "Data Analysis", level: "Learning" },
      { name: "Statistics", level: "Learning" },
      { name: "Matplotlib", level: "Learning" },
    ],
  },
  {
    id: "tools",
    label: "Tools & Platforms",
    icon: Wrench,
    color: "amber",
    skills: [
      { name: "Git & GitHub", level: "Learning" },
      { name: "Linux", level: "Learning" },
      { name: "VS Code", level: "Learning" },
      { name: "Arduino", level: "Learning" },
      { name: "MATLAB", level: "Learning" },
      { name: "Jupyter", level: "Learning" },
    ],
  },
];

const levelConfig: Record<string, { label: string; color: string; bg: string }> = {
  Learning: { label: "Learning", color: "text-violet-400", bg: "bg-violet-500/15" },
};

const colorMap: Record<string, { header: string; icon: string; border: string }> = {
  cyan:    { header: "from-cyan-500/20 to-cyan-500/5",    icon: "text-cyan-400 bg-cyan-500/15",    border: "border-cyan-500/20"    },
  violet:  { header: "from-violet-500/20 to-violet-500/5",  icon: "text-violet-400 bg-violet-500/15",  border: "border-violet-500/20"  },
  emerald: { header: "from-emerald-500/20 to-emerald-500/5", icon: "text-emerald-400 bg-emerald-500/15", border: "border-emerald-500/20" },
  amber:   { header: "from-amber-500/20 to-amber-500/5",  icon: "text-amber-400 bg-amber-500/15",  border: "border-amber-500/20"  },
};

export default function SkillsSection() {
  const { ref, inView } = useInView({ threshold: 0.05 });

  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-emerald-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div ref={ref}>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-xs font-mono text-primary uppercase tracking-widest mb-3"
          >
            03 / Skills
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-4 section-heading"
          >
            Technical Arsenal
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground max-w-xl mb-12"
          >
            Technologies I&apos;m actively learning through coursework, projects, and self-directed exploration.
          </motion.p>

          {/* Learning badge legend */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="flex items-center gap-2 mb-10"
          >
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-violet-500/15 text-violet-400">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
              Currently Learning — all skills are actively being developed
            </div>
          </motion.div>

          {/* Skill cards grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            {skillCategories.map((category, catIndex) => {
              const colors = colorMap[category.color];
              const Icon = category.icon;

              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: catIndex * 0.1 + 0.3 }}
                  whileHover={{ y: -4 }}
                  className={`glass glass-hover rounded-2xl overflow-hidden border ${colors.border} group`}
                >
                  {/* Category header */}
                  <div className={`bg-gradient-to-br ${colors.header} p-4 border-b ${colors.border}`}>
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-xl ${colors.icon} flex items-center justify-center`}>
                        <Icon size={18} />
                      </div>
                      <h3 className="font-bold text-base">{category.label}</h3>
                    </div>
                  </div>

                  {/* Skills list */}
                  <div className="p-4 space-y-2">
                    {category.skills.map((skill, i) => {
                      const level = levelConfig[skill.level];
                      return (
                        <motion.div
                          key={skill.name}
                          initial={{ opacity: 0, x: -10 }}
                          animate={inView ? { opacity: 1, x: 0 } : {}}
                          transition={{ delay: catIndex * 0.1 + i * 0.05 + 0.4 }}
                          className="flex items-center justify-between py-1.5 px-2 rounded-lg hover:bg-muted/30 transition-colors"
                        >
                          <span className="text-sm font-medium">{skill.name}</span>
                          <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${level.bg} ${level.color}`}>
                            {level.label}
                          </span>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Tech marquee */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.8 }}
            className="mt-14 py-6 border-y border-border/30 overflow-hidden"
          >
            <p className="text-xs text-center text-muted-foreground/60 font-mono uppercase tracking-widest mb-4">
              Technologies I&apos;m learning
            </p>
            <div className="marquee-container">
              <div className="marquee-track">
                {[
                  "Python", "C++", "JavaScript", "TypeScript", "NumPy", "Pandas",
                  "Machine Learning", "Arduino", "MATLAB", "Git", "Linux",
                  "Digital Electronics", "Embedded Systems", "Signals & Systems",
                  "Python", "C++", "JavaScript", "TypeScript", "NumPy", "Pandas",
                  "Machine Learning", "Arduino", "MATLAB", "Git", "Linux",
                  "Digital Electronics", "Embedded Systems", "Signals & Systems",
                ].map((tech, i) => (
                  <span
                    key={`${tech}-${i}`}
                    className="inline-flex items-center gap-2 text-muted-foreground/70 text-sm font-mono mx-6"
                  >
                    <span className="text-emerald-400/50">◆</span>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
