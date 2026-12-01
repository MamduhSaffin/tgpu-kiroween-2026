# TGPU GCC Match – Product Steering

## Purpose
TGPU GCC Match is a client-side B2B matching prototype that connects Malaysian exporters with GCC (Gulf Cooperation Council) distributors, buyers, and strategic partners. It was built for the AWS KiroWeen 2026 hackathon.

## Constraints
- Runs entirely in the browser. No backend, no cloud database, no authentication server.
- All persistent state uses localStorage. Clearing browser storage resets all user data.
- No paid services, no external APIs, no modification of other TGPU repositories.
- All 16 seed companies are **fictional demonstration data**. This must be clearly communicated at every touch-point.

## Core user flows
1. **Browse** – Discover companies via Directory with text search and multi-filter.
2. **Match** – Select a company and receive ranked partner recommendations with explainable scores.
3. **Enquire** – Send a (locally-stored) partnership enquiry from match results or a company profile.
4. **Register** – Add a custom company profile that immediately enters the matching pool.
5. **Dashboard** – Review shortlisted companies, sent enquiries, and registered profiles.

## Matching engine principles
- Deterministic, weighted-rule system (not a trained ML model).
- Four factors: sector compatibility (40 pts), product fit (25 pts), market overlap (20 pts), partnership alignment (15 pts). Total: 100 pts.
- Every score must be accompanied by a plain-language explanation.
- The engine must clearly distinguish itself from "AI" in all UI copy.

## Branding
- Colour palette: Navy `#0A1628`, Blue `#1E3A5F`, Gold `#C9A84C`, Light `#EEF2F7`.
- Font: Inter.
- Logo: Zap icon in gold on navy background.
- Event badge: "AWS KiroWeen 2026 Hackathon Prototype".
