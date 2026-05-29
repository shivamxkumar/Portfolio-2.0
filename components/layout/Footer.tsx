"use client";

import { Github, Linkedin, Mail, Code2 } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "GitHub", href: "#github" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { icon: Github,   href: "https://github.com/shivamxkumar",                    label: "GitHub"   },
  { icon: Linkedin, href: "https://www.linkedin.com/in/shivamxkumar23/",        label: "LinkedIn" },
  { icon: Mail,     href: "mailto:royshivam025@gmail.com",                       label: "Email"    },
  { icon: Code2,    href: "https://codeforces.com/profile/shivam_x23",                  label: "LeetCode" },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border/50 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center">
                <span className="text-white font-bold text-xs tracking-tight">SK</span>
              </div>
              <span className="font-bold tracking-tight">Shivam Kumar</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              ECE @ IIIT Surat · DS @ IIT Madras. Building at the intersection of electronics, AI, and software.
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold mb-3">Navigation</p>
            <div className="grid grid-cols-2 gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors text-left py-0.5"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold mb-3">Connect</p>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center rounded-lg glass glass-hover text-muted-foreground hover:text-foreground transition-all"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border/30 flex items-center justify-center">
          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Shivam Kumar. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
