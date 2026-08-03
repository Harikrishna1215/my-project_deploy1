# Hari Krishna S - Premium Competition-Grade Portfolio Website

An international competition-level, production-ready React.js portfolio application built for **Hari Krishna S** (Computer Science & Engineering B.E., Aggregate: 90.54%).

![Tech Stack](https://img.shields.io/badge/React-18%2B-61dafb?logo=react)
![Vite](https://img.shields.io/badge/Vite-6%2B-646cff?logo=vite)
![Three.js](https://img.shields.io/badge/Three.js-3D-black?logo=three.js)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12%2B-0055ff?logo=framer)
![EmailJS](https://img.shields.io/badge/EmailJS-Integration-orange)

---

## 🌟 Key Features

- **100% Data-Driven Architecture**: All text, projects, skills, certificates, experience, and links are dynamically loaded from `src/data/*.js`. Absolutely zero hardcoded content inside UI components.
- **3D Canvas Particle Swarm**: Interactive WebGL 3D particle constellation using Three.js & `@react-three/fiber`.
- **Custom Cybernetic Magnetic Cursor**: Smooth spring-animated custom cursor with dynamic hover state expansion.
- **Command Palette (`Ctrl+K`)**: Spotlight-style instant search and command menu to jump to any section or social link.
- **Vibrant Dark Glassmorphism Aesthetic**: Deep obsidian theme with neon cyan, purple, and emerald glows, subtle border gradients, and backdrop blur.
- **Projects Showcase with Case Study Modals**: Interactive category tabs, search input, 3D tilt cards, video hover previews, and full architecture modal popups.
- **Working EmailJS Contact Form**: Complete client-side validation, loading animations, and success confirmation states.
- **Responsive ScrollSpy Navigation**: Sticky glass navbar with active section indicators and mobile menu drawer.
- **Live Local Time Clock**: Displays real-time Bengaluru IST timezone clock in the footer.

---

## 📁 Project Structure

```
hari-krishna-portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/           # Images, videos, animations
│   ├── components/
│   │   ├── layout/       # BackgroundCanvas, CustomCursor, Navbar, Footer, ScrollProgress, CommandPalette
│   │   ├── common/       # GlassCard, SectionHeader, etc.
│   │   └── sections/     # Hero, About, Skills, Projects, Experience, Education, Certificates, CodingProfiles, Services, Testimonials, Blog, Gallery, Contact
│   ├── data/             # ALL EDITABLE CONTENT FILES
│   │   ├── about.js
│   │   ├── projects.js
│   │   ├── skills.js
│   │   ├── experience.js
│   │   ├── education.js
│   │   ├── certificates.js
│   │   ├── achievements.js
│   │   ├── profiles.js
│   │   ├── services.js
│   │   ├── testimonials.js
│   │   ├── blogs.js
│   │   ├── gallery.js
│   │   └── settings.js
│   ├── hooks/            # useScrollSpy, useCommandPalette, useMousePosition
│   ├── utils/            # emailService, iconHelper
│   ├── styles/           # _variables.scss, _mixins.scss, glassmorphism.scss, animations.scss, global.scss
│   ├── pages/            # Home.jsx, NotFound.jsx
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## 🛠️ Quick Start & NPM Commands

```bash
# 1. Clone or navigate to directory
cd C:\Users\haris\.gemini\antigravity\scratch\hari-krishna-portfolio

# 2. Install dependencies (Already pre-installed)
npm install

# 3. Start development server
npm run dev

# 4. Build production bundle
npm run build
```

---

## ✏️ Customization Guide

To edit any content on this portfolio:
1. Open the target data file in `src/data/` (e.g. `src/data/about.js` or `src/data/projects.js`).
2. Modify the exported JSON object or array.
3. Save the file — Vite's hot-reload will instantly reflect the changes without restarting!
