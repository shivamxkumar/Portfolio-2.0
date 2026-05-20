"use client";

import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { BookOpen, Clock, Tag, ArrowRight } from "lucide-react";

// ============================================================
// BLOG / INSIGHTS — Replace with real posts when you write them
// These are honest placeholder topics around your journey
// ============================================================
const posts = [
  {
    id: 1,
    title: "Why I Chose to Study Two Degrees Simultaneously",
    excerpt:
      "Reflections on the decision to pursue B.Tech ECE at IIIT Surat alongside the BS Data Science program at IIT Madras — the rationale, the challenge, and what I've learned so far.",
    tag: "Reflection",
    readTime: "5 min read",
    color: "cyan",
    status: "planned",
  },
  {
    id: 2,
    title: "Getting Started with Embedded Systems as a Student",
    excerpt:
      "My notes from early explorations in microcontrollers, Arduino projects, and the surprisingly steep learning curve between theoretical electronics and working hardware.",
    tag: "Embedded Systems",
    readTime: "7 min read",
    color: "violet",
    status: "planned",
  },
  {
    id: 3,
    title: "Understanding Gradient Descent: The Math Behind ML",
    excerpt:
      "A student's attempt to explain gradient descent from first principles — breaking down the calculus, the intuition, and why it actually works in practice.",
    tag: "Machine Learning",
    readTime: "8 min read",
    color: "emerald",
    status: "planned",
  },
];

const colorMap: Record<string, { tag: string; border: string; arrow: string }> = {
  cyan: { tag: "text-cyan-400 bg-cyan-500/10", border: "border-cyan-500/20 hover:border-cyan-500/40", arrow: "text-cyan-400" },
  violet: { tag: "text-violet-400 bg-violet-500/10", border: "border-violet-500/20 hover:border-violet-500/40", arrow: "text-violet-400" },
  emerald: { tag: "text-emerald-400 bg-emerald-500/10", border: "border-emerald-500/20 hover:border-emerald-500/40", arrow: "text-emerald-400" },
};

export default function BlogSection() {
  const { ref, inView } = useInView({ threshold: 0.05 });

  return (
    <section id="blog" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[350px] h-[350px] rounded-full bg-emerald-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div ref={ref}>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="text-xs font-mono text-primary uppercase tracking-widest mb-3"
          >
            09 / Blog
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-4 section-heading"
          >
            Insights & Notes
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground max-w-xl mb-4"
          >
            Thoughts on learning, building, and navigating the world of engineering and data science.
          </motion.p>

          {/* Coming soon notice */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.25 }}
            className="mb-10 p-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-emerald-400/80 text-xs font-mono inline-flex items-center gap-2"
          >
            <span>📝</span>
            <span>Blog posts coming soon — topics planned, writing in progress</span>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {posts.map((post, i) => {
              const colors = colorMap[post.color];

              return (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.1 + 0.3 }}
                  whileHover={{ y: -5 }}
                  className={`glass glass-hover rounded-2xl p-5 border ${colors.border} transition-all duration-300 group flex flex-col cursor-pointer opacity-75`}
                >
                  {/* Status badge */}
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-xs font-mono px-2 py-0.5 rounded-full ${colors.tag} flex items-center gap-1`}>
                      <Tag size={9} />
                      {post.tag}
                    </span>
                    <span className="text-[10px] text-muted-foreground/60 font-mono px-1.5 py-0.5 rounded border border-border/40">
                      planned
                    </span>
                  </div>

                  <h3 className="font-bold text-base leading-snug mb-3 flex-1">
                    {post.title}
                  </h3>

                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between pt-3 border-t border-border/30">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Clock size={11} />
                      {post.readTime}
                    </div>
                    <span className={`flex items-center gap-1 text-xs font-medium ${colors.arrow} opacity-0 group-hover:opacity-100 transition-opacity`}>
                      <BookOpen size={11} />
                      Coming soon
                      <ArrowRight size={11} />
                    </span>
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
