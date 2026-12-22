# Portfolio Visual QA, Interaction & Security Report

**Project:** `ai-engineer-portfolio` (`SAKSHII2915.OS`)  
**Repository:** `https://github.com/Sakshii2915/ai-engineer-portfolio` (local workspace; QA fixes **uncommitted & unpushed**)  
**Date:** 2026-12-23  
**Test URL (local dev server):** `http://127.0.0.1:5173` *(server stopped after QA)*  
**Deployment Status:** **NOT DEPLOYED** — all 3 featured demos (`AgentVerse`, `RAG Document Assistant`, `DataPilot`) honestly display **`OFFLINE`**.

---

## 1. Executive Summary

| Category | Result | Notes |
| --- | --- | --- |
| Console / Page Errors | **PASS** | `0` console errors, `0` page errors across reload & all interactions |
| Responsive Overflow (`1440`, `1280`, `768`, `390`, `360`) | **PASS** | `0px` horizontal overflow at every tested viewport |
| Interaction Testing | **PASS** | 6 UX/polish defects found in pass 1, fixed, and re-verified **6/6 PASS** |
| Accessibility | **PASS** | Keyboard nav, `Escape` handling, ARIA roles/labels, custom SVG focus ring, `prefers-reduced-motion` |
| `npm audit` (Security) | **PASS** | `found 0 vulnerabilities` after safe `vite@^6.4.6` upgrade (no `--force`) |
| Production Build (`npm run build`) | **PASS** | Built cleanly with Vite `v6.4.6` in `4.31s` (`dist/assets/index-OTO1vt3J.js` `219.44 kB` / `66.89 kB` gzip) |
| SQL Guard Client Mirror (`sqlInspector.js`) | **PASS** | All `8/8` presets evaluated as designed |
| Deployment | **HOLD** | No Vercel/cloud deployment created; awaiting explicit user approval |

Visual identity preserved verbatim: deep graphite (`#0A0B0A`), acid lime (`#C6FF3E`), monospace + editorial typography, subtle CSS grid/grain, Developer OS layout.

---

## 2. Browser Visual QA Across 5 Viewports

Inspected against live Vite dev server (`http://127.0.0.1:5173`) via browser subagent (`487cb1d3-0881-4e5e-be8d-a60c2f21b9cc`).

| Viewport | Class | Overflow (`scrollWidth <= clientWidth`) | Observed Layout |
| --- | --- | --- | --- |
| `1440x900` | Desktop | **PASS (`0px`)** | `html.width = 1434px` (`6px` scrollbar). Sidebar (`240px`), hero, terminal, Proof of Work SVGs, Tech Constellation, Command Palette (`576px`) clean. |
| `1280x800` | Laptop | **PASS (`0px`)** | `html.width = 1274px`. Sidebar (`240px`), main (`1034px`), Command Palette (`576px`) clean. |
| `768x1024` | Tablet | **PASS (`0px`)** | `html.width = 762px`. Sidebar collapses to hamburger drawer; Command Palette (`576px`) fits cleanly. |
| `390x844` | Mobile | **PASS (`0px`)** | `html.width = 384px`. Hero H1 (`344px`), Terminal (`344px`), Lab (`344px`), Command Palette (`352px`) fit cleanly. |
| `360x800` | Small Mobile | **PASS (`0px`)** | `html.width = 354px`. Hero H1 (`314px`), Terminal (`314px`), Lab (`314px`), Command Palette (`322px`) fit without page overflow. |

### Host-Verified Screenshots

Both screenshots below are verified by `BROWSER_HOST_FACTS` (`visited_origins: http://127.0.0.1:5173`, `blocked_origins: none`) and inspected directly:

1. **Mobile Hero (`390x844`):** [`final_step_80.png`](file:///C:/Users/saras/.gemini/antigravity/brain/864d840a-9716-437d-b252-9349b63f68bf/browser_evidence/487cb1d3-0881-4e5e-be8d-a60c2f21b9cc/final_step_80.png) — confirms mobile top bar, `I BUILD INTELLIGENCE INTO SOFTWARE.` wrapping cleanly with zero clipping, CTA buttons, and `SYSTEM MANIFEST: VERIFIED` showing real verified backend counts (`45/45`, `36/36`, `40/40`).
2. **Desktop Tech Constellation (`1440x900`, post-fix):** [`final_step_95.png`](file:///C:/Users/saras/.gemini/antigravity/brain/864d840a-9716-437d-b252-9349b63f68bf/browser_evidence/487cb1d3-0881-4e5e-be8d-a60c2f21b9cc/final_step_95.png) — confirms `3/3 DEMOS OFFLINE (PRE-DEPLOY)` badge, `PostgreSQL` selected & focused with lime dashed ring and opaque `#0A0B0A` pill behind label, and clean node connections (`FastAPI`, `Docker`, `SQLAlchemy`).

---

## 3. Defects Found & Fixes Applied

Initial browser QA surfaced **6 real UX / accessibility / polish defects**. All 6 were fixed minimally without redesigning the aesthetic, then **re-verified live in the browser (6/6 PASS)**.

| # | Area | Defect Found (Pass 1) | Fix Applied (Files Modified) | Re-Verify Result |
| --- | --- | --- | --- | --- |
| 1 | Mobile Navigation Drawer | No `Escape` key handler; no close button inside drawer while overlay covered header button; missing dialog ARIA attributes | Added `ESC ✕` close button (`aria-label="Close navigation drawer"`), `role="dialog"`, `aria-modal="true"` in `src/components/WorkspaceSidebar.jsx`; added global `Escape` listener in `src/App.jsx` | **PASS** (`390x844`: `Escape` closes drawer; reopening + clicking `ESC ✕` closes drawer) |
| 2 | Command Palette (`Ctrl+K` / `Cmd+K`) | Searching `"sql"` did not match DataPilot; no direct case-study jump actions | Added project case-study jump actions + `keywords` indexing (`name`, `file`, `subtitle`, `stack`) in `src/components/CommandPalette.jsx` | **PASS** (`"sql"` matches `sql_guard.ast`; `Escape` closes dialog) |
| 3 | DataPilot SQL Guard `<pre>` (Mobile) | Sanitized SQL `<pre>` scrolled horizontally inside card on `360px` | Changed `overflow-x-auto` to `whitespace-pre-wrap break-words` in `src/components/AiSystemsLab.jsx` | **PASS** (`360x800`: wraps cleanly at `231x137px` inside `265px` container, zero horizontal scrollbar) |
| 4 | Proof of Work Architecture SVGs (Mobile) | SVG sub-labels shrank tightly at `360px` | Wrapped `ArchDiagram` in `overflow-x-auto` container with `min-w-[440px]` in `src/components/ProofOfWork.jsx` | **PASS** (`360x800`: readable labels with `0px` page horizontal overflow) |
| 5 | Tech Constellation SVG Nodes | Clicking center of `PostgreSQL` returned `ELEMENT_OCCLUDED` from edges/label; default browser focus box obscured node label text | Added `pointer-events-none` on edges, larger transparent hit circle (`r={6}`), opaque `#0A0B0A` pill `<rect>` behind labels, and custom lime dashed focus ring `<circle>` in `src/components/TechConstellation.jsx` | **PASS** (`1440x900`: direct click selects `PostgreSQL`; `Tab` focus shows dashed lime ring with readable pill label) |
| 6 | Scroll-Reveal Timing | Below-the-fold sections revealed slightly late on fast jumps | Tuned `IntersectionObserver` to `{ threshold: 0.02, rootMargin: '0px 0px 80px 0px' }` in `src/App.jsx` | **PASS** (sections reveal promptly without stalling invisible) |

---

## 4. Interaction & Feature Verification Checklist

- **Command Palette (`Ctrl+K` / `Cmd+K`):** Opens, filters dynamically (including `"sql"` → `sql_guard.ast`), closes cleanly on `Escape`.
- **Interactive Terminal:** All 11 commands (`help`, `about`, `projects`, `skills`, `experience`, `status`, `contact`, `ls`, `whoami`, `open datapilot`, `clear`) verified functional.
- **Proof of Work Case Studies:** Expand/collapse toggles update `aria-expanded`; GitHub links checked by `href`; live demo buttons stay honestly disabled as `OFFLINE`; RAG embedding metric explicitly states **5-document synthetic smoke corpus** caveat (`src/data/projects.js`).
- **AI Systems Lab:** All 3 tabs verified — AgentVerse node graph + failure short-circuit toggle, RAG 5-stage pipeline inspector, DataPilot SQL Guard inspector.
- **Tech Constellation:** Category filter buttons (`All`, `AI & Agentic Systems`, `Backend & Data Layer`, `Containers & Delivery`), click & keyboard `Tab`/`Enter` node selection verified.
- **Navigation & Contact:** Desktop sidebar rail, mobile drawer + backdrop + `ESC ✕` close, honest `NOT SET` placeholders where personal contact values were not supplied.

---

## 5. Accessibility Verification

- **Semantic Headings:** Single `<h1>` and `6` section `<h2>` elements verified in browser pass.
- **ARIA Labels & Roles:** Terminal input (`Terminal command input`), Command Palette (`role="dialog"`, `aria-label="Command palette"`, filter input `Filter commands`), Mobile Drawer (`role="dialog"`, `aria-modal="true"`, `aria-label="Workspace navigation drawer"`, `Close navigation drawer`, `Close menu backdrop`), SVG nodes (`Inspect <Name>`), case-study toggles (`aria-expanded`).
- **Focus Visibility:** Global `:focus-visible { outline: 2px solid #c6ff3e; outline-offset: 2px; }` in [`src/index.css`](file:///C:/Users/saras/.gemini/antigravity/scratch/ai-engineer-portfolio/src/index.css#L64-L67), plus custom SVG lime dashed focus ring in `TechConstellation.jsx` so labels remain unobstructed.
- **Reduced Motion:** Verified in [`src/index.css`](file:///C:/Users/saras/.gemini/antigravity/scratch/ai-engineer-portfolio/src/index.css#L85-L97) — `@media (prefers-reduced-motion: reduce)` sets `scroll-behavior: auto`, disables `.lime-scan-line` animation, forces `.reveal` to `opacity: 1; transform: none; transition: none;`, and caps animation/transition durations to `0.01ms`.

---

## 6. Dependency & Security Audit (`npm audit`)

### Root Cause (Before Fix)

Across all three React frontends (`ai-engineer-portfolio`, `datapilot/frontend`, `rag-document-assistant/frontend`), `npm audit` reported **2 vulnerabilities** (`1 critical`, `1 moderate`) — **both strictly inside `devDependencies`** (dev-server exposure only; not bundled into production static assets):

1. **`vite` (Critical — fixed in `6.4.6`)**: Path traversal in optimized deps `.map` handling (`<=6.4.1`), `launch-editor` Windows advisories (`<=6.4.2` / `<=6.4.3`), cross-origin script execution via custom middleware (`<=6.4.3`), `server.fs.allow` / `server.fs.deny` bypasses (`<=6.4.2` / `<=6.4.3`), and network-exposed dev server RCE (`>=4.0.0 <6.4.6`).
2. **`esbuild <= 0.24.2` (Moderate — transitive via `vite`)**: Allows any website to send requests to the dev server and read responses.

### Safe Fix Applied (No `--force`)

Upgraded `vite` from `5.4.21` to **`^6.4.6`** (`npm install --save-dev "vite@^6.4.6"`) — keeping React `^18.3.1`, Tailwind `^3.4.15`, and `@vitejs/plugin-react` `^4.3.3` intact without running `npm audit fix --force`.

### Verification After Fix (2026-12-23)

```text
> npm audit
found 0 vulnerabilities
```

*(Note: inside the restricted sandbox, `npm audit` failed with `ENOTFOUND registry.npmjs.org`; re-run with network access exited `0` with `found 0 vulnerabilities`.)*

---

## 7. Final Build & Client-Side Unit Check

### Production Build (`npm run build`)

```text
> ai-engineer-portfolio@1.0.0 build
> vite build

vite v6.4.6 building for production...
✓ 1587 modules transformed.
dist/index.html                   0.98 kB │ gzip:  0.54 kB
dist/assets/index-IPUYdKvv.css   21.58 kB │ gzip:  5.11 kB
dist/assets/index-OTO1vt3J.js   219.44 kB │ gzip: 66.89 kB
✓ built in 4.31s
```

### `src/utils/sqlInspector.js` Preset Check (`8/8`)

Executed via `node -e "import('./src/utils/sqlInspector.js')..."` (client-side rule mirror of DataPilot's hardened `sql_validator.py`; clearly labeled in UI as not a live DB execution):

| Preset | `ok` | Result |
| --- | --- | --- |
| `Valid Analytics` | `true` | Missing root LIMIT — `LIMIT 100` injected |
| `CTE Shadow` | `false` | Access to restricted identifier `'query_history'` prohibited |
| `Qualified public.cte` | `false` | Qualified table `'public.evil'` forbidden (CTE skip closed) |
| `pg_read_file()` | `false` | Restricted function `'pg_read_file()'` prohibited |
| `generate_series DoS` | `false` | Restricted function `'generate_series()'` prohibited |
| `Subquery LIMIT` | `true` | Missing root LIMIT — `LIMIT 100` injected (subquery `LIMIT 5` ignored) |
| `LIMIT 0` | `true` | Root `LIMIT 0` clamped to `LIMIT 100` |
| `DROP TABLE` | `false` | Only read-only `SELECT` queries permitted |

---

## 8. Working Tree Status (Not Pushed / Not Deployed)

Modified files in `ai-engineer-portfolio` (`git diff --stat`: `9 files changed, 342 insertions(+), 173 deletions(-)` plus this report):

- `package.json`, `package-lock.json` (`vite@^6.4.6`)
- `src/App.jsx`
- `src/components/AiSystemsLab.jsx`
- `src/components/CommandPalette.jsx`
- `src/components/ProofOfWork.jsx`
- `src/components/TechConstellation.jsx`
- `src/components/WorkspaceSidebar.jsx`
- `src/data/projects.js` (5-document synthetic corpus caveat + `36/36` RAG test count)
- `PORTFOLIO_QA_REPORT.md` *(new)*

### Remaining Actions Requiring Your Approval

1. Commit & push the QA fixes + `vite@^6.4.6` upgrade to `Sakshii2915/ai-engineer-portfolio` (and the `vite@^6.4.6` + RAG script caveat changes in the app repos).
2. Add your real email / LinkedIn URL in `src/data/profile.js` if you want to replace the honest `NOT SET` placeholders.
3. Authorize deployment once staging credentials and hosting (Vercel / Render / HF Spaces / Neon) are ready.
