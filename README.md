# Shivam Yadav — Personal Portfolio

A world-class, premium personal portfolio website built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

🌐 **Live:** [shivamyadav.in](https://shivamyadav.in)

---

## ✨ Features

- **Stunning Hero Section** — particle canvas, typing animation, floating badges
- **Animated Timeline** — education journey with dual-degree highlight
- **Skills Cards** — categorized, no fake progress bars
- **Projects Showcase** — filterable cards with category tags
- **GitHub Integration** — contribution graph + stats via GitHub APIs
- **Resume Module** — preview modal + PDF download
- **Blog Section** — structured for future writing
- **Contact Form** — ready for email service integration
- **Dark / Light Mode** — system-aware with manual toggle
- **Loading Screen** — premium branded splash
- **Custom Cursor** — subtle dot + follower (desktop only)
- **Scroll Progress Bar** — gradient top indicator
- **Custom Scrollbar** — themed to brand colors
- **SEO Optimized** — metadata, OpenGraph, Twitter cards
- **Fully Responsive** — mobile-first design
- **Glassmorphism** — throughout all cards and UI
- **Smooth Animations** — Framer Motion throughout

---

## 🗂 Project Structure

```
portfolio/
├── app/
│   ├── fonts/              # Geist font files (add GeistVF.woff, GeistMonoVF.woff)
│   ├── globals.css         # Global styles, CSS variables, utilities
│   ├── layout.tsx          # Root layout with metadata, fonts, providers
│   ├── page.tsx            # Main page (assembles all sections)
│   └── not-found.tsx       # Custom 404 page
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # Responsive navbar with mobile menu
│   │   └── Footer.tsx      # Footer with nav, socials, copyright
│   ├── providers/
│   │   └── ThemeProvider.tsx
│   ├── sections/
│   │   ├── HeroSection.tsx         # Particle canvas, typing animation, CTA
│   │   ├── AboutSection.tsx        # Bio, interests, current status
│   │   ├── EducationSection.tsx    # Animated timeline
│   │   ├── SkillsSection.tsx       # Categorized skill cards + marquee
│   │   ├── ProjectsSection.tsx     # Filterable project cards
│   │   ├── CurrentFocusSection.tsx # "Currently Exploring" cards
│   │   ├── AchievementsSection.tsx # Milestone cards (editable)
│   │   ├── GitHubSection.tsx       # Contribution graph + stats
│   │   ├── ResumeSection.tsx       # Preview modal + download
│   │   ├── BlogSection.tsx         # Blog post cards (planned)
│   │   └── ContactSection.tsx      # Contact form + social links
│   └── ui/
│       ├── CustomCursor.tsx        # Dot + follower cursor
│       ├── ScrollProgress.tsx      # Top progress bar
│       └── LoadingScreen.tsx       # Branded splash screen
├── hooks/
│   └── useInView.ts        # Intersection Observer hook for scroll reveals
├── lib/
│   └── utils.ts            # cn() utility for className merging
├── public/
│   ├── resume.pdf          # ← ADD YOUR RESUME HERE
│   ├── profile.jpg         # ← ADD YOUR PHOTO HERE
│   ├── robots.txt
│   ├── sitemap.xml
│   └── site.webmanifest
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 2. Add font files

Download **Geist** fonts from [vercel.com/font](https://vercel.com/font) and place them in `app/fonts/`:
- `app/fonts/GeistVF.woff`
- `app/fonts/GeistMonoVF.woff`

> **Alternative:** Replace `localFont` in `app/layout.tsx` with Google Fonts or a CDN version.

### 3. Run the dev server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

---

## 🎨 Customization Checklist

### Essential (do these first)

- [ ] **GitHub username** — Update `GITHUB_USERNAME` in `components/sections/GitHubSection.tsx`
- [ ] **Social links** — Update all `href` values in:
  - `HeroSection.tsx` (socialLinks array)
  - `ContactSection.tsx` (contactLinks array)
  - `Footer.tsx` (socialLinks array)
- [ ] **Email** — Replace `shivam@shivamyadav.in` everywhere
- [ ] **LinkedIn URL** — Replace `linkedin.com/in/shivamyadav`
- [ ] **LeetCode URL** — Replace `leetcode.com/shivamyadav`

### Add your content

- [ ] **Profile photo** — Add `/public/profile.jpg`, replace the initials placeholder in `HeroSection.tsx`
- [ ] **Resume** — Add `/public/resume.pdf`
- [ ] **Real projects** — Edit the `projects` array in `ProjectsSection.tsx`
- [ ] **Real achievements** — Edit the `achievements` array in `AchievementsSection.tsx`
- [ ] **Blog posts** — Edit `posts` in `BlogSection.tsx` when ready

### Wire up the contact form

Replace the simulated submit in `ContactSection.tsx` with a real email service:

**Option A — Resend (recommended)**
```bash
npm install resend
```
Create an API route at `app/api/contact/route.ts` and call it from the form.

**Option B — Formspree**
Replace `onSubmit` with a `fetch` to your Formspree endpoint.

**Option C — EmailJS**
Use `emailjs-com` package for client-side sending.

### OpenGraph image

Add a `/public/og-image.png` (1200×630px) for social sharing previews.

---

## 🚢 Deployment

### Vercel (recommended — zero config)

```bash
npm install -g vercel
vercel
```

Or connect your GitHub repo to [vercel.com](https://vercel.com) for automatic deployments.

### Netlify

```bash
npm run build
# Upload the `.next` folder or use Netlify Git integration
```

### Environment variables (if using contact form API)

Create `.env.local`:
```env
RESEND_API_KEY=your_key_here
CONTACT_EMAIL=shivam@shivamyadav.in
```

---

## 🎨 Design System

### Colors
| Name | Value | Usage |
|------|-------|-------|
| Cyan | `#06b6d4` | Primary accent, links |
| Violet | `#8b5cf6` | Secondary accent, gradients |
| Emerald | `#10b981` | Status, success |
| Amber | `#f59e0b` | Warnings, placeholders |

### Fonts
- **Sora** — Primary display and body font
- **Geist** — Clean secondary sans-serif
- **Geist Mono** — Code blocks, labels, badges

### CSS Utilities
```css
.glass          /* Glassmorphism card style */
.glass-hover    /* Hover state for glass cards */
.gradient-text  /* 3-color rainbow gradient text */
.gradient-text-cyan-violet  /* Cyan→Violet gradient text */
.glow-cyan / .glow-violet / .glow-emerald  /* Box shadow glows */
.section-padding  /* Consistent section spacing */
```

---

## 🔧 Tech Stack

| Tech | Version | Purpose |
|------|---------|---------|
| Next.js | 14.2 | Framework, routing, SSR |
| React | 18 | UI library |
| TypeScript | 5 | Type safety |
| Tailwind CSS | 3.4 | Utility-first styling |
| Framer Motion | 11 | Animations |
| next-themes | 0.3 | Dark/light mode |
| sonner | 1.4 | Toast notifications |
| lucide-react | 0.383 | Icons |

---

## 📄 License

Personal use. Built for Shivam Yadav's portfolio at [shivamyadav.in](https://shivamyadav.in).

---

> Built with care. No fake experience. No lorem ipsum. No compromises.
