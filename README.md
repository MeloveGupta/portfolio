# Melove Gupta — Personal Portfolio 🚀

A modern, fast, data-driven personal portfolio website built with **Next.js 16**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**.

🌐 **Live Website:** [melove-gupta.vercel.app](https://melove-gupta.vercel.app)

---

## Features

- 🎨 **Human Mode:** Sleek visual interface featuring dark mode support, subtle animations, interactive tech stack cards, and collapsible experience items.
- 🤖 **Agent Mode:** One-click toggle switch in the bottom navigation bar that instantly renders the entire portfolio as structured Markdown text, optimized for LLMs, scrapers, and AI agents.
- ⚙️ **Single-Source Data Architecture:** 100% of the portfolio content lives in [`app/data/portfolio.json`](app/data/portfolio.json). Both the visual UI and the Agent Mode Markdown generator (`generateMarkdown.ts`) derive dynamically from this JSON.
- 📈 **Interactive GitHub Activity Graph:** Embedded contribution calendar rendered via `react-github-calendar`.
- 📱 **QR Code Sharing:** Built-in modal in the navigation bar to generate instant shareable QR codes carrying user theme preferences.
- 📄 **Dynamic SEO & Metadata:** Dynamically generated sitemap (`sitemap.xml`), robots config (`robots.txt`), and OpenGraph / Twitter preview cards.

---

## Tech Stack

- **Framework:** [Next.js 16 (App Router)](https://nextjs.org)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com), Framer Motion
- **Language:** TypeScript
- **Deployment:** Vercel

---

## Project Structure

```
├── app/
│   ├── components/
│   │   ├── sections/          # Modular section components
│   │   │   ├── registry.tsx   # Dynamic section type mapping & renderer
│   │   │   ├── Hero.tsx
│   │   │   ├── ExperienceSection.tsx
│   │   │   ├── TechStackSection.tsx
│   │   │   ├── ExpandableCardSection.tsx
│   │   │   ├── ProjectSection.tsx
│   │   │   ├── EducationSection.tsx
│   │   │   ├── GithubSection.tsx
│   │   │   ├── PublicationsSection.tsx
│   │   │   ├── ThoughtsSection.tsx
│   │   │   └── ContactSection.tsx
│   │   ├── ExpandableExperienceItem.tsx
│   │   ├── GithubGraph.tsx
│   │   ├── RichText.tsx       # Inline markdown & formatting parser
│   │   ├── Collapsible.tsx    # Smooth height-overflow toggles
│   │   └── icons.tsx          # Icon registry mapping
│   ├── data/
│   │   ├── portfolio.json     # SINGLE SOURCE OF TRUTH content
│   │   └── generateMarkdown.ts# Converts JSON to Agent Mode Markdown
│   ├── page.tsx               # Main layout container
│   ├── layout.tsx             # Root HTML layout & dynamic metadata
│   ├── sitemap.ts             # Dynamic sitemap generator
│   └── robots.ts              # Search crawler rules
├── public/                    # Assets & static images (me.png, otel.png, llm.txt, etc.)
└── package.json
```

---

## Getting Started

### Prerequisites

Ensure you have **Node.js** (v18 or newer) installed.

### Installation

```bash
# Clone the repository
git clone https://github.com/MeloveGupta/portfolio.git
cd portfolio/my-portfolio

# Install dependencies
npm install

# Run the local development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### Building for Production

```bash
# Generate production build
npm run build

# Start production server
npm run start
```

---

## Content Management

To update any text, experiences, projects, skills, or links, simply edit [`app/data/portfolio.json`](app/data/portfolio.json). No component edits or structural changes are required.

Both the visual UI and the AI Agent Markdown view update synchronously upon modifying the JSON file.
