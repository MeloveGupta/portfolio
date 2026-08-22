<div align="center">

# ⚡ Melove Gupta — Portfolio & Engineering Showcase

**A high-performance, data-driven personal website and AI-agent interface.**

[![Next.js 16](https://img.shields.io/badge/Next.js-16.1-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.0-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vercel Deployment](https://img.shields.io/badge/Vercel-Deploys_Live-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://melove-gupta.vercel.app)

[🌐 Live Portfolio](https://melove-gupta.vercel.app) • [💼 LinkedIn](https://www.linkedin.com/in/melovegupta) • [🐦 X / Twitter](https://x.com/meloovegupta) • [📦 GitHub](https://github.com/MeloveGupta)

</div>

---

## 💡 Overview

This project is a modern, single-source-of-truth portfolio built for **Melove Gupta**. Designed with clean dark/light mode UI components, fluid micro-interactions, responsive containers, and an **Agent Mode** toggle that converts the entire site into structured, AI-consumable Markdown.

### Key Highlights

- ⚡ **Dual Engine Modes:**
  - **Human Mode:** Sleek visual UI featuring glassmorphism elements, dark mode toggles, expandable experience cards, and interactive tech stack categories.
  - **Agent Mode:** Instant single-click toggle rendering the entire portfolio as machine-readable Markdown for LLMs and scrapers.
- 🎯 **Single Source of Truth:** 100% of all personal content, experience history, projects, skills, education, and links live strictly in [`app/data/portfolio.json`](app/data/portfolio.json).
- 🛠️ **Open Source & Projects Spotlight:** Built-in section models showcasing contributions to **CNCF OpenTelemetry** and **LibreOffice**, low-level **Bitcoin byte-parsers**, and **Citation-Grounded Legal RAG** architectures.
- 📊 **GitHub Activity Calendar:** Interactive contribution heatmaps powered by `react-github-calendar`.
- 📲 **Theme-Aware QR Code Modal:** Embedded modal in the floating island navbar generating real-time shareable QR codes that maintain user theme preferences across devices.
- 🚀 **SEO & AI Integration:** Automated dynamic sitemap (`sitemap.xml`), crawler configuration (`robots.txt`), OpenGraph meta cards, and structured [`llm.txt`](public/llm.txt).

---

## 🛠️ Tech Stack & Architecture

### Core Stack
- **Framework:** Next.js 16 (App Router)
- **UI & Animations:** React 19, Framer Motion, Lucide Icons, Simple Icons
- **Styling:** Tailwind CSS v4, Vanilla CSS Design Tokens
- **Analytics:** Vercel Analytics

### Project Directory Structure

```
my-portfolio/
├── app/
│   ├── components/
│   │   ├── sections/                 # Modular section UI components
│   │   │   ├── registry.tsx          # Discriminated section union & renderer
│   │   │   ├── Hero.tsx              # Hero profile & live time widget
│   │   │   ├── ExperienceSection.tsx # Open source & featured experience card
│   │   │   ├── TechStackSection.tsx  # Skill category badges & icons
│   │   │   ├── ExpandableCardSection.tsx # Detailed project & community cards
│   │   │   ├── ProjectSection.tsx    # Featured work-in-progress section
│   │   │   ├── EducationSection.tsx  # Academic background
│   │   │   ├── GithubSection.tsx     # GitHub activity graph integration
│   │   │   └── ContactSection.tsx    # Call-to-action & contact buttons
│   │   ├── ExpandableExperienceItem.tsx # Collapsible experience rows
│   │   ├── GithubGraph.tsx           # GitHub calendar wrapper
│   │   ├── RichText.tsx              # Markdown inline link & formatting parser
│   │   ├── Collapsible.tsx           # Smooth overflow height toggles
│   │   └── icons.tsx                 # Icon registry mapping
│   ├── data/
│   │   ├── portfolio.json            # 📌 SINGLE SOURCE OF TRUTH
│   │   ├── generateMarkdown.ts       # Converts JSON to Agent Mode Markdown
│   │   └── postHelpers.ts            # Blog & helper utilities
│   ├── layout.tsx                    # Root HTML layout & SEO metadata
│   ├── page.tsx                      # Main application page & view switcher
│   ├── sitemap.ts                    # Dynamic sitemap generator
│   └── robots.ts                     # Search engine crawler config
├── public/                           # Static assets, logos, and llm.txt
├── README.md                         # Project documentation
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org) (v18.0 or higher) and `npm` installed.

### Installation

1. **Clone the repository:**
   ```bash
   git clone git@github.com:MeloveGupta/meloove-portfolio.git
   cd meloove-portfolio/my-portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start local development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Verify production build:**
   ```bash
   npm run build
   npm run start
   ```

---

## ⚙️ Content Management Guide

All portfolio content is driven exclusively through [`app/data/portfolio.json`](app/data/portfolio.json).

To update your portfolio:
1. Open [`app/data/portfolio.json`](app/data/portfolio.json).
2. Modify text, experience items, project descriptions, skills, or social links.
3. Save the file — both the visual UI and the AI Agent Markdown view update automatically.

No changes to TSX components or layout logic are required!

---

<div align="center">

Made with ❤️ by **Melove Gupta** • Powered by Next.js & Vercel

</div>
