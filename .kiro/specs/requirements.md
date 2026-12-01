# TGPU GCC Match – Requirements

## Functional requirements

### FR-01 Company Directory
- Display all seed companies (16) plus user-registered companies from localStorage.
- Support free-text search across name, tagline, description, and products.
- Support independent filters: country, role (exporter / distributor / buyer / both), sector.
- Show result count relative to total.
- Distinguish demo data from user-registered companies with a badge.
- Each company card links to a full profile page.
- Each company card has a shortlist (bookmark) toggle.
- Each company card has a "Find Matches" button that navigates to the Match page pre-selecting that company.

### FR-02 Matching Engine
- Accept a source company and return a ranked list of compatible candidates.
- Exclude self and same-role pairs (unless role is "both").
- Score each candidate 0–100 across four factors (sector 40, product 25, market 20, partnership 15).
- Produce a grade: Excellent (≥80), Strong (≥60), Good (≥40), Fair (<40).
- Produce a plain-language summary and per-factor explanation.
- Extend the engine with:
  - **Market entry insight**: Identify whether the candidate's country is in the source's target markets and surface a specific note.
  - **Risk indicator**: Flag matches where only one factor scores high and the rest are zero.
  - **Partnership recommendation**: For top matches (score ≥60) produce a specific recommended partnership type based on shared types.

### FR-03 Match Page
- Selector lists all companies (seed + custom).
- URL param `?company=<id>` pre-selects a company.
- Displays ranked match cards with score ring, grade badge, summary, and expandable factor breakdown.
- Top match highlighted with gold banner.
- Shortlist toggle on each card.
- Enquire button on each card opens partnership modal.
- Shows market entry insight and risk flag when applicable.

### FR-04 Company Profile Page
- Shows all company data: name, tagline, role, sector, location, revenue, employees, established, description, products, certifications, contact.
- Shows top 3 matches in sidebar with scores.
- Send enquiry button opens modal.
- Shortlist toggle.
- Demo badge on seed companies.
- "User-registered" badge on custom companies.

### FR-05 Partnership Enquiry
- Pre-fills message template with both company names.
- Validates minimum 20 characters.
- Saves inquiry to localStorage with id, fromCompanyId, toCompanyId, message, sentAt.
- Shows success state confirming it is demo-only.

### FR-06 Dashboard
- Summary stats: shortlisted, enquiries sent, registered profiles, total companies.
- Shortlisted companies section with company cards.
- Enquiries section with sent messages and timestamps.
- Registered profiles section.
- Reset demo data button with confirmation.
- CTA to run matching.

### FR-07 Registration
- Form fields: name, tagline, role, sector, country, city, products, description, partnership types, target markets, contact name, contact email, annual revenue, employees, established year, certifications, logo colour.
- Client-side validation with inline error display.
- On submit, saves to localStorage and shows success state.
- Success state offers "Find My Matches" and "Register Another" actions.

## Non-functional requirements

### NFR-01 Responsiveness
- All pages must be usable on mobile (≥320px), tablet (≥768px), and desktop (≥1280px).
- Navigation must collapse to a mobile drawer on small screens.
- Cards must reflow to single-column on mobile.

### NFR-02 Accessibility
- All interactive elements must have accessible labels.
- Modal must trap focus and be dismissible by keyboard (Escape).
- Colour contrast must meet WCAG AA.
- Form errors must use `role="alert"`.

### NFR-03 Data integrity
- localStorage reads must validate structure before use.
- Corrupted or unexpected data must fail gracefully (return empty arrays, not crash).
- No XSS risk from user-entered data (React's JSX rendering escapes by default; no dangerouslySetInnerHTML).

### NFR-04 Demo clarity
- All seed data must carry a "Demo Data" badge at card and profile level.
- User-registered companies must carry a "User Registered" badge.
- Every page that surfaces match scores must include the rule-engine disclaimer.
- The inquiry form must state clearly that no email is sent.

### NFR-05 Build
- `npm run build` (tsc -b && vite build) must succeed with zero TypeScript errors.
- No `any` types without explicit justification.

## Out of scope
- Real authentication.
- Backend API or database.
- Actual email delivery.
- Trained ML model.
- Paid third-party services.
- Modification of other TGPU repositories.
