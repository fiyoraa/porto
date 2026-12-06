# Muhammad Luthfi Hilmy · Portfolio

Personal portfolio website and interactive Information Systems case studies built with React 19, Vite 6, and Tailwind CSS v4.

## Overview

- **Bilingual (`ID / EN`)**: Switchable between Bahasa Indonesia and English (supports `?lang=en` query parameter).
- **Theme & Navigation**: Dark/light theme toggle, active section scroll indicator across desktop and mobile navigation, and `Ctrl + K` quick command menu.
- **Interactive Case Studies**:
  - `/?demo=coldchain` - Polyglot SQL + MongoDB vaccine cold-chain temperature & SLA penalty workbench.
  - `/?demo=queue` - Object-Oriented Programming (OOP) two-counter queue scheduler simulation.
  - `/?demo=campus-room` - Campus room booking timetable & workflow comparison prototype.

## Local Development

```bash
npm install
npm run dev
```

Run tests and production build:

```bash
npm test
npm run build
```

## Content Configuration

Profile details, coursework pillars, project entries (ID & EN), and contact links are managed in `src/data/portfolioData.js`. Static assets (`profile.jpg`, `cv-muhammad-luthfi-hilmy.pdf`, `favicon.svg`) live in `public/`.
