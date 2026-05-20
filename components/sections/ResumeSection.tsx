"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import { Download, Eye, X, FileText, ExternalLink } from "lucide-react";

export default function ResumeSection() {
  const [previewOpen, setPreviewOpen] = useState(false);
  const { ref, inView } = useInView({ threshold: 0.1 });

  const highlights = [
    { label: "Academic Background", value: "Dual Degree — ECE + Data Science" },
    { label: "Institutions", value: "IIIT Surat & IIT Madras" },
    { label: "Core Domains", value: "Embedded Systems, AI/ML, Data Science" },
    { label: "Programming", value: "C++, Python, JavaScript" },
    { label: "Status", value: "Open to Internships & Opportunities" },
  ];

  return (
    <section id="resume" className="section-padding relative overflow-hidden">
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] rounded-full bg-violet-500/5 blur-[80px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div ref={ref}>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="text-xs font-mono text-primary uppercase tracking-widest mb-3"
          >
            08 / Resume
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-12 section-heading"
          >
            Download CV
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Left: Resume card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="relative"
            >
              {/* Resume card preview */}
              <div className="glass rounded-2xl overflow-hidden border border-border group hover:border-primary/30 transition-all duration-300">
                {/* Header bar */}
                <div className="bg-gradient-to-r from-cyan-500/20 to-violet-600/20 p-4 flex items-center gap-2 border-b border-border">
                  <div className="w-3 h-3 rounded-full bg-red-500/70" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/70" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/70" />
                  <span className="ml-2 text-xs font-mono text-muted-foreground">shivam_kumar_cv.pdf</span>
                </div>

                {/* Simulated resume content */}
                <div className="p-6 space-y-4">
                  <div className="text-center mb-4">
                    <div className="text-xl font-bold gradient-text">Shivam Kumar</div>
                    <div className="text-xs text-muted-foreground font-mono mt-1">
                      ECE @ IIIT Surat · DS @ IIT Madras
                    </div>
                  </div>

                  {["Education", "Skills", "Projects", "Interests"].map((section, i) => (
                    <div key={section} className="space-y-1.5">
                      <div className="h-2 w-16 bg-gradient-to-r from-cyan-500/40 to-violet-600/40 rounded" />
                      {[...Array(i === 1 ? 2 : 3)].map((_, j) => (
                        <div
                          key={j}
                          className="h-1.5 rounded bg-muted/60 shimmer"
                          style={{ width: `${60 + Math.random() * 35}%` }}
                        />
                      ))}
                    </div>
                  ))}
                </div>

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 rounded-2xl">
                  <button
                    onClick={() => setPreviewOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
                  >
                    <Eye size={15} />
                    Preview
                  </button>
                  <a
                    href="https://drive.google.com/file/d/1CPeySHInSTVYJHSb0W9JBQfbKWbkpFZm/view?usp=drive_link"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-xl glass font-semibold text-sm hover:bg-muted/50 transition-colors"
                  >
                    <Download size={15} />
                    Download
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Right: Info + Actions */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="space-y-6"
            >
              <div>
                <h3 className="text-xl font-bold mb-2">What&apos;s inside</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  A concise overview of my academic background, technical skills, projects, and interests. Built to communicate clearly and honestly.
                </p>
              </div>

              {/* Highlights */}
              <div className="space-y-2">
                {highlights.map(({ label, value }) => (
                  <div key={label} className="flex items-start gap-3 py-2 border-b border-border/30">
                    <span className="text-muted-foreground text-xs w-32 flex-shrink-0">{label}</span>
                    <span className="text-sm font-medium">{value}</span>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => setPreviewOpen(true)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl glass glass-hover font-semibold text-sm"
                >
                  <Eye size={16} />
                  Preview Resume
                </button>
                <a
                  href="https://drive.google.com/file/d/1CPeySHInSTVYJHSb0W9JBQfbKWbkpFZm/view?usp=drive_link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-500 text-white font-semibold text-sm hover:opacity-90 transition-opacity"
                >
                  <Download size={16} />
                  Download PDF
                </a>
              </div>

              {/* Note */}
              <div className="text-xs text-muted-foreground/70 font-mono p-3 rounded-xl bg-muted/30 border border-border/30">
                <span className="text-amber-400">NOTE:</span> Add your actual resume.pdf to the{" "}
                <code className="bg-muted px-1 py-0.5 rounded">/public</code> folder to enable downloading.
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Preview Modal */}
      <AnimatePresence>
        {previewOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setPreviewOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass rounded-2xl border border-border max-w-3xl w-full max-h-[85vh] overflow-hidden flex flex-col"
            >
              <div className="flex items-center justify-between p-4 border-b border-border">
                <div className="flex items-center gap-2">
                  <FileText size={16} className="text-primary" />
                  <span className="font-semibold text-sm">Resume Preview</span>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground px-2 py-1 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <ExternalLink size={12} />
                    Open
                  </a>
                  <a
                    href="https://drive.google.com/file/d/1CPeySHInSTVYJHSb0W9JBQfbKWbkpFZm/view?usp=drive_link"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg bg-primary text-primary-foreground font-semibold"
                  >
                    <Download size={12} />
                    Download
                  </a>
                  <button
                    onClick={() => setPreviewOpen(false)}
                    className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-muted/50 transition-colors text-muted-foreground hover:text-foreground"
                  >
                    <X size={15} />
                  </button>
                </div>
              </div>
              <div className="flex-1 bg-muted/20">
  <iframe
    src="https://drive.google.com/file/d/1CPeySHInSTVYJHSb0W9JBQfbKWbkpFZm/preview"
    width="100%"
    height="100%"
    className="min-h-[70vh]"
  />
</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
