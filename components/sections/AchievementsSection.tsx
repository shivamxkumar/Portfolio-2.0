"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { Star, Trophy, BookOpen, Award, Zap } from "lucide-react";

const achievements = [
  {
    id: 1,
    category: "Government Scholarship Exam",
    icon: Star,
    color: "amber",
    title: "JNVST Qualified",
    desc: "Cleared the Jawahar Navodaya Vidyalaya Selection Test (JNVST) — a highly competitive national-level entrance exam — to earn a fully funded residential school seat. Only a small percentage of applicants qualify each year.",
    badge: "Achieved",
    year: "2018",
    isReal: true,
  },
  {
    id: 2,
    category: "Engineering Entrance",
    icon: Trophy,
    color: "violet",
    title: "JEE Advanced Qualified",
    desc: "Cleared JEE Advanced — the second and harder stage of India's Joint Entrance Examination, and one of the toughest undergraduate admission tests in the world. Gateway to admission at India's IITs.",
    badge: "Achieved",
    year: "2025",
    isReal: true,
  },
  {
    id: 3,
    category: "Academic Achievement",
    icon: BookOpen,
    color: "cyan",
    title: "Dual Degree — IIIT Surat & IIT Madras",
    desc: "Successfully enrolled in two simultaneous full-time degree programs — B.Tech ECE at IIIT Surat and BS in Data Science & Applications at IIT Madras. Both are demanding programs; pursuing them in parallel reflects strong academic commitment.",
    badge: "Ongoing",
    year: "2025",
    isReal: true,
  },
  {
    id: 4,
    category: "Program Selection",
    icon: Award,
    color: "emerald",
    title: "IIT Madras DS Program Selected",
    desc: "Qualified through multiple competitive rounds — Qualifier, Foundation, and Diploma levels — to gain entry into the prestigious BS Data Science & Applications program at IIT Madras, one of India's top research institutions.",
    badge: "Achieved",
    year: "2025",
    isReal: true,
  },
  {
    id: 5,
    category: "Engineering Admission",
    icon: Zap,
    color: "pink",
    title: "IIIT Surat — B.Tech ECE Admission",
    desc: "Secured admission to B.Tech Electronics & Communication Engineering at IIIT Surat through JEE Mains performance — one of the National Institutes of Information Technology under the Ministry of Education, Government of India.",
    badge: "Achieved",
    year: "2025",
    isReal: true,
  },
];

const colorMap: Record<string, { icon: string; border: string; badge: string; tag: string }> = {
  cyan:    { icon: "text-cyan-400 bg-cyan-500/10",    border: "border-cyan-500/20 hover:border-cyan-500/40",    badge: "text-cyan-400 bg-cyan-500/10",    tag: "text-cyan-400/80 bg-cyan-500/8"    },
  violet:  { icon: "text-violet-400 bg-violet-500/10",  border: "border-violet-500/20 hover:border-violet-500/40",  badge: "text-violet-400 bg-violet-500/10",  tag: "text-violet-400/80 bg-violet-500/8"  },
  emerald: { icon: "text-emerald-400 bg-emerald-500/10", border: "border-emerald-500/20 hover:border-emerald-500/40", badge: "text-emerald-400 bg-emerald-500/10", tag: "text-emerald-400/80 bg-emerald-500/8" },
  amber:   { icon: "text-amber-400 bg-amber-500/10",   border: "border-amber-500/20 hover:border-amber-500/40",   badge: "text-amber-400 bg-amber-500/10",   tag: "text-amber-400/80 bg-amber-500/8"   },
  pink:    { icon: "text-pink-400 bg-pink-500/10",     border: "border-pink-500/20 hover:border-pink-500/40",     badge: "text-pink-400 bg-pink-500/10",     tag: "text-pink-400/80 bg-pink-500/8"     },
};

export default function AchievementsSection() {
  const { ref, inView } = useInView({ threshold: 0.05 });

  return (
    <section id="achievements" className="section-padding relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[350px] h-[350px] rounded-full bg-amber-500/5 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div ref={ref}>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="text-xs font-mono text-primary uppercase tracking-widest mb-3"
          >
            06 / Achievements
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-4 section-heading"
          >
            Milestones
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground max-w-xl mb-12"
          >
            Real milestones, honestly earned. No fabricated numbers or fake credentials.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {achievements.map((item, i) => {
              const colors = colorMap[item.color];
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.1 + 0.3 }}
                  whileHover={{ y: -5 }}
                  className={`glass glass-hover rounded-2xl p-5 border ${colors.border} transition-all duration-300`}
                >
                  {/* Header row */}
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-10 h-10 rounded-xl ${colors.icon} flex items-center justify-center flex-shrink-0`}>
                      <Icon size={18} />
                    </div>
                    <span className="text-xs font-mono text-muted-foreground/60">{item.year}</span>
                  </div>

                  {/* Category label */}
                  <p className={`text-xs font-mono px-1.5 py-0.5 rounded inline-block mb-2 ${colors.tag}`}>
                    {item.category}
                  </p>

                  <h3 className="font-bold text-base mb-2 leading-snug">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{item.desc}</p>

                  {/* Badge */}
                  <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${colors.badge}`}>
                    <Star size={10} />
                    {item.badge}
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
