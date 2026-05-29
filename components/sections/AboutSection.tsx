"use client";

import { motion } from "framer-motion";
import { Cpu, Brain, Code, Database, Zap, BookOpen } from "lucide-react";
import { useInView } from "@/hooks/useInView";

const interests = [
  { icon: Cpu, label: "Embedded Systems", color: "text-cyan-400", bg: "bg-cyan-500/10" },
  { icon: Brain, label: "Artificial Intelligence", color: "text-violet-400", bg: "bg-violet-500/10" },
  { icon: Code, label: "Software Development", color: "text-emerald-400", bg: "bg-emerald-500/10" },
  { icon: Database, label: "Data Science", color: "text-amber-400", bg: "bg-amber-500/10" },
  { icon: Zap, label: "Signal Processing", color: "text-pink-400", bg: "bg-pink-500/10" },
  { icon: BookOpen, label: "Problem Solving", color: "text-blue-400", bg: "bg-blue-500/10" },
];

const stats = [
  { value: "2", label: "Degrees Simultaneously", sublabel: "ECE + Data Science" },
  { value: "IIT", label: "Madras", sublabel: "World-class research institute" },
  { value: "∞", label: "Curiosity", sublabel: "Always learning" },
];

export default function AboutSection() {
  const { ref, inView } = useInView({ threshold: 0.1 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-violet-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Section label */}
          <motion.p variants={itemVariants} className="text-xs font-mono text-primary uppercase tracking-widest mb-3">
            01 / About Me
          </motion.p>

          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold mb-4 section-heading"
          >
            Who I Am
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-12">
            {/* Left: Bio */}
            <motion.div variants={itemVariants} className="space-y-6">
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p className="text-foreground text-lg font-medium leading-relaxed">
                  I&apos;m Shivam Kumar — an engineering student on an unconventional dual academic path, simultaneously pursuing B.Tech in{" "}
                  <span className="text-cyan-400 font-semibold">Electronics & Communication Engineering</span>{" "}
                  at IIIT Surat and a BS in{" "}
                  <span className="text-violet-400 font-semibold">Data Science & Applications</span>{" "}
                  from IIT Madras.
                </p>
                <p>
                  This combination isn&apos;t accidental — it reflects my belief that the most interesting work happens at intersections. Where hardware meets software, where signals meet statistics, where circuits meet cognition. I want to build systems that aren&apos;t just smart in isolation, but deeply integrated with the physical world.
                </p>
                <p>
                  My journey began with competitive preparation through{" "}
                  <span className="text-foreground font-medium">ALLEN Career Institute</span>{" "}
                  and a foundation at{" "}
                  <span className="text-foreground font-medium">Jawahar Navodaya Vidyalaya, Samastipur</span>, where the values of discipline, intellectual curiosity, and perseverance were instilled. Those same values now drive me to tackle complex engineering challenges.
                </p>
                <p>
                  I am actively exploring machine learning, embedded systems, and full-stack development — building projects that bridge theory and practice. I believe in learning by making, and making things that matter.
                </p>
              </div>
</motion.div>

            {/* Right: Stats + Interests */}
            <motion.div variants={itemVariants} className="space-y-8">
              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                {stats.map(({ value, label, sublabel }) => (
                  <div key={label} className="glass glass-hover rounded-2xl p-4 text-center">
                    <p className="text-2xl md:text-3xl font-bold gradient-text mb-1">{value}</p>
                    <p className="text-sm font-semibold text-foreground">{label}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{sublabel}</p>
                  </div>
                ))}
              </div>

              {/* Interests */}
              <div>
                <p className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-4">
                  Domains I Love
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {interests.map(({ icon: Icon, label, color, bg }) => (
                    <motion.div
                      key={label}
                      whileHover={{ scale: 1.02 }}
                      className="flex items-center gap-3 glass glass-hover rounded-xl p-3"
                    >
                      <div className={`w-8 h-8 rounded-lg ${bg} flex items-center justify-center flex-shrink-0`}>
                        <Icon size={15} className={color} />
                      </div>
                      <span className="text-sm font-medium">{label}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Currently */}
              <div className="glass rounded-2xl p-5 border border-emerald-500/20">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider">Currently</span>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-0.5">→</span>
                    Pursuing dual degree: ECE + Data Science
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-0.5">→</span>
                    Building embedded systems & IoT projects
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-0.5">→</span>
                    Exploring ML model deployment on edge devices
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-0.5">→</span>
                    Practicing competitive programming on LeetCode and Codeforces
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
