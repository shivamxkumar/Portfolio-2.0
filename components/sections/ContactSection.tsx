"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "@/hooks/useInView";
import {
  Mail,
  Github,
  Linkedin,
  Send,
  MapPin,
  MessageSquare,
  Code2,
} from "lucide-react";
import { toast } from "sonner";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "royshivam025@gmail.com",
    href: "mailto:royshivam025@gmail.com",
    color: "cyan",
    desc: "Best for professional inquiries",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/shivamxkumar",
    href: "https://github.com/shivamxkumar",
    color: "violet",
    desc: "See my code and projects",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/shivamxkumar23",
    href: "https://linkedin.com/in/shivamxkumar23",
    color: "emerald",
    desc: "Connect professionally",
  },
  {
    icon: Code2,
    label: "Codeforces",
    value: "codeforces.com/u/shivam_x23",
    href: "https://codeforces.com/profile/shivam_x23",
    color: "amber",
    desc: "Competitive programming",
  },
];

const colorMap: Record<string, { icon: string; border: string }> = {
  cyan: { icon: "text-cyan-400 bg-cyan-500/10", border: "border-cyan-500/20 hover:border-cyan-500/40" },
  violet: { icon: "text-violet-400 bg-violet-500/10", border: "border-violet-500/20 hover:border-violet-500/40" },
  emerald: { icon: "text-emerald-400 bg-emerald-500/10", border: "border-emerald-500/20 hover:border-emerald-500/40" },
  amber: { icon: "text-amber-400 bg-amber-500/10", border: "border-amber-500/20 hover:border-amber-500/40" },
};

export default function ContactSection() {
  const { ref, inView } = useInView({ threshold: 0.05 });
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setSending(true);
    // Simulate send — replace with real email service (Resend, EmailJS, Formspree, etc.)
    await new Promise((r) => setTimeout(r, 1400));
    setSending(false);
    toast.success("Message sent! I'll get back to you soon.");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[400px] h-[400px] rounded-full bg-cyan-500/5 blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-violet-500/5 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div ref={ref}>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="text-xs font-mono text-primary uppercase tracking-widest mb-3"
          >
            10 / Contact
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-4 section-heading"
          >
            Get In Touch
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground max-w-xl mb-12"
          >
            Open to internship opportunities, project collaborations, or just a good technical conversation. I respond to every genuine message.
          </motion.p>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Left: Contact info + links */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="lg:col-span-2 space-y-5"
            >
              {/* Location */}
              <div className="glass rounded-2xl p-5 border border-border flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin size={17} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Location</p>
                  <p className="font-semibold text-sm">India (Open to Remote)</p>
                </div>
              </div>

              {/* Status */}
              <div className="glass rounded-2xl p-5 border border-emerald-500/20 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
                  <MessageSquare size={17} className="text-emerald-400" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <p className="text-xs text-emerald-400 font-mono">Available</p>
                  </div>
                  <p className="font-semibold text-sm">Open to Internships</p>
                </div>
              </div>

              {/* Social links */}
              <div className="space-y-3">
                {contactLinks.map(({ icon: Icon, label, value, href, color, desc }) => {
                  const colors = colorMap[color];
                  return (
                    <motion.a
                      key={label}
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      whileHover={{ x: 4 }}
                      className={`flex items-center gap-3 glass glass-hover rounded-xl p-4 border ${colors.border} transition-all duration-200 group`}
                    >
                      <div className={`w-9 h-9 rounded-xl ${colors.icon} flex items-center justify-center flex-shrink-0`}>
                        <Icon size={17} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-muted-foreground">{label} · {desc}</p>
                        <p className="text-sm font-medium truncate group-hover:text-primary transition-colors">{value}</p>
                      </div>
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>

            {/* Right: Contact form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="lg:col-span-3"
            >
              <div className="glass rounded-2xl border border-border overflow-hidden">
                {/* Form header */}
                <div className="bg-gradient-to-r from-cyan-500/10 to-violet-600/10 px-6 py-4 border-b border-border">
                  <div className="flex items-center gap-2">
                    <Send size={15} className="text-primary" />
                    <span className="font-semibold text-sm">Send a Message</span>
                  </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-muted-foreground mb-1.5 font-medium">
                        Name <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        required
                        className="w-full px-4 py-2.5 rounded-xl bg-muted/40 border border-border focus:border-primary/50 focus:bg-muted/60 outline-none transition-all text-sm placeholder:text-muted-foreground/40"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-muted-foreground mb-1.5 font-medium">
                        Email <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        required
                        className="w-full px-4 py-2.5 rounded-xl bg-muted/40 border border-border focus:border-primary/50 focus:bg-muted/60 outline-none transition-all text-sm placeholder:text-muted-foreground/40"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-muted-foreground mb-1.5 font-medium">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="What's this about?"
                      className="w-full px-4 py-2.5 rounded-xl bg-muted/40 border border-border focus:border-primary/50 focus:bg-muted/60 outline-none transition-all text-sm placeholder:text-muted-foreground/40"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-muted-foreground mb-1.5 font-medium">
                      Message <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project, opportunity, or just say hi..."
                      required
                      rows={5}
                      className="w-full px-4 py-2.5 rounded-xl bg-muted/40 border border-border focus:border-primary/50 focus:bg-muted/60 outline-none transition-all text-sm placeholder:text-muted-foreground/40 resize-none"
                    />
                  </div>

                  {/* Note about form service */}
                  <p className="text-[10px] text-muted-foreground/50 font-mono">
                    NOTE: Wire up a real email service (Resend, Formspree, EmailJS) in ContactSection.tsx to activate form submission.
                  </p>

                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-500 text-white font-semibold transition-all hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {sending ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
