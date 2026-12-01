# TGPU GCC Match – AWS KiroWeen 2026

> AI-assisted business matching connecting Malaysian exporters with GCC distributors, buyers, and strategic partners.

**Hackathon:** AWS KiroWeen 2026  
**Team:** TGPU  
**Branch:** `kiroween-2026-improvements`  
**Status:** Working prototype · runs entirely in the browser · no backend or paid services required  
**Licence:** MIT

---

## Quick Start

```bash
git clone <repo-url>
cd tgpu-kiroween-2026
npm ci
npm run build   # TypeScript check + production build
npm run dev     # Dev server on http://localhost:5173
```

### GitHub Codespaces

1. Open the repository in a Codespace.
2. Run `npm ci && npm run dev` in the terminal.
3. When Vite starts on port **5173**, Codespaces shows a **"Open in Browser"** toast — click it.  
   Alternatively: go to the **Ports** tab, find port 5173, and click the globe icon.

---

## Features

| Feature | Detail |
|---|---|
| Landing page | Hero, stats, "How it works" steps, market context section, featured companies, CTA |
| Company directory | 16 demo companies + user-registered; searchable and filterable by country, sector, role, partnership type; sortable 5 ways |
| Matching engine | Weighted rule engine scores every candidate 0–100 with a per-factor breakdown |
| Match explanations | Each recommendation includes a plain-language explanation of *why* it matches |
| **Market entry insight** | When the candidate's country is in the source's target markets, a specific access note is surfaced |
| **Partnership recommendation** | For strong matches (≥60), the highest-priority shared partnership type is recommended |
| **Risk indicator** | Lopsided matches (score ≥40 but only one strong factor) carry a plain-language warning |
| Company profiles | Full detail pages: about, products, certifications, contact, top matches, demo/user badge |
| Partnership enquiry | In-app enquiry form with keyboard accessibility (Escape closes, focus trap); saved to localStorage |
| Shortlist / Dashboard | Bookmark companies; view shortlist, enquiries, and registered profiles |
| Registration form | Add your own company; enters the matching pool immediately; character counter on description |
| Demo data clarity | Every seed company carries a "Demo Data" badge; user profiles carry "Your Profile" badge |
| 404 page | Catch-all route with helpful navigation |
| Responsive design | Mobile (≥320 px), tablet, and desktop layouts |

---

## Architecture

```
tgpu-kiroween-2026/
├── .kiro/
│   ├── steering/
│   │   └── product.md              # Product constraints and branding rules
│   └── specs/
│       ├── requirements.md         # Functional and non-functional requirements
│       ├── design.md               # Component hierarchy, data model, engine design
│       └── tasks.md                # Sprint task tracker with completion status
├── src/
│   ├── data/
│   │   └── companies.ts            # 16 demo company profiles + isDemo flag + localStorage keys
│   ├── lib/
│   │   ├── matcher.ts              # Rule-based scoring engine (4 factors → 0-100 + 3 new signals)
│   │   └── storage.ts              # localStorage helpers with backwards-compat migration
│   ├── components/
│   │   ├── Layout.tsx
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── CompanyCard.tsx         # Demo/user badge added
│   │   ├── MatchCard.tsx
│   │   ├── ScoreBreakdown.tsx      # Market entry insight, partnership recommendation, risk flag
│   │   └── InquiryModal.tsx        # Escape key + backdrop click dismiss; focus management
│   └── pages/
│       ├── LandingPage.tsx         # + How it works, market context
│       ├── DirectoryPage.tsx       # + Sort, partnership-type filter
│       ├── MatchPage.tsx
│       ├── DashboardPage.tsx       # Guest inquiry display fix
│       ├── RegisterPage.tsx        # + Description char counter
│       ├── CompanyDetailPage.tsx   # + Demo/user badge, improved layout
│       └── NotFoundPage.tsx        # NEW — 404 catch-all
├── public/
│   └── favicon.svg
├── index.html
├── LICENSE                         # MIT
├── vite.config.ts
├── tailwind.config.js
└── package.json
```

**Tech stack:** React 18 · Vite 5 · TypeScript 5 · Tailwind CSS 3 · React Router 7 · Lucide React

---

## Matching Engine

The engine is a **transparent weighted-rule system** — not a trained machine-learning model. Every score is fully deterministic and explainable.

### Core scoring (unchanged)

| Factor | Weight | Logic |
|---|---|---|
| Sector compatibility | 40 pts | Exact match = 40; complementary sectors (affinity matrix) = 20; no overlap = 0 |
| Product fit | 25 pts | Jaccard similarity on tokenised product lists (amplified for sparse data) |
| Market overlap | 20 pts | Direct market hit = 12; shared target markets = 4 each |
| Partnership alignment | 15 pts | 7 pts per shared partnership type; capped at 15 |

**Grade bands:** Excellent ≥ 80 · Strong ≥ 60 · Good ≥ 40 · Fair < 40

### New intelligence signals (added in this sprint)

| Signal | Trigger | Purpose |
|---|---|---|
| **Market Entry Insight** | Candidate country ∈ source's target markets | Surfaces direct market access opportunity with country-specific context |
| **Partnership Recommendation** | Score ≥ 60 and shared partnership types exist | Recommends the highest-priority shared model (Distribution Agreement > Direct Import > OEM Supply > …) |
| **Risk Indicator** | Score ≥ 40 but fewer than 2 factors score above 50% of their max | Warns that the match is driven by a single factor and needs validation |

---

## Data

All 16 companies are **entirely fictional** and created for demonstration purposes only. They do not represent real businesses, real partnerships, or verified commercial relationships. Contact details are placeholder values in the `.demo` domain.

Companies are split as:
- **8 Malaysian exporters** — Food & Beverage, Palm Oil, Medical Devices, Electronics, Halal Cosmetics, Timber & Furniture, Rubber & Plastics, Textiles
- **8 GCC distributors/buyers** — UAE (×2), Saudi Arabia (×2), Qatar, Kuwait, Bahrain, Oman

All 16 carry `isDemo: true` in the data model. User-registered companies carry `isDemo: false` and display a "Your Profile" badge throughout the UI.

User-registered companies are stored in `localStorage` under key `tgpu_gcc_match_custom_companies` and participate in matching immediately.

---

## Limitations

- **Not real AI.** The matching engine is a hand-crafted rule system, not a trained model. Scores reflect rule alignment, not genuine business compatibility.
- **Demo data only.** No real company information is used. Do not make business decisions based on this prototype.
- **No backend.** All data lives in the browser. Clearing localStorage resets shortlists, enquiries, and registered profiles.
- **No authentication.** Anyone using the same browser can see the same localStorage data.
- **No email delivery.** The enquiry form stores messages locally only.
- **Demo reset.** Use **Dashboard → Reset demo data** to clear registered profiles, shortlists, and enquiries before a presentation.
- **Client-only routing.** The selected matching profile is stored in the URL so a match view can be refreshed or shared within the same demo.

---

## 3-Minute Demo Script

| Time | Action |
|---|---|
| 0:00 | Open the landing page. Point out the KiroWeen badge, the "How it works" steps, and the market context section. |
| 0:30 | Navigate to **Directory**. Show search and filters — filter by UAE, then add partnership type "Distribution Agreement". Sort by Sector. |
| 1:00 | Click **Find Matches** on *NusaPure Foods*. The engine runs and returns ranked results. |
| 1:20 | Expand the top match to show the score breakdown — four factor bars plus the Market Entry Insight (blue) and Partnership Recommendation (green). |
| 1:40 | Show a mid-tier match with a Risk Indicator (amber) to demonstrate the lopsided-score warning. |
| 1:55 | Click **Enquire** on the top match. Show Escape-key dismissal. Fill in the modal and submit. |
| 2:10 | Navigate to **Dashboard**. Show shortlist count, the saved enquiry with "Demo — not sent" badge. |
| 2:25 | Navigate to **Register**. Fill in a new fictional company. Submit, then click "Find My Matches". Note the "Your Profile" badge vs "Demo Data" on seed companies. |
| 2:50 | Wrap up: highlight the explainable scoring, three new intelligence signals, zero infrastructure cost, and the path to productionising (real company DB, trained ML model, auth, email). |

---

## Kiro CLI Contributions

This prototype was built and improved using **Kiro CLI** (AWS KiroWeen 2026).

### Initial build (pre-sprint)
- Kiro reviewed the empty repository and proposed the architecture before writing any code.
- Kiro wrote all source files in a single structured pass: data layer → matching engine → components → pages.
- Kiro caught and fixed a TypeScript unused-import error (`Trash2`) before the build succeeded.

### Sprint: `kiroween-2026-improvements`
Kiro acted as principal engineer to deliver all improvements on branch `kiroween-2026-improvements`:

1. **Specification-driven development** — Created `.kiro/steering/product.md`, `.kiro/specs/requirements.md`, `.kiro/specs/design.md`, and `.kiro/specs/tasks.md` before writing any implementation code.

2. **Data model** — Added `isDemo: boolean` to the `Company` interface. All 16 seed companies set to `true`; user-registered companies default `false`. Storage validator updated with backwards-compat migration.

3. **Matching engine** — Extended `MatchResult` with three new fields: `marketEntryInsight`, `riskFlag`, `partnershipRecommendation`. Each has deterministic, documented logic.

4. **ScoreBreakdown component** — Renders the three new signals as colour-coded info boxes (blue / emerald / amber) in the expanded view. Added `role="meter"` and `aria-label` to score bars.

5. **CompanyCard** — Added conditional "Demo Data" (amber) and "Your Profile" (emerald) badges to every card.

6. **InquiryModal** — Added Escape-key dismissal, backdrop-click dismissal, and auto-focus on the message textarea on open. Improved "sending as" display line.

7. **DirectoryPage** — Added sort selector (5 options) and partnership-type filter (4th filter column). Updated result count to show demo vs registered split.

8. **CompanyDetailPage** — Added demo/user badge to profile header. Fixed the Revenue icon (was `Mail`, now `DollarSign`). Added demo data notice panel for seed companies. Improved `topMatches` sidebar with sector shown.

9. **DashboardPage** — Fixed `fromCompanyId === 'guest'` display (was showing raw ID, now shows "Guest (no profile selected)").

10. **RegisterPage** — Added 1 000-character maximum on description with live character counter that turns red when over limit. Added `aria-pressed` to toggle buttons.

11. **LandingPage** — Added "How it works" 3-step section and market opportunity context section with indicative stats. Corrected hero copy ("rule-based matching engine" not "AI-assisted").

12. **NotFoundPage** — New catch-all `*` route with a branded 404 component linked in `App.tsx`.

13. **Licence** — Added `LICENSE` (MIT).

14. **Build validation** — `npm run build` (tsc -b && vite build) passes with zero TypeScript errors on every change.

Kiro operates within the repository only — no external deployments, no paid services, and no modification of production systems.

---

## Available Scripts

```bash
npm ci            # Clean install from package-lock.json
npm run dev       # Start dev server on 0.0.0.0:5173
npm run build     # TypeScript check + production build to dist/
npm run preview   # Serve the production build locally on 0.0.0.0:4173
```

`npm run build` is the project validation command.
