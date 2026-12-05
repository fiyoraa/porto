# Portfolio Website Design — Muhammad Luthfi Hilmy

- **Date:** 2026-12-05
- **Owner:** Muhammad Luthfi Hilmy (Information Systems, Universitas Multi Data Palembang)
- **Status:** Approved

---

## 1. Intent and the Why

Muhammad Luthfi Hilmy is a Semester 5 **Information Systems** student at **Universitas Multi Data Palembang (MDP)** who wants his own personal portfolio website to introduce who he is, show what he has learned and built during college, and make it easy for people (recruiters, internship coordinators, lecturers, and peers) to contact him.

He used a friend's portfolio (`keszl.github.io/portofolio2`) as a benchmark for **content clarity and student honesty**: a straightforward single-page flow where a college student presents their coursework and current learning genuinely without pretentious titles or fake skill-percentage bars. However, two core differences shape Luthfi's portfolio:

1. **Generalist Information Systems Positioning:** Unlike his friend who already narrowed into *Data Analyst*, Luthfi is still exploring his specialization. His academic transcript (GPA ~3.63 through Semester 4, with straight A grades in *Business Process Management*, *Applied Database*, *UI/UX Design*, *OOP I & II*, *Data Structures & Algorithms*, and *Web Development I*) naturally forms a balanced **full-cycle Information Systems** profile—connecting business processes and UI/UX, application logic, and database architecture.
2. **Distinctive Visual Identity ("Warm Paper & Terracotta Architectural Blueprint"):** Visually, this site must look completely distinct from his friend's clean white-and-teal layout. Luthfi chose a hybrid of **Warm Editorial Minimalist** and **System Blueprint Grid** using a **Warm Paper & Terracotta Ink** palette.

---

## 2. Goals, Non-Goals, and Anti-Goals

### Goals
- Deliver a responsive single-page portfolio (`Hero` → `Tentang Saya` → `System Flow & Stack` → `Proyek` → `Kontak`) built with **React (Vite) + Tailwind CSS**.
- Express the **Warm Paper & Terracotta Architectural Blueprint** aesthetic: warm cream drafting-paper surface, subtle architectural grid lines, editorial serif headings paired with crisp monospace system indices (`01 //`, `[IS_MDP · SEM_05]`), terracotta ink accents, and a toggleable **Warm Charcoal Dark Mode**.
- Use **natural, approachable Indonesian** for narrative paragraphs/headings while keeping all **technical skills, roles, and coursework pillars in industry-standard English** (avoiding stiff Indonesian academic translations).
- Centralize all personal info, skill pillars, and project entries in a single well-commented data module (`src/data/portfolioData.js`) so Luthfi can update projects, links, or add a profile photo anytime without editing React layout code.
- Work out-of-the-box for static hosting (GitHub Pages subpath or root domain on Vercel/Netlify).

### Non-Goals
- Backend server, database, or CMS admin panel.
- Multi-page blog or routing system (single-page smooth anchor navigation is sufficient for current scope).
- Server-backed contact form (direct interactive links for Email, WhatsApp, and Instagram + one-click email copy are faster and zero-maintenance).

### Anti-Goals (Failure Modes Even If Technically Functional)
- Visually resembling `keszl.github.io/portofolio2` (white background + teal accent + arched headshot with floating pills).
- Using stiff Indonesian academic course names such as *"Gudang Data"* or *"Pengembangan Aplikasi Bergerak"* instead of *Data Warehousing* and *Mobile App Development*.
- Inventing a narrow specialist job title (e.g., *"Senior Backend Engineer"*) or displaying arbitrary skill percentage bars (`SQL 90%`).
- Rendering dead/broken project buttons or broken image icons when a project has no external URL or when no headshot photo file is provided yet.

---

## 3. Constraints

- **Workspace:** `c:\Users\fihil\OneDrive\Dokumen\from yora\Portoo` (ensure `.superpowers/` brainstorm session directory is excluded via `.gitignore`).
- **Deployment Portability:** Vite must be configured with `base: './'` so built assets load properly whether hosted at `https://<username>.github.io/<repo>/` or a custom root domain.
- **Responsive Range:** Must read cleanly and prevent horizontal overflow from `360px` mobile screens up to `1440px+` desktop monitors.
- **Accessibility:** Sufficient contrast in both Warm Paper (Light) and Warm Charcoal (Dark) themes; keyboard-accessible navigation and theme toggle; `prefers-reduced-motion` respected on subtle transitions.

---

## 4. Approaches Considered

1. **Pure HTML + CSS + Vanilla JS (with separate `data.js`)**
   - *Pros:* Zero build tooling, double-click local preview, instant push to GitHub Pages, zero dependency maintenance.
   - *Cons:* Less modular if expanded into multi-view interactive components later; doesn't showcase modern React project structure on GitHub.
2. **React (Vite) + Tailwind CSS — [Selected by Luthfi]**
   - *Pros:* Clean, reusable component structure (`Navbar`, `Hero`, `AboutSection`, `CapabilitiesBlueprint`, `ProjectsSection`, `ContactSection`), fast dev feedback via Vite, easy styling token management with Tailwind CSS variables, and demonstrates modern web stack familiarity alongside his *Web Development II* coursework.
   - *Cons:* Requires Node.js (`npm run dev` / `npm run build`) and a build/deploy step (e.g., `gh-pages` or GitHub Actions) for GitHub Pages.
3. **Astro (Static Site + Markdown)**
   - *Pros:* Ships zero-JS static HTML by default and supports Markdown case studies cleanly.
   - *Cons:* Introduces `.astro` templating syntax less familiar than standard HTML/React JSX, and Markdown collection setup is unnecessary for 3–5 concise project cards.

**Why React (Vite) + Tailwind CSS was chosen:** Luthfi explicitly selected React (Vite) + Tailwind CSS to build his portfolio on a modern component-based frontend stack while keeping content separated cleanly in a data file.

---

## 5. Design Specification (What Gets Built)

### 5.1 Visual System — "Warm Paper & Terracotta Architectural Blueprint"

- **Color Tokens (CSS Custom Properties for Light/Dark Switching):**
  - **Light Mode (Default — Warm Drafting Paper):**
    - Canvas Background: `#FAF7F2` with a subtle `22px × 22px` architectural grid (`rgba(28, 25, 23, 0.045)`)
    - Elevated Card Surface: `#F4EFE6` / `rgba(255, 255, 255, 0.72)`
    - Structural Hairline Border: `#D6D3D1`
    - Primary Ink: `#1C1917`
    - Secondary Muted Ink: `#57534E`
    - Primary Accent (Terracotta Ink): `#C2410C` (hover `#9A3412`, soft tint badge `#FFEDD5` with border `#FDBA74`)
  - **Dark Mode (Toggleable — Warm Charcoal Blueprint):**
    - Canvas Background: `#141210` with subtle `22px × 22px` grid (`rgba(245, 240, 232, 0.045)`)
    - Elevated Card Surface: `#1E1B18`
    - Structural Hairline Border: `#332E2A`
    - Primary Ink: `#F5F0E8`
    - Secondary Muted Ink: `#A8A29E`
    - Primary Accent (Warm Terracotta/Amber): `#EA580C` / text highlight `#FB923C` (soft tint badge `rgba(234, 88, 12, 0.16)`)
- **Typography (Google Fonts):**
  - **Display / Headings:** Editorial Serif (*Newsreader* or *Fraunces* / *Playfair Display*) — warm, authoritative, distinct from generic tech templates.
  - **Body Copy:** Clean Humanist Sans (*Plus Jakarta Sans*) — highly legible for Indonesian prose.
  - **System Labels / Indices / Coordinates:** Technical Monospace (*JetBrains Mono* or *IBM Plex Mono*) — used for section codes (`01 //`, `02 //`), metadata tags (`[IS_MDP · SEM_05]`), and tech stack chips.

### 5.2 Page Structure & Content (Single-Page Flow)

1. **Sticky Architectural Navbar (`Navbar`)**
   - Left: Monogram/brand label `M. LUTHFI HILMY // PORTFOLIO`
   - Center/Right anchor links: `Tentang`, `Capabilities`, `Proyek`, `Kontak` (collapses cleanly on mobile)
   - Right utility: Light/Dark Blueprint Theme Toggle (`☀ / ☾`, persisted in `localStorage`)

2. **Hero Section (`Hero`)**
   - Top monospace status tag: `[IS_MDP · SEMESTER 05]` + location tag `PALEMBANG, ID`
   - Main serif heading: **Muhammad Luthfi Hilmy**
   - Subtitle: `Information Systems Student · Universitas Multi Data Palembang`
   - Honest Indonesian intro copy: Introducing himself as a Semester 5 Information Systems student exploring how business processes, structured data, and web applications fit together into practical digital solutions—open to project collaboration and IT/IS internship opportunities.
   - Primary CTAs: `Lihat Proyek ↓` (smooth scroll to `#proyek`) and `Hubungi Saya` (scroll to `#kontak`).
   - **Right Column *(Builder's Call)*:** An **Architectural Identity Spec Card** displaying his system focus summary (`Process & UI → Web & OOP → SQL & MongoDB`), campus badge, and optional photo support (`profileImage` in `portfolioData.js` — renders the clean architectural monogram/spec card by default when `null`, or frames his photo cleanly once he drops an image path in).

3. **About & Quick Profile Grid (`AboutSection` — `#tentang`)**
   - Section index: `01 // TENTANG SAYA`
   - **Left (2 concise paragraphs in approachable Indonesian):**
     - Paragraph 1: Studying Information Systems at Universitas Multi Data Palembang, enjoying the full picture of how systems are analyzed, modeled in databases, and translated into user-friendly interfaces.
     - Paragraph 2: Actively building foundations through coursework in database design, object-oriented programming, system analysis, and web/mobile development, while preparing for real-world internship (*magang*) and collaborative projects.
   - **Right (4 Structured Spec Cards, inspired by the clarity of his reference):**
     - `Education`: S1 Information Systems, Universitas Multi Data Palembang (Semester 5) *(Builder's call: optional `gpa` field in `portfolioData.js`, hidden by default unless Luthfi flips `showGpa: true`)*
     - `Core Focus`: Database Architecture, System Analysis & Design, Web Development
     - `Currently Exploring`: Web Development II, Mobile App Development, Data Warehousing
     - `Open For`: IT / Information Systems Internship & Project Collaboration

4. **System Blueprint & Capabilities (`CapabilitiesSection` — `#capabilities`)**
   - Section index: `02 // CAPABILITIES & TOOLS`
   - **Interactive / Visual Blueprint Flow Bar:** Shows how his 3 Information Systems pillars connect end-to-end:
     `[01 System & UI] ──▶ [02 Web & OOP] ──▶ [03 SQL & MongoDB]`
     Clicking or hovering a node highlights the corresponding capability column below (with all 3 visible and readable at rest).
   - **3 Structured Capability Pillars (All Technical Terms in English):**
     1. **System & Product Design:** `System Analysis & Design`, `Business Process Management`, `UI/UX Design`, `Software Engineering`
     2. **Application Development:** `Web Development`, `Object-Oriented Programming (OOP)`, `Data Structures & Algorithms`, `Mobile App Development` *(learning)*
     3. **Database & Data:** `SQL`, `MongoDB`, `Database Modeling`, `Data Warehousing` *(learning)*
   - Zero percentage bars; uses clean monospace/pill tags distinguishing core practiced skills vs `learning` tags.

5. **Projects Showcase (`ProjectsSection` — `#proyek`)**
   - Section index: `03 // PROYEK PILIHAN`
   - **Starter Data Strategy *(Builder's Call)*:** Because Luthfi hasn't finalized which college assignments to write up yet, `src/data/portfolioData.js` ships with **3 ready-to-customize project spec slots** modeled directly on his strongest A-grade MDP subjects:
     - `01 //` **Relational & Document Database Project** (`SQL`, `MongoDB`, `Database Modeling`)
     - `02 //` **Web Application & OOP Coursework** (`Web Development`, `OOP`, `UI/UX Design`)
     - `03 //` **Business Process & Information System Specification** (`System Analysis & Design`, `Business Process Management`)
   - **Card Layout (Editorial + Blueprint Spec):**
     - Left side: Monospace project number (`01 //`), serif title, category/tech badges, honest short description (e.g., coursework context & problem solved), and conditional external action links (`Repository`, `Live Preview`, `Documentation` — rendered **only** when URLs are non-empty).
     - Right side: Architectural "System Highlights" box with 3 concrete bullet points (`Scope / Input`, `Architecture / Method`, `Outcome`), echoing the scannable proof format Luthfi liked in his reference site.
     - Includes a subtle comment guide right inside `src/data/portfolioData.js` showing Luthfi how to edit titles, bullets, or add a 4th project in 30 seconds.

6. **Contact & Footer (`ContactSection` — `#kontak`)**
   - Section index: `04 // KONTAK`
   - Warm closing note in Indonesian inviting collaboration, internship discussions, or casual tech/IS chats.
   - Direct interactive contact cards/buttons with Luthfi's real details:
     - **Email:** `fihilmy@hotmail.com` (`mailto:fihilmy@hotmail.com` + one-click **Copy Email** button with `"Tersalin!"` toast/feedback)
     - **WhatsApp:** `0851-2102-2122` (`https://wa.me/6285121022122`)
     - **Instagram:** `@fhlmy_` (`https://instagram.com/fhlmy_`)
     - *(Optional GitHub / LinkedIn slots in `portfolioData.js`, hidden until filled)*
   - Minimal blueprint footer with copyright year & `Muhammad Luthfi Hilmy · Palembang, ID`.

---

## 6. What Is Left to the Builder

- Exact Tailwind version & Vite setup inside the root workspace (`c:\Users\fihil\OneDrive\Dokumen\from yora\Portoo`).
- Exact Google Fonts pairing (`Newsreader` + `Plus Jakarta Sans` + `JetBrains Mono` recommended) and subtle scroll/hover CSS transitions.
- Icon library (`lucide-react`) for clean technical icons (mail, copy, arrow-up-right, sun/moon, message-circle, instagram).
- Clean README in Indonesian explaining how Luthfi can run `npm run dev`, edit `src/data/portfolioData.js`, add a profile photo, and deploy to GitHub Pages or Vercel.
