"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { Cpu, Brain, Globe, Database, Terminal, Trophy } from "lucide-react";

const focuses = [
  {
    icon: Cpu,
    title: "Embedded Systems",
    desc: "Exploring microcontroller architectures, RTOS fundamentals, peripheral interfacing, and IoT hardware design patterns.",
    tags: ["Arduino", "STM32", "RTOS", "IoT"],
    color: "cyan",
    status: "Active",
  },
  {
    icon: Brain,
    title: "AI / Machine Learning",
    desc: "Learning the math behind ML algorithms, hands-on with scikit-learn and NumPy, exploring neural networks and edge AI.",
    tags: ["Neural Networks", "scikit-learn", "TensorFlow", "Edge AI"],
    color: "violet",
    status: "Active",
  },
  {
    icon: Globe,
    title: "Full Stack Development",
    desc: "Building web applications with modern frameworks. Currently working through Next.js, React, TypeScript, and backend APIs.",
    tags: ["Next.js", "React", "TypeScript", "Node.js"],
    color: "emerald",
    status: "Active",
  },
  {
    icon: Database,
    title: "Data Science",
    desc: "Applying statistical methods to real-world datasets. Practicing EDA, feature engineering, and model building through the IIT Madras curriculum.",
    tags: ["Pandas", "Statistics", "Python", "Visualization"],
    color: "amber",
    status: "Ongoing",
  },
  {
    icon: Terminal,
    title: "Competitive Programming",
    desc: "Sharpening algorithmic thinking through daily problem-solving on Codeforces. Focusing on data structures, dynamic programming, and graph algorithms.",
    tags: ["Codeforces", "C++", "DSA", "Algorithms"],
    color: "pink",
    status: "Daily",
  },
  {
    icon: Trophy,
    title: "Open Source Contribution",
    desc: "Learning to navigate large codebases, understand contribution workflows, and eventually give back to tools I use every day.",
    tags: ["GitHub", "OSS", "Documentation", "PRs"],
    color: "blue",
    status: "Starting",
  },
];

const colorMap: Record<string, { icon: string; border: string; tag: string; status: string }> = {
  cyan: { icon: "text-cyan-400 bg-cyan-500/10", border: "border-cyan-500/20 hover:border-cyan-500/40", tag: "bg-cyan-500/10 text-cyan-400", status: "text-cyan-400 bg-cyan-500/10" },
  violet: { icon: "text-violet-400 bg-violet-500/10", border: "border-violet-500/20 hover:border-violet-500/40", tag: "bg-violet-500/10 text-violet-400", status: "text-violet-400 bg-violet-500/10" },
  emerald: { icon: "text-emerald-400 bg-emerald-500/10", border: "border-emerald-500/20 hover:border-emerald-500/40", tag: "bg-emerald-500/10 text-emerald-400", status: "text-emerald-400 bg-emerald-500/10" },
  amber: { icon: "text-amber-400 bg-amber-500/10", border: "border-amber-500/20 hover:border-amber-500/40", tag: "bg-amber-500/10 text-amber-400", status: "text-amber-400 bg-amber-500/10" },
  pink: { icon: "text-pink-400 bg-pink-500/10", border: "border-pink-500/20 hover:border-pink-500/40", tag: "bg-pink-500/10 text-pink-400", status: "text-pink-400 bg-pink-500/10" },
  blue: { icon: "text-blue-400 bg-blue-500/10", border: "border-blue-500/20 hover:border-blue-500/40", tag: "bg-blue-500/10 text-blue-400", status: "text-blue-400 bg-blue-500/10" },
};

export default function CurrentFocusSection() {
  const { ref, inView } = useInView({ threshold: 0.05 });

  return (
    <section id="focus" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-[300px] h-[300px] rounded-full bg-cyan-500/5 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div ref={ref}>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="text-xs font-mono text-primary uppercase tracking-widest mb-3"
          >
            05 / Current Focus
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-4 section-heading"
          >
            Currently Exploring
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground max-w-xl mb-12"
          >
            Instead of listing titles I don&apos;t yet hold, here&apos;s what I&apos;m genuinely working on right now.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {focuses.map((item, i) => {
              const colors = colorMap[item.color];
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.1 + 0.3 }}
                  whileHover={{ y: -5, scale: 1.01 }}
                  className={`glass glass-hover rounded-2xl p-5 border ${colors.border} transition-all duration-300 group`}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-10 h-10 rounded-xl ${colors.icon} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <Icon size={20} />
                    </div>
                    <span className={`text-xs font-mono px-2 py-0.5 rounded-full ${colors.status}`}>
                      {item.status}
                    </span>
                  </div>

                  <h3 className="font-bold text-base mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{item.desc}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span key={tag} className={`px-2 py-0.5 rounded-md text-xs font-medium ${colors.tag}`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
