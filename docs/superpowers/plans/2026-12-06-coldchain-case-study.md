# ColdChain Rx & Portfolio Polish Implementation Plan

> **For agentic workers:** Inline execution (`executing-plans`) with TDD.

**Goal:** Ship interactive ColdChain Rx (SQL + MongoDB pharmaceutical cold-chain lab), attach its real screenshot to Project #1, enable GitHub (`fiyoraa`) + 1-page test CV PDF (`cvUrl`) + `favicon.svg` + Open Graph tags.

**Spec:** `docs/superpowers/specs/2026-12-06-coldchain-case-study-design.md`

1. **Assets & Metadata:** Create `public/favicon.svg`, generate valid 1-page PDF `public/cv-muhammad-luthfi-hilmy.pdf`, update `index.html` with favicon & OG metadata.
2. **ColdChain Rx Data & Query Engine (`src/data/coldChainData.js`):** 3 realistic pharmaceutical shipments (`SHP-2041` Hepatitis B Vaccine breach, `SHP-2044` Insulin Glargine compliant, `SHP-2048` Biologic Reagent `-20°C` v2 sensor fault) + deterministic SQL query runner (Chain-of-Custody `LAG()` transit audit, SLA Penalty `JOIN` exposure, Foreign-Key integrity schema) & MongoDB aggregation runner (Cold-Chain Excursion Window `$match/$group`, Polymorphic Schema Diff `v1.2` vs `v2.4`) + unit tests.
3. **Interactive `<ColdChainLab />` & Portfolio Wiring:** Build `src/components/ColdChainLab.jsx` (Operate-mode precision UI: shipment switcher, temperature threshold SVG chart, side-by-side/tabbed SQL Audit & MongoDB Telemetry inspector, `← Kembali ke Portofolio`), add `?demo=coldchain` URL state in `App.jsx`, add `cvUrl` button in `Hero.jsx` & `ContactSection.jsx`, add `image` + internal `demo` action support in `ProjectsSection.jsx`, update `portfolioData.js` with `https://github.com/fiyoraa` and `cvUrl`.
4. **Real Screenshot & QA:** Capture `http://localhost:5173/?demo=coldchain` into `public/projects/coldchain-rx.png`, run `npm test`, `npm run build`, and `impeccable detect`.
