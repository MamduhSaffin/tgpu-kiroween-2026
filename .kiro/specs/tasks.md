# TGPU GCC Match – Task Tracker

## Status legend
- [x] Done
- [ ] Pending

---

## Sprint: KiroWeen 2026 improvements

### T-01 Kiro specification documents
Create `.kiro/steering/product.md`, `.kiro/specs/requirements.md`, `.kiro/specs/design.md`, `.kiro/specs/tasks.md`.
- [x] product.md steering
- [x] requirements.md
- [x] design.md
- [x] tasks.md (this file)

### T-02 Data model: add isDemo flag
Add `isDemo: boolean` to the `Company` interface and set it `true` for all 16 seed companies, `false` default for user-registered companies. Update storage validator.
- [x] Company interface updated
- [x] All 16 seed companies flagged `isDemo: true`
- [x] RegisterPage sets `isDemo: false`
- [x] Storage validator updated

### T-03 Matching engine enhancements
Add three new output fields to `MatchResult`: `marketEntryInsight`, `riskFlag`, `partnershipRecommendation`.
- [x] marketEntryInsight: fires when candidate country ∈ source targetMarkets
- [x] riskFlag: fires when score ≥ 40 but < 2 factors above 50% of their max
- [x] partnershipRecommendation: fires when score ≥ 60, picks highest-priority shared type

### T-04 ScoreBreakdown component: render new fields
Display marketEntryInsight, riskFlag, partnershipRecommendation in the expanded view.
- [x] Market entry insight panel (blue info box)
- [x] Risk flag panel (amber warning box)
- [x] Partnership recommendation panel (emerald recommendation box)

### T-05 CompanyCard: demo/registered badge
Add conditional `DEMO` or `Your Profile` badge to CompanyCard.
- [x] Demo badge (amber)
- [x] User-registered badge (emerald)

### T-06 CompanyDetailPage: demo/registered badge + enquiry from=null fix
CompanyDetailPage passes `from={null}` to InquiryModal. The modal message template should handle this gracefully.
- [x] InquiryModal handles `from=null` with generic template
- [x] Profile page shows demo/registered badge

### T-07 MatchPage: market entry + risk in result cards
Surface the two new signals visually on MatchCard.
- [x] Market entry insight shown in expanded view via ScoreBreakdown
- [x] Risk flag shown in expanded view via ScoreBreakdown
- [x] Partnership recommendation shown in expanded view

### T-08 DirectoryPage: sort controls + partnership filter
Add sort (name A–Z, country, sector, recently added) and a partnership-type filter.
- [x] Sort selector
- [x] Partnership type filter

### T-09 DashboardPage: enquiry "from" display fix
Show "Guest" when fromCompanyId is "guest"; show company name otherwise.
- [x] fromCompanyId lookup handles "guest" gracefully

### T-10 RegisterPage: description length validation
Add max 1000-character validation on description textarea and show character count.
- [x] 1000-char max with live counter

### T-11 404 route
Add a catch-all `*` route with a friendly 404 component.
- [x] NotFoundPage component
- [x] Route added in App.tsx

### T-12 InquiryModal: keyboard accessibility
Escape key closes the modal; focus is trapped within the dialog.
- [x] useEffect adds keydown listener for Escape
- [x] Modal content refs focus on open

### T-13 Responsive layout audit
Review and fix mobile layout on all pages.
- [x] DirectoryPage filter panel scrolls correctly on mobile
- [x] MatchPage company selector stacks on mobile
- [x] CompanyDetailPage info grid is 2-col on mobile
- [x] RegisterPage grid is single-col on mobile

### T-14 LandingPage: add market stats and "how it works" section
Improve the landing page with a brief "How it works" 3-step section and market context.
- [x] How it works section (3 steps)
- [x] Market opportunity context section

### T-15 Licence, README, build verification
Ensure MIT licence file exists; update README with Kiro contributions and new features; confirm build passes.
- [x] LICENSE (MIT)
- [x] README updated
- [x] npm run build passes with 0 errors

### T-16 Git: commit validated changes to branch
- [x] Branch: kiroween-2026-improvements
- [x] All files committed with descriptive message
