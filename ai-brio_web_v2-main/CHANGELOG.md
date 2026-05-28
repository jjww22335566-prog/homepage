# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [0.0.3.0] - 2026-05-02

### Added

- You can now review `/landing-dynamic`, a soft-motion alternate brand landing page with a more dynamic first-screen experience.
- You can switch between `/` and `/landing-dynamic` from the landing pages to compare both versions during review.
- Static and browser QA now cover the alternate landing route, SEO metadata, and non-commerce UI expectations.

## [0.0.2.0] - 2026-04-30

### Added

- Unified contact hub (`ContactPage`) with 4 topic-based entry points: product inquiry, DTx partnership, general partnership, evidence updates. Query-param routing (`?topic=...`) with pre-filled form fields.
- Context-aware navigation: section-aware header and sub-nav adapt links, CTAs, and contact routing based on current section (corporate / product / support).
- Evidence section: `EvidenceLandingPage`, `EvidencePlaceholderPage` for clinical, respiratory, torticollis, and safety content. Placeholder structure ready for content fill.
- `/partners` now redirects to the unified contact hub with the general partnership topic.
- Product contact page (`/products/contact`) redirecting to unified contact with product topic.
- Deprecated route redirects: 14 legacy URLs (`/solution/*`, `/product/*`, `/partnership`, `/dtx/clinical`, etc.) redirect to current routes via both SPA client-side (`routes.ts`) and Cloudflare `_redirects` (HTTP 301).
- Operational pages config (`src/site/operational-pages.ts`) centralizing notice, FAQ, QNA copy.
- SEO metadata for all new routes (`src/site/seo.ts`).
- Analytics event definitions (`src/site/analytics.ts`) — GA4 wiring deferred to post-launch.
- Contact topic resolver (`src/site/contact.ts`) with 4 topics and validation.
- AIOrtho app screenshots moved to `public/assets/ai-ortho/` for repo-local references (was outside-repo import).

### Changed

- Card border-radius changed from 24px to 12px across layout components (BrandPageLayout, ProductPageLayout, EvidencePageLayout, DtxDetailPageLayout) to match DESIGN.md maximum of 12px.

### Removed

- Legacy `DtxContactPage` standalone page — replaced by unified contact hub with topic routing.
- Old `PartnersPage` placeholder — replaced by unified contact hub topic redirect.

## [0.0.1.0] - 2026-04-28

### Added

- Separate corporate/DTx navigation from commerce UI. Review nav item hidden until reviews reach activation threshold.
- Safety and use-context summaries on product detail pages (바디매트리스, 캐리백). Highlights compatibility, usage scope, and caution notes before purchase consideration.
- Evidence and safety content boundaries on DTx pages (`DtxClinicalPage`, `DtxResourcesPage`). Clarifies what is publicly shareable vs. review-pending.
- Comprehensive QA script (`scripts/qa-aibrio-v2.mjs`) validating: hidden cart on non-commerce routes, split CTA visibility on homepage, prelaunch product inquiry links, safety summary placement, and review nav suppression across desktop/mobile/footer.

### Changed

- Landing page hero spacing tightened for mobile. Portrait panel width reduced, copy hidden on mobile and shown at desktop breakpoint. Banner card icon sizes use `clamp()` for responsive scaling.
- Product page copy updated from "구매 전환" framing to "제품 탐색" framing, reflecting prelaunch scope.
- `ProductActionButton` (disabled commerce buttons) replaced with `ProductLinkButton` (inquiry links) across both product detail pages.
