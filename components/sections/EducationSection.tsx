"use client";

import { motion } from "framer-motion";
import { GraduationCap, BookOpen, School, Building2 } from "lucide-react";
import { useInView } from "@/hooks/useInView";

const education = [
  {
    id: 1,
    period: "2025 — Present",
    institution: "Indian Institute of Technology Madras",
    shortName: "IIT Madras",
    degree: "BS in Data Science & Applications",
    description:
      "One of the most prestigious programs in India, designed for holistic education in data science, statistics, machine learning, and application development. Covering mathematics, programming, and real-world data problem solving.",
    tags: ["Statistics", "Machine Learning", "Python", "Data Analysis", "Mathematics"],
    icon: GraduationCap,
    color: "cyan",
    side: "left",
  },
  {
    id: 2,
    period: "2025 — Present",
    institution: "Indian Institute of Information Technology Surat",
    shortName: "IIIT Surat",
    degree: "B.Tech in Electronics & Communication Engineering",
    description:
      "Core engineering curriculum covering digital electronics, embedded systems, signals and systems, communication systems, and microcontroller programming. Building a strong foundation in both analog and digital domains.",
    tags: ["Digital Electronics", "Embedded Systems", "Microcontrollers", "Communication Systems", "MATLAB"],
    icon: BookOpen,
    color: "violet",
    side: "right",
  },
  {
    id: 3,
    period: "2023 — 2025",
    institution: "Gurukul Senior Secondary School",
    shortName: "Gurukul Sr. Sec. School",
    degree: "Class XI — XII (Science Stream)",
    description:
      "Completed senior secondary education with Physics, Chemistry, and Mathematics. Focused intensively on JEE preparation alongside academics, building strong analytical and problem-solving foundations.",
    tags: ["Physics", "Chemistry", "Mathematics", "JEE Prep", "Science"],
    icon: Building2,
    color: "emerald",
    side: "left",
  },
  {
    id: 4,
    period: "2018 — 2023",
    institution: "Jawahar Navodaya Vidyalaya",
    shortName: "JNV",
    degree: "Class VI — X (CBSE)",
    description:
      "Residential school run by the Government of India, providing free quality education to talented students from rural areas. Qualified through the rigorous JNVST entrance exam. Developed character, discipline, and a genuine love for learning — the foundation of everything that followed.",
    tags: ["CBSE", "JNVST Qualified", "Residential School", "Government Scholarship"],
    icon: School,
    color: "amber",
    side: "right",
  },
];

const colorMap: Record<string, { badge: string; dot: string; border: string; tag: string }> = {
  cyan: {
    badge: "text-cyan-400 bg-cyan-500/10",
    dot: "bg-cyan-500 shadow-cyan-500/50",
    border: "border-cyan-500/30",
    tag: "bg-cyan-500/10 text-cyan-400",
  },
  violet: {
    badge: "text-violet-400 bg-violet-500/10",
    dot: "bg-violet-500 shadow-violet-500/50",
    border: "border-violet-500/30",
    tag: "bg-violet-500/10 text-violet-400",
  },
  emerald: {
    badge: "text-emerald-400 bg-emerald-500/10",
    dot: "bg-emerald-500 shadow-emerald-500/50",
    border: "border-emerald-500/30",
    tag: "bg-emerald-500/10 text-emerald-400",
  },
  amber: {
    badge: "text-amber-400 bg-amber-500/10",
    dot: "bg-amber-500 shadow-amber-500/50",
    border: "border-amber-500/30",
    tag: "bg-amber-500/10 text-amber-400",
  },
};

export default function EducationSection() {
  const { ref, inView } = useInView({ threshold: 0.05 });

  return (
    <section id="education" className="section-padding relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] rounded-full bg-cyan-500/5 blur-[80px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-xs font-mono text-primary uppercase tracking-widest mb-3"
          >
            02 / Education
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-16 section-heading"
          >
            Academic Journey
          </motion.h2>

          {/* Timeline */}
          <div className="relative">
            {/* Center line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px timeline-line -translate-x-1/2" />

            <div className="space-y-12">
              {education.map((item, index) => {
                const colors = colorMap[item.color];
                const Icon = item.icon;
                const isLeft = item.side === "left";

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.7, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
                    className={`relative flex flex-col md:flex-row items-start md:items-center gap-8 ${
                      isLeft ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    {/* Card */}
                    <div className="flex-1 w-full md:w-auto">
                      <div className={`glass glass-hover rounded-2xl p-6 border ${colors.border} relative group`}>
                        {/* Period badge */}
                        <div className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-mono ${colors.badge} mb-3`}>
                          {item.period}
                        </div>

                        {/* Institution */}
                        <div className="flex items-start gap-3 mb-3">
                          <div className={`w-9 h-9 rounded-xl ${colors.badge} flex items-center justify-center flex-shrink-0`}>
                            <Icon size={16} />
                          </div>
                          <div>
                            <h3 className="font-bold text-lg leading-tight">{item.shortName}</h3>
                            <p className="text-muted-foreground text-xs mt-0.5">{item.institution}</p>
                          </div>
                        </div>

                        {/* Degree */}
                        <p className="text-foreground font-semibold mb-3">{item.degree}</p>

                        {/* Description */}
                        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                          {item.description}
                        </p>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1.5">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className={`px-2 py-0.5 rounded-md text-xs font-medium ${colors.tag}`}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Center dot */}
                    <div className="hidden md:flex w-4 h-4 rounded-full flex-shrink-0 z-10 relative">
                      <div className={`w-4 h-4 rounded-full ${colors.dot} shadow-lg`} />
                      <div className={`absolute inset-0 rounded-full ${colors.dot} opacity-30 animate-pulse scale-150`} />
                    </div>

                    {/* Spacer for opposite side */}
                    <div className="hidden md:block flex-1" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
