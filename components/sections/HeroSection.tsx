"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  Github,
  Linkedin,
  Mail,
  Download,
  ArrowRight,
  Code2,
  ChevronDown,
} from "lucide-react";

// --- Animated particle canvas background ---
function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      alpha: number;
      color: string;
    }

    const colors = ["#22d3ee", "#a78bfa", "#34d399", "#818cf8"];
    const particles: Particle[] = Array.from({ length: 80 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 2 + 0.5,
      alpha: Math.random() * 0.5 + 0.1,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    let animFrame: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      // Draw connections
      particles.forEach((a, i) => {
        particles.slice(i + 1).forEach((b) => {
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = "#22d3ee";
            ctx.globalAlpha = (1 - dist / 120) * 0.08;
            ctx.lineWidth = 0.5;
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        });
      });

      animFrame = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animFrame);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}

// --- Typing animation ---
function TypingText({ phrases }: { phrases: string[] }) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[phraseIndex];
    let timeout: NodeJS.Timeout;

    if (!deleting) {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => {
          setDisplayed(current.slice(0, displayed.length + 1));
        }, 60);
      } else {
        timeout = setTimeout(() => setDeleting(true), 2000);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => {
          setDisplayed(displayed.slice(0, -1));
        }, 40);
      } else {
        setDeleting(false);
        setPhraseIndex((i) => (i + 1) % phrases.length);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, phraseIndex, phrases]);

  return (
    <span className="gradient-text-cyan-violet">
      {displayed}
      <span className="animate-cursor-blink">|</span>
    </span>
  );
}

export default function HeroSection() {
  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/shivamxkumar",
      label: "GitHub",
      color: "hover:text-foreground",
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/shivamxkumar23/",
      label: "LinkedIn",
      color: "hover:text-emerald-400",
    },
    {
      icon: Code2,
      href: "https://codeforces.com/profile/shivam_x23",
      label: "Codeforces",
      color: "hover:text-cyan-400",
    },
    {
      icon: Mail,
      href: "mailto:royshivam025@gmail.com",
      label: "Email",
      color: "hover:text-emerald-400",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Particle canvas */}
      <ParticleCanvas />

      {/* Glowing orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-emerald-500/8 blur-[120px] animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-cyan-500/8 blur-[140px] animate-pulse-glow [animation-delay:2s]" />
        <div className="absolute top-3/4 left-1/2 w-[400px] h-[400px] rounded-full bg-emerald-500/5 blur-[100px] animate-pulse-glow [animation-delay:4s]" />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(160 84% 39% / 0.5) 1px, transparent 1px), linear-gradient(90deg, hsl(160 84% 39% / 0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-16 flex flex-col lg:flex-row items-center gap-16 w-full">
        {/* Left: Text */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex-1 text-center lg:text-left"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-emerald-500/20 text-xs text-emerald-400 font-mono mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Available for opportunities
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-[0.9] mb-4"
          >
            Shivam
            <br />
            <span className="gradient-text">Kumar</span>
          </motion.h1>

          {/* Role */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-muted-foreground font-mono mb-3"
          >
            AI Engineer Intern @Xentovia · ECE @ IIIT Surat · BS Data Science @ IIT Madras
          </motion.p>

          {/* Typing subheadline */}
          <motion.div
            variants={itemVariants}
            className="text-xl md:text-2xl font-semibold mb-6 h-8"
          >
            <TypingText
              phrases={[
                "Building Intelligent Systems",
                "Exploring Embedded AI",
                "Crafting Data-Driven Solutions",
                "Engineering the Future",
              ]}
            />
          </motion.div>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed"
          >
            Bridging the worlds of silicon and software — I design systems where
            embedded hardware, artificial intelligence, and elegant code converge
            to solve real-world problems.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8"
          >
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-500 text-white font-semibold hover:opacity-90 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20"
            >
              View Projects
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="https://drive.google.com/file/d/1CPeySHInSTVYJHSb0W9JBQfbKWbkpFZm/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-xl glass glass-hover font-semibold transition-all duration-300"
            >
              <Download size={16} />
              Download CV
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-border hover:border-primary/50 font-semibold transition-all duration-300 hover:bg-primary/5"
            >
              Contact Me
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-3 justify-center lg:justify-start"
          >
            {socialLinks.map(({ icon: Icon, href, label, color }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className={`w-10 h-10 flex items-center justify-center rounded-xl glass glass-hover text-muted-foreground ${color} transition-all duration-200`}
              >
                <Icon size={18} />
              </a>
            ))}
            <div className="h-px w-12 bg-border" />
            <span className="text-xs text-muted-foreground font-mono">let&apos;s connect</span>
          </motion.div>
        </motion.div>

        {/* Right: Profile photo placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
          className="flex-shrink-0"
        >
          <div className="relative">
            {/* Outer ring */}
            <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-emerald-500/20 via-cyan-500/20 to-sky-500/20 blur-xl animate-pulse-glow" />
            <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-br from-emerald-400 via-cyan-500 to-sky-400 opacity-50" />

            {/* Photo container */}
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-3xl glass overflow-hidden">
              {/* Profile photo placeholder */}
              {/* REPLACE THIS: Add your photo as /public/profile.jpg and use <Image src="/profile.jpg" ... /> */}
              <Image
  src="/profile.jpeg"
  alt="Shivam Kumar"
  fill
  className="object-cover"
/>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-4 -right-6 glass border border-emerald-500/30 rounded-xl px-3 py-1.5 text-xs font-semibold text-emerald-400 whitespace-nowrap"
              >
                IIIT Surat
              </motion.div>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute bottom-4 -left-6 glass border border-cyan-500/30 rounded-xl px-3 py-1.5 text-xs font-semibold text-cyan-400 whitespace-nowrap"
              >
                IIT Madras
              </motion.div>
            </div>

            {/* Stats floating card */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-6 -right-6 glass border border-border rounded-2xl px-4 py-3 text-sm"
            >
              <div className="flex gap-4">
                <div className="text-center">
                  <p className="font-bold gradient-text-cyan-violet text-lg">2</p>
                  <p className="text-muted-foreground text-xs">Degrees</p>
                </div>
                <div className="w-px bg-border" />
                <div className="text-center">
                  <p className="font-bold gradient-text-cyan-violet text-lg">5+</p>
                  <p className="text-muted-foreground text-xs">Projects</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
      >
        <span className="text-xs font-mono tracking-widest uppercase">Scroll</span>
        <ChevronDown size={16} className="animate-bounce" />
      </motion.div>
    </section>
  );
}
