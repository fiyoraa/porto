# Muhammad Luthfi Hilmy Portfolio Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a responsive, data-driven single-page portfolio website for Muhammad Luthfi Hilmy (Information Systems, Universitas Multi Data Palembang) in the "Warm Paper & Terracotta Architectural Blueprint" aesthetic with Light/Dark mode.

**Architecture:** Single-page Vite + React application styled with Tailwind CSS v4 and CSS custom property tokens (`[data-theme="light" | "dark"]`) initialized synchronously in `index.html` to prevent theme flash. All personal profile copy, 3-pillar technical capabilities, project entries, and contact channels live in a single documented module (`src/data/portfolioData.js`) consumed by focused section components (`Navbar`, `Hero`, `AboutSection`, `CapabilitiesSection`, `ProjectsSection`, `ContactSection`).

**Tech Stack:** React 19, Vite 6 (`base: './'`), Tailwind CSS v4 (`@tailwindcss/vite`), Vitest + `@testing-library/react` + `@testing-library/jest-dom` + `jsdom`, custom inline SVG icon components (`src/components/Icons.jsx`).

**Spec:** `docs/superpowers/specs/2026-12-05-portfolio-website-design.md`

## Global Constraints

- Workspace root: `c:\Users\fihil\OneDrive\Dokumen\from yora\Portoo`; `.gitignore` MUST exclude `node_modules/`, `dist/`, and `.superpowers/`.
- Static deployment portability: `vite.config.js` MUST set `base: './'` so built assets work on both root domains and GitHub Pages subpaths.
- Copy & language rule: Narrative prose in natural Indonesian; all technical skills, role subtitles, and coursework pillars in industry-standard English (never stiff translations like *"Gudang Data"* or *"Pengembangan Aplikasi Bergerak"*).
- Aesthetic tokens: Light mode canvas `#FAF7F2` + `22px` grid + terracotta `#C2410C` + ink `#1C1917`; Dark mode canvas `#141210` + `22px` grid + terracotta `#EA580C`/`#FB923C` + ink `#F5F0E8`; Google Fonts `Newsreader` (serif display), `Plus Jakarta Sans` (body), and `JetBrains Mono` (indices/tags).
- Performance & Web Interface Guidelines (`vercel-react-best-practices` & `web-design-guidelines`): No barrel imports; explicit ternary (`cond ? <X /> : null`) instead of `&&`; never `transition: all` (list properties explicitly); `prefers-reduced-motion` respected; skip-to-content link `#main-content`; `scroll-mt-24` on anchored sections; `aria-label` on icon-only buttons; `aria-hidden="true"` on decorative SVGs; `tabular-nums` on monospace indices and `text-wrap: balance` on headings.

## Review Focus

1. **Blocked or throwing `localStorage` (private browsing / strict WebView):** `useTheme` and the inline `index.html` boot script must fall back to `'light'` and still toggle in-memory DOM theme without throwing `SecurityError`.
2. **Empty or whitespace `profileImage` (`null`, `""`, `"   "`):** `Hero` must render the Architectural Identity Monogram (`MLH`) spec card and never emit a broken `<img>` tag; when populated (`"./profile.jpg"`), must emit `<img width="320" height="380" alt="...">`.
3. **Privacy default for `showGpa` (`false` vs `true`):** When `showGpa` is `false`, the GPA string (`3.63`) must never render anywhere in the DOM; flipping `showGpa: true` displays it inside the `Education` spec card.
4. **Empty or missing project external URLs (`""`, `null`, `undefined`):** `ProjectsSection` must omit action `<a>` buttons cleanly rather than rendering dead `href=""` or `href="#"` anchors.
5. **Unavailable or rejected `navigator.clipboard.writeText`:** Clicking the Copy Email button must catch clipboard failures gracefully and still announce fallback feedback (`"Email: fihilmy@hotmail.com"`) in an `aria-live="polite"` status region without unhandled promise rejections.

---

### Task 1: Project Scaffolding, Blueprint Theme Tokens & Portfolio Data Module

**Files:**
- Create: `.gitignore`
- Create: `package.json`
- Create: `vite.config.js`
- Create: `index.html`
- Create: `src/index.css`
- Create: `src/test/setup.js`
- Create: `src/data/portfolioData.js`
- Create: `src/hooks/useTheme.js`
- Test: `src/data/__tests__/portfolioData.test.js`
- Test: `src/hooks/__tests__/useTheme.test.jsx`

**Interfaces:**
- Produces:
  - `portfolioData` default/named export in `src/data/portfolioData.js` with exact keys:
    - `owner`: `{ fullName: "Muhammad Luthfi Hilmy", shortBrand: "M. LUTHFI HILMY // PORTFOLIO", initials: "MLH", statusTag: "[IS_MDP · SEMESTER 05]", location: "PALEMBANG, ID", roleSubtitle: "Information Systems Student · Universitas Multi Data Palembang", heroIntro: string, profileImage: null }`
    - `about`: `{ paragraphs: [string, string], showGpa: false, gpa: "3.63 / 4.00", specs: [{ label: "Education" | "Core Focus" | "Currently Exploring" | "Open For", value: string }] }`
    - `systemFlow`: `[{ id: "design" | "app" | "data", code: "01" | "02" | "03", shortLabel: string }]`
    - `pillars`: `[{ id: "design" | "app" | "data", code: "01 //" | "02 //" | "03 //", title: string, summary: string, items: [{ name: string, status: "core" | "learning" }] }]`
    - `projects`: `[{ id: string, code: "01 //" | "02 //" | "03 //", title: string, category: string, description: string, tags: string[], highlights: [string, string, string], links: { repo: string, demo: string, doc: string } }]`
    - `contact`: `{ heading: string, description: string, email: "fihilmy@hotmail.com", whatsappDisplay: "0851-2102-2122", whatsappUrl: "https://wa.me/6285121022122", instagramHandle: "@fhlmy_", instagramUrl: "https://instagram.com/fhlmy_", githubUrl: "", linkedinUrl: "" }`
  - `useTheme() -> { theme: "light" | "dark", toggleTheme: () => void }` in `src/hooks/useTheme.js` using storage key `"portoo-theme:v1"`.

- [ ] **Step 1: Initialize Git, `.gitignore`, Vite + React + Tailwind + Vitest config, and install dependencies**

Create `.gitignore` ignoring `node_modules/`, `dist/`, `.superpowers/`, and `*.local`. Create `package.json` with scripts `"dev": "vite"`, `"build": "vite build"`, `"preview": "vite preview"`, `"test": "vitest run"`, and dependencies `react`, `react-dom`, devDependencies `vite`, `@vitejs/plugin-react`, `tailwindcss`, `@tailwindcss/vite`, `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/jest-dom`. Configure `vite.config.js` with `base: './'`, `@vitejs/plugin-react`, `@tailwindcss/vite`, and Vitest `environment: 'jsdom'` + `setupFiles: './src/test/setup.js'`. Run `git init` and `npm install`.

Run: `npx vitest --version`
Expected: Prints Vitest version with exit code 0.

- [ ] **Step 2: Write failing unit tests for `portfolioData` and `useTheme` (including Review Focus #1)**

Create `src/data/__tests__/portfolioData.test.js` asserting:
- `owner.fullName === "Muhammad Luthfi Hilmy"`, `owner.profileImage === null`, `about.showGpa === false`
- `pillars` has 3 entries (`design`, `app`, `data`) containing `"SQL"`, `"MongoDB"`, `"System Analysis & Design"`, `"UI/UX Design"`, `"Web Development"`, `"Object-Oriented Programming (OOP)"`, plus `status: "learning"` items `"Mobile App Development"` and `"Data Warehousing"`
- Serialized `portfolioData` does NOT match `/Gudang Data|Pengembangan Aplikasi Bergerak/i`
- `contact.email === "fihilmy@hotmail.com"`, `contact.whatsappUrl === "https://wa.me/6285121022122"`, `contact.instagramUrl === "https://instagram.com/fhlmy_"`

Create `src/hooks/__tests__/useTheme.test.jsx` asserting:
- Defaults to `"light"`, sets `document.documentElement.dataset.theme = "light"` and `style.colorScheme = "light"`
- `toggleTheme()` switches to `"dark"`, persists `"dark"` under `"portoo-theme:v1"`, updates `<meta name="theme-color">` from `"#FAF7F2"` to `"#141210"`
- When `window.localStorage.getItem` and `setItem` throw `new Error("SecurityError")`, `useTheme()` still renders `"light"` and toggles to `"dark"` without throwing.

- [ ] **Step 3: Run tests to verify they fail**

Run: `npm test`
Expected: FAIL because `src/data/portfolioData.js` and `src/hooks/useTheme.js` do not exist yet.

- [ ] **Step 4: Implement `index.html`, `src/index.css`, `src/data/portfolioData.js`, and `src/hooks/useTheme.js`**

- In `index.html`: set `lang="id"`, `<meta name="theme-color" content="#FAF7F2" />`, Google Fonts `<link rel="preconnect">` + stylesheet for `Newsreader`, `Plus Jakarta Sans`, and `JetBrains Mono`, title `"Muhammad Luthfi Hilmy — Information Systems Portfolio"`, and synchronous inline `<script>` reading `"portoo-theme:v1"` inside `try/catch` to set `document.documentElement.dataset.theme` and `document.documentElement.style.colorScheme` before first paint.
- In `src/index.css`: `@import "tailwindcss";`, CSS custom properties for Light (`#FAF7F2`, `#F4EFE6`, `#D6D3D1`, `#1C1917`, `#57534E`, `#C2410C`, `#9A3412`, `#FFEDD5`, `#FDBA74`) and `[data-theme="dark"]` (`#141210`, `#1E1B18`, `#332E2A`, `#F5F0E8`, `#A8A29E`, `#EA580C`, `#FB923C`), `22px × 22px` architectural grid background utility, font utility classes, and `@media (prefers-reduced-motion: reduce)` rule disabling smooth scroll and transitions.
- In `src/data/portfolioData.js`: implement the complete documented dataset with Indonesian edit instructions in comments at the top.
- In `src/hooks/useTheme.js`: implement `useTheme()` using lazy `useState` initialization and `try/catch` storage access.

- [ ] **Step 5: Run tests to verify they pass**

Run: `npm test`
Expected: PASS (all tests in `portfolioData.test.js` and `useTheme.test.jsx` green).

- [ ] **Step 6: Commit Task 1**

```powershell
git add .gitignore package.json package-lock.json vite.config.js index.html src/index.css src/test/setup.js src/data/ src/hooks/ docs/ .agents/ skills-lock.json
git commit -m "feat: scaffold Vite React Tailwind project with blueprint theme and portfolio data"
```

---

### Task 2: Architectural Navbar, Hero (with Optional Photo Fallback) & About Section

**Files:**
- Create: `src/components/Icons.jsx`
- Create: `src/components/Navbar.jsx`
- Create: `src/components/Hero.jsx`
- Create: `src/components/AboutSection.jsx`
- Test: `src/components/__tests__/HeroAndAbout.test.jsx`

**Interfaces:**
- Consumes: `portfolioData.owner`, `portfolioData.systemFlow`, `portfolioData.about` from `src/data/portfolioData.js`
- Produces:
  - `Navbar({ brand: string, theme: "light" | "dark", onToggleTheme: () => void })`
  - `Hero({ owner: object, systemFlow: array })`
  - `AboutSection({ about: object })`
  - Named SVG icon components in `src/components/Icons.jsx` (`SunIcon`, `MoonIcon`, `ArrowDownIcon`, `ArrowUpRightIcon`, `MailIcon`, `CopyIcon`, `CheckIcon`, `WhatsAppIcon`, `InstagramIcon`, `MenuIcon`, `CloseIcon`), all carrying `aria-hidden="true"`.

- [ ] **Step 1: Write failing component tests for `Navbar`, `Hero`, and `AboutSection` (including Review Focus #2 & #3)**

Create `src/components/__tests__/HeroAndAbout.test.jsx` asserting:
- `Navbar` renders brand text, navigation links (`#tentang`, `#capabilities`, `#proyek`, `#kontak`), and theme button with accessible `aria-label` that calls `onToggleTheme` on click.
- `Hero` renders `<h1>` `"Muhammad Luthfi Hilmy"`, `"[IS_MDP · SEMESTER 05]"`, `"Information Systems Student · Universitas Multi Data Palembang"`, CTAs linking to `#proyek` and `#kontak`.
- **Review Focus #2:** When `owner.profileImage` is `null` or `"   "`, `container.querySelector("img")` is `null` and the `"MLH"` architectural spec card renders; when `owner.profileImage` is `"./profile.jpg"`, `<img>` renders with `src="./profile.jpg"`, non-empty `alt`, and numeric `width` & `height` attributes.
- **Review Focus #3:** When `about.showGpa` is `false`, `screen.queryByText(/3\.63/)` is `null`; when `about.showGpa` is `true`, `screen.getByText(/3\.63/)` is present in the Education spec card.

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test`
Expected: FAIL (missing `Navbar`, `Hero`, `AboutSection`, `Icons`).

- [ ] **Step 3: Implement `Icons.jsx`, `Navbar.jsx`, `Hero.jsx`, and `AboutSection.jsx`**

- Use explicit ternaries (`hasValidImage ? <img ... /> : <MonogramCard ... />`), never `&&`.
- Give anchored sections `id="tentang"` with `scroll-mt-24`, visible `:focus-visible` outlines in terracotta, explicit transition properties (`transition-[color,background-color,border-color,transform]`), `tabular-nums` on `01 //` indices, and `text-balance` on serif headings.
- Include mobile menu toggle `<button aria-expanded={open} aria-label="...">` in `Navbar` for small viewports.

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test`
Expected: PASS (`HeroAndAbout.test.jsx` + Task 1 tests all green).

- [ ] **Step 5: Commit Task 2**

```powershell
git add src/components/Icons.jsx src/components/Navbar.jsx src/components/Hero.jsx src/components/AboutSection.jsx src/components/__tests__/HeroAndAbout.test.jsx
git commit -m "feat: add architectural navbar, hero with monogram fallback, and about section"
```

---

### Task 3: Interactive System Blueprint Flow & 3-Pillar Capabilities Section

**Files:**
- Create: `src/components/CapabilitiesSection.jsx`
- Test: `src/components/__tests__/CapabilitiesSection.test.jsx`

**Interfaces:**
- Consumes: `portfolioData.systemFlow`, `portfolioData.pillars`
- Produces: `CapabilitiesSection({ systemFlow: array, pillars: array })` anchored at `id="capabilities"` with `scroll-mt-24`.

- [ ] **Step 1: Write failing tests for `CapabilitiesSection`**

Create `src/components/__tests__/CapabilitiesSection.test.jsx` asserting:
- Renders section index `"02 // CAPABILITIES & TOOLS"` and all 3 blueprint flow buttons (`01 System & UI`, `02 Web & OOP`, `03 SQL & MongoDB`) with `aria-pressed="false"` initially.
- Renders all 3 pillar cards (`System & Product Design`, `Application Development`, `Database & Data`) and badges `"learning"` on `"Mobile App Development"` and `"Data Warehousing"` (with zero `%` percentage indicators).
- Clicking the `"03 SQL & MongoDB"` flow button sets its `aria-pressed="true"` and marks the `"data"` pillar card with `data-highlighted="true"` (dimming non-selected pillars subtly while keeping text readable); clicking the same button again resets `aria-pressed="false"` so all pillars return to neutral state.

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test`
Expected: FAIL (`CapabilitiesSection.jsx` missing).

- [ ] **Step 3: Implement `CapabilitiesSection.jsx`**

Implement the horizontal/responsive blueprint connector (`[01 System & UI] ──▶ [02 Web & OOP] ──▶ [03 SQL & MongoDB]`) using native `<button type="button" aria-pressed={...}>` controls and 3 structured architectural pillar cards distinguishing `core` tags from terracotta-tinted `learning` tags.

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test`
Expected: PASS (`CapabilitiesSection.test.jsx` + earlier suites green).

- [ ] **Step 5: Commit Task 3**

```powershell
git add src/components/CapabilitiesSection.jsx src/components/__tests__/CapabilitiesSection.test.jsx
git commit -m "feat: add interactive system blueprint flow and 3-pillar capabilities section"
```

---

### Task 4: Projects Showcase, Contact Section, Full App Assembly & Indonesian Guide

**Files:**
- Create: `src/components/ProjectsSection.jsx`
- Create: `src/components/ContactSection.jsx`
- Create: `src/App.jsx`
- Create: `src/main.jsx`
- Create: `README.md`
- Test: `src/components/__tests__/ProjectsAndContact.test.jsx`
- Test: `src/__tests__/App.test.jsx`

**Interfaces:**
- Consumes: `portfolioData`, `useTheme`, `Navbar`, `Hero`, `AboutSection`, `CapabilitiesSection`
- Produces:
  - `ProjectsSection({ projects: array })` anchored at `id="proyek"`
  - `ContactSection({ contact: object, ownerName: string })` anchored at `id="kontak"`
  - Root `App()` with skip link `<a href="#main-content">` and `<main id="main-content">`

- [ ] **Step 1: Write failing tests for `ProjectsSection`, `ContactSection`, and `<App />` (including Review Focus #4 & #5)**

Create `src/components/__tests__/ProjectsAndContact.test.jsx` asserting:
- Renders all 3 starter projects (`01 //`, `02 //`, `03 //`) with their tags and 3 highlight bullets each.
- **Review Focus #4:** When a project's `links` are `{ repo: "", demo: "", doc: "" }`, zero `<a>` tags render inside that project card; when `links.repo` is `"https://github.com/example/repo"`, renders `<a href="https://github.com/example/repo" target="_blank" rel="noopener noreferrer">`.
- `ContactSection` renders `mailto:fihilmy@hotmail.com`, WhatsApp `https://wa.me/6285121022122`, and Instagram `https://instagram.com/fhlmy_`.
- **Review Focus #5:** Clicking `"Salin Email"` writes `"fihilmy@hotmail.com"` via `navigator.clipboard.writeText` and updates an `[aria-live="polite"]` element with `/tersalin/i`; when `navigator.clipboard` is `undefined` or rejects, clicking `"Salin Email"` does not throw and updates `[aria-live="polite"]` with `"fihilmy@hotmail.com"`.

Create `src/__tests__/App.test.jsx` asserting:
- Renders skip link pointing to `#main-content`, `<main id="main-content">`, all 4 sections (`#tentang`, `#capabilities`, `#proyek`, `#kontak`), and clicking the navbar theme toggle flips `document.documentElement.dataset.theme` from `"light"` to `"dark"`.

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test`
Expected: FAIL (missing `ProjectsSection`, `ContactSection`, `App`).

- [ ] **Step 3: Implement `ProjectsSection.jsx`, `ContactSection.jsx`, `App.jsx`, `main.jsx`, and `README.md`**

- `ProjectsSection.jsx`: Two-column editorial + blueprint spec layout (`01 //` index, serif title, English tech pills, coursework context, conditional external links, and right-hand "System Highlights" box with 3 terracotta-bulleted takeaways).
- `ContactSection.jsx`: Warm closing callout, interactive Email / Copy Email (with `aria-live="polite"` feedback + safe clipboard try/catch) / WhatsApp / Instagram cards, optional GitHub/LinkedIn links hidden when empty, and minimal Palembang footer.
- `App.jsx` & `main.jsx`: Wire `useTheme()` + skip link + `Navbar` + `<main id="main-content">` + sections + footer.
- `README.md`: Clear Bahasa Indonesia guide explaining `npm run dev`, how to edit `src/data/portfolioData.js` (adding projects, links, toggling GPA, adding `public/profile.jpg`), and deploying to Vercel or GitHub Pages.

- [ ] **Step 4: Run full test suite and production Vite build**

Run: `npm test`
Expected: PASS (all test files green).

Run: `npm run build`
Expected: Exit code 0; `dist/index.html` generated with relative `./assets/` paths.

- [ ] **Step 5: Audit UI files against `web-design-guidelines` and commit Task 4**

Review `index.html`, `src/index.css`, and `src/components/*.jsx` against `.agents/skills/web-design-guidelines/references/command.md` (focus states, `aria-label`, `prefers-reduced-motion`, no `transition: all`, explicit ternaries), fix any findings, re-run `npm test` and `npm run build`, then commit:

```powershell
git add src/ README.md
git commit -m "feat: complete portfolio showcase, contact actions, app shell, and Indonesian docs"
```
