# TGPU GCC Match – Design Document

## Architecture

### Technology stack
- React 18 (functional components, hooks)
- Vite 5 (build tool, dev server)
- TypeScript 5 (strict, no `any`)
- Tailwind CSS 3 (utility-first styling, custom TGPU palette)
- React Router 7 (client-side routing, URL state)
- Lucide React (icon set)
- clsx (conditional class names)

### Data flow
```
localStorage
    ↕ (read/write via storage.ts helpers)
React state (useState, useMemo)
    ↕
Components / Pages
    ↕
matcher.ts (pure function, no side effects)
```

No server communication. All state is either in-component or in localStorage.

---

## Component hierarchy

```
App (BrowserRouter + Routes)
└── Layout (Navbar + Footer + Outlet)
    ├── LandingPage
    ├── DirectoryPage
    │   └── CompanyCard (×N)
    ├── CompanyDetailPage
    │   ├── ScoreBreakdown (top matches sidebar)
    │   └── InquiryModal
    ├── MatchPage
    │   ├── MatchCard (×N)
    │   │   └── ScoreBreakdown
    │   └── InquiryModal
    ├── DashboardPage
    │   └── CompanyCard (×N)
    └── RegisterPage
```

---

## Data model

### Company (companies.ts)
| Field | Type | Notes |
|---|---|---|
| id | string | `my-NNN` / `uae-NNN` / `custom-{timestamp}` |
| name | string | |
| tagline | string | |
| role | Role | exporter / distributor / buyer / both |
| sector | Sector | 10 defined sectors |
| products | string[] | 1–20 items |
| country | Country | Malaysia + 6 GCC countries |
| city | string | |
| partnershipTypes | PartnershipType[] | 7 defined types |
| targetMarkets | Country[] | |
| annualRevenue | string | Freeform, e.g. "RM 45M" |
| employees | string | |
| established | number | Year |
| certifications | string[] | |
| description | string | |
| contactName | string | |
| contactEmail | string | |
| logoInitials | string | 2 chars |
| logoColor | string | Hex |
| featured | boolean | Landing page featured section |
| isDemo | boolean | **NEW** – true for all 16 seed companies |

### Inquiry (storage.ts)
| Field | Type | Notes |
|---|---|---|
| id | string | `inq-{timestamp}` |
| fromCompanyId | string | |
| toCompanyId | string | |
| message | string | |
| sentAt | string | ISO 8601 |

### MatchResult (matcher.ts)
| Field | Type | Notes |
|---|---|---|
| company | Company | |
| totalScore | number | 0–100 |
| grade | Grade | Excellent / Strong / Good / Fair |
| factors | ScoreFactor[] | 4 items |
| summary | string | Plain-language summary |
| marketEntryInsight | string \| null | **NEW** – specific GCC market note |
| riskFlag | string \| null | **NEW** – lopsided-score warning |
| partnershipRecommendation | string \| null | **NEW** – specific recommended type |

---

## Matching engine enhancements

### Market entry insight
Triggered when the candidate's country is in the source company's targetMarkets list.
Example: "UAE is in NusaPure Foods' target markets. Al Nakheel Trading is an established UAE distributor with LuLu Hypermarket and Carrefour UAE relationships."

### Risk indicator
Triggered when totalScore ≥ 40 but fewer than 2 factors score above 50% of their max.
Example: "Single-factor match: score driven entirely by sector alignment. Product lines and market overlap are low — validate complementarity before proceeding."

### Partnership recommendation
Triggered when totalScore ≥ 60. Finds the highest-priority shared partnership type (priority: Distribution Agreement > Direct Import > OEM Supply > Agency Representation > Joint Venture > Strategic Investment > Franchise).
Example: "Recommended first step: Distribution Agreement — both parties have expressed interest in this partnership model."

---

## Responsive layout

| Breakpoint | Cards per row | Nav |
|---|---|---|
| < 640px (mobile) | 1 | Hamburger drawer |
| 640–1024px (tablet) | 2 | Hamburger drawer |
| ≥ 1024px (desktop) | 3 | Inline nav |

Match page: single column on mobile, 1/3 + 2/3 split on desktop.
Company detail: single column on mobile, 2/3 + 1/3 split on desktop.

---

## Demo data clarity

Every seed company card and profile shows a `DEMO` badge (amber pill).
Every user-registered company shows a `Your Profile` badge (emerald pill).
The match engine disclaimer ("rule-based, not trained AI") appears on every page that shows scores.

---

## Routing

| Path | Component | URL state |
|---|---|---|
| `/` | LandingPage | — |
| `/directory` | DirectoryPage | — |
| `/directory/:id` | CompanyDetailPage | id from path param |
| `/match` | MatchPage | `?company=<id>` |
| `/dashboard` | DashboardPage | — |
| `/register` | RegisterPage | — |
| `*` | 404 inline | — |

---

## Accessibility checklist
- Inquiry modal: `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, Escape key closes.
- All icon buttons: `aria-label`.
- Form errors: `role="alert"`.
- Filter selects: `<label>` elements.
- Score bars: `aria-label` with score value.
- Colour contrast: navy/gold on white passes WCAG AA at all used sizes.
