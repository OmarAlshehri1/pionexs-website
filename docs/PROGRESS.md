# Phase 04 current work

Owner explicitly approved Phase 04 after actual Phase 03 desktop/menu screenshot review on 11 December 2026. All earlier 14 commits are preserved. Phase 04 implementation is in progress; Phase 05 and deployment remain gated.

Clean `npm ci` succeeded before dependency additions. Exact Three 0.187.0 / Fiber 9.8.2 / @types/three 0.187.0 installed without peer overrides; audit at installation reports zero vulnerabilities. Four new geometry/quality/pose tests pass. Browser rendering and complete final validation are pending. No completion or GPU-performance claim is made at this checkpoint.

# Project progress

Updated: **11 December 2026, Asia/Riyadh**.

**Phase 03 implemented and locally validated under explicit owner authorization. Await owner visual approval before Phase 04.** Original ten commits preserved. Pending Shamel rights, English approval, photography/contact/legal/content questions remain production gates.

## Current Phase 03 delivery

- Integrated official-lockup sticky header, four verified global labels, source-backed editorial Arabic hero and monumental right-hand original symbol. The symbol is a temporary static presentation, not the final 3D sculpture.
- Reusable typed physical-left section rail, scroll/hash state and mobile page index link only to implemented introduction/contact endpoints. Unrebuilt pages/legal links use exact verified live URLs; no secondary placeholders/English switch.
- Native in-flow details/summary mobile menu works without JS; small client enhancements add keyboard/outside/focus/link dismissal and reliable visible-focus restoration on desktop resize.
- Responsive desktop/tablet/mobile and short-height art direction. Concurrent CSS entrances, visible focus and reduced-motion support. Tajawal/Manrope and original reviewed assets retained; no new dependencies, CSP exceptions or continuous frame loop.
- Fresh actual-browser reference inspection and five meaningful review stages. Final screenshots cover all six requested sizes plus menu, header hover, active section and reduced motion; short actual walkthrough recorded. See [creative review](PHASE_03_REVIEW.md).

## Current executed validation

| Check                                   | Result                                                                                                                                |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Strict TypeScript / ESLint / formatting | Passed; zero lint warnings                                                                                                            |
| Unit/component tests                    | **20 passed / 5 files**                                                                                                               |
| Production build                        | Passed; dynamic nonce-protected documents, static metadata endpoints                                                                  |
| Production browsers                     | **78 passed**, 26 each Chromium 160 / Firefox 162 / WebKit 27.2                                                                       |
| Development browsers                    | **6 passed**, 2 each engine                                                                                                           |
| Repeated keyboard/menu/resize cases     | **9 passed**, 3 each engine after focus-race fix                                                                                      |
| Responsive/reflow                       | 320/375/390/430/768/1024/1280/1440/1920 at normal and 200% root text; short-height cases passed                                       |
| Accessibility                           | Zero axe violations in tested mobile/desktop, open-menu and scrolled states; native disclosure/keyboard/focus/no-JS verified          |
| Security/SEO                            | Enforced CSP, fresh nonces/parser blocking, headers, noindex, empty sitemap and production specimen/secondary-route 404 guards passed |
| Assets / dependencies                   | Original hash/safety/licence checks pass; unchanged dependencies; audit **zero vulnerabilities**                                      |
| Remote CI / deployment                  | Not executed; no push, DNS or WordPress changes                                                                                       |

## Current preview and evidence

- Built review: http://127.0.0.1:3100/ — enforced production CSP.
- Development: http://127.0.0.1:3000/; specimen at /dev/typography/ is development-only.
- Ignored evidence: artifacts/phase03/final/opening-{1920,1440,1280,768,390,320}.png; mobile-menu-open.png, header-hover.png, section-contact-active.png, reduced-motion.png, walkthrough.webm. Reproduce with `./scripts/npm.sh exec -- node scripts/capture-opening.mjs` against the built loopback server.
- HTML browser reports: playwright-report/production and playwright-report/development. Resource observations: artifacts/phase03/baseline.json.

Cold unthrottled local production contexts at 1440×1000 and 390×844 requested the same assets: scripts **141,758 bytes gzip equivalent / 470,145 decoded**, CSS **6,608 bytes gzip equivalent**, fonts **95,544 bytes**, images **82,428 bytes**. This is approximately 1.2 KiB more script gzip equivalent than Phase 02. These are payload observations, not Lighthouse, real-device performance or field CWV. No physical-device/manual screen-reader/full-WCAG claim is made.

## Phase 03 commits and gate

- `0de0558` — feat: implement editorial opening and page navigation.
- `a36a481` — fix: refine responsive composition and native navigation.
- `b61cda0` — test: validate opening navigation and accessibility regressions.
- Final handoff commit (see git log) — docs: record Phase 03 visual review and validation.

With the final handoff commit: **14 genuine local commits**, including the original ten unchanged. No remote push.

Phase 04 must retain HTML/SVG fallback and approved silhouette, preserve right-hand/mobile stage dimensions, isolate lazy canvas logic, define extrusion/material/light and performance budgets, and verify CSP, reduced motion, device capability/context loss/disposal and no-WebGL access. Do not begin until explicit owner visual approval. Remaining homepage sections are Phase 05; secondary pages, English publication and production migration require their own approvals/readiness.

Before production retain all prior gates: approved translations, font/lockup/photo rights and final artwork, claim/contact/legal review, enquiry/provider/retention decisions if relevant, all six legacy pages/media preserved, later device/accessibility/performance/release/rollback checks and separate push/deploy/DNS permissions.

## Historical Phase 02 record

The following records describe the accepted foundation before Phase 03. Earlier UI descriptions and test/payload counts are historical; current status and results are above.

## Delivered in Phase 02

- Pinned supported Node 24.24.0/npm 11.21.3 with a project-local official archive verified against published SHA-256 `a729e07b7a04780eaf657544ab0a6d6c25a64a06f835cbc4caf50d9fe4126e14`. Existing Node 25/system configuration and unrelated projects unchanged.
- Next 16.5.1/React 19.3.1 App Router, strict TypeScript 6.0.3, Tailwind/PostCSS 4.3.5, supported ESLint 10 direct plugins, Prettier and exact npm lockfile. No scaffolding overwrote discovery files/history. No motion/3D, auth/database/global-state/API dependencies or empty feature directories.
- Official palette and semantic contrast-safe tokens, type/spacing/width/breakpoint/layer/motion foundations, reduced-motion behavior, responsive editorial study, semantic main/footer and keyboard skip link. This is not the final homepage/header/rail/hero.
- Rendered Arabic comparison of Tajawal/Alexandria/IBM Plex Sans Arabic and selected licensed interim Tajawal 400/700 + Manrope variable. Self-hosted full WOFF2 total 95,544 bytes; OFL notices/source/derivative hashes bundled. Shamel not extracted/licensed.
- Actual symbol isolated as original filled SVG paths (4,320 bytes), expanded supplied lockup converted losslessly (78,108-byte WebP, 845 × 418); original sources immutable/outside Git, provenance and safety/hash checks implemented. No photography shipped.
- Typed company/route/navigation/section contracts and source-linked Arabic homepage/services/statistics. Published figures unchanged. Accurate English homepage/services draft records isolated with no route/component imports or English pages. Contact conflicts remain explicit records, not guessed fixes.
- Validated environment/origin and truthful foundation metadata, Arabic document attributes, future canonical/alternate/Organization JSON-LD utilities, robots/sitemap. All current pages noindex/nofollow; sitemap empty; unpublished English/secondary routes 404. Specimen route works only in development and returns 404 in production.
- Fresh request nonces/dynamic SSR/no-store, enforced production CSP without unsafe script exceptions, development report-only CSP, baseline MIME/framing/referrer/permissions headers, safe external links/assets/JSON-LD and secret exclusions. HSTS deferred; no enquiry endpoint/provider.
- Vitest/Testing Library, Playwright/axe three-engine tests and least-privilege SHA-pinned CI with reproducible install/check/audit/build/browser jobs. No deployment workflow or secrets.

## Historical Phase 02 validation

| Check                            | Actual result                                                                                                                             |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Clean dependency installation    | `npm ci` passed; `npm ls --all` valid, no peer errors                                                                                     |
| TypeScript / ESLint / formatting | Passed strict typecheck, zero-warning lint and Prettier check                                                                             |
| Unit/component tests             | **13 passed, 3 files**                                                                                                                    |
| Production build                 | Passed; root/not-found/dev-guarded entries dynamically rendered, robots/sitemap static                                                    |
| Production browser suite         | **54 passed**: 18 each Chromium 160, Firefox 162, WebKit 27.2                                                                             |
| Development browser suite        | **6 passed**: 2 per engine, specimen/header/axe checks                                                                                    |
| Responsive/reflow                | All 320/375/390/430/768/1024/1280/1440/1920 widths, short landscape and 200% text/320px reflow passed                                     |
| Accessibility automation         | Zero axe violations in tested mobile/desktop production views and local mobile specimen; keyboard skip verified                           |
| Console / no-JS / reduced motion | Production error checks passed; essential identity/prose visible without JS; zero-duration reduced-motion tokens verified                 |
| Security headers / CSP           | Development report-only and production enforcement verified; fresh SSR script nonces and parser-inserted script blocking pass all engines |
| Preview indexing                 | Header + metadata noindex, robots disallow, empty sitemap and unpublished route/specimen production 404 guards passed                     |
| Brand/font assets                | Reviewed hashes, explicit font allowlist, SVG safety and known proportions passed                                                         |
| Dependency audit                 | **0 vulnerabilities at every severity** in final audit                                                                                    |
| CI workflow                      | YAML parsed and permissions/jobs/pins checked; equivalent commands run locally. **GitHub Actions not executed**                           |
| Documentation                    | Local links, sensitive-path exclusions, required files and whitespace reviewed before final local commit                                  |

A failed intermediate build exposed test-code typing errors, corrected before acceptance. Initial browser findings were repaired: long Latin heading at enlarged text now wraps without hiding overflow; duration tests accept equivalent normalized zero units; WebKit uses its native Option+Tab convention; CSP parser injection replaces an invalid trusted-DevTools test. Initial temporary SVGO dependency advisories were removed with the unused optimizer. Final suites pass without skipped tests. Optional fsevents install scripts remain unapproved/not needed; build/tests succeed.

## Historical Phase 02 performance and evidence

Unthrottled local production cold contexts at 1440 × 1000 and 390 × 844 requested the same resources: scripts **140,511 bytes gzip equivalent / 466,774 decoded bytes**, CSS **4,164 bytes gzip equivalent**, fonts **95,544 bytes**, images **82,428 bytes**. These are foundation payload observations, not final homepage metrics, a Lighthouse score or field CWV. Per-request nonce security deliberately prevents static HTML caching.

Local URLs while servers run:

- `http://127.0.0.1:3000/` — development foundation.
- `http://127.0.0.1:3000/dev/typography/` — development-only specimen.
- `http://127.0.0.1:3100/` — built foundation with enforced CSP; specimen 404.

Ignored project-owned review captures: `artifacts/phase02/foundation-desktop.png`, `foundation-mobile.png`, `typography-desktop.png`, `typography-mobile.png`; resource details in `baseline.json`. Original/reference captures remain outside Git. Screenshots were visually inspected. No claim of physical-device/manual screen-reader/full WCAG conformance, real 400% browser zoom, Lighthouse, field INP/CWV, deployment TLS/edge testing or future WebGL/form validation.

## Original ten-commit history

The original five commits are unchanged: `46d99ee`, `a095d5e`, `1d84112`, `e7c6342`, `ca65300`.

New coherent local work:

| Commit    | Work                                                                  |
| --------- | --------------------------------------------------------------------- |
| `f56de7e` | `feat: establish server-rendered brand foundation`                    |
| `3ee6009` | `feat: complete sourced content and draft translation records`        |
| `cab2cfd` | `test: verify foundation security accessibility and browser behavior` |
| `077424b` | `ci: establish reproducible foundation quality checks`                |
| `14a9404` | `docs: record validated Phase 02 foundation and release gates`        |

No remote push, deployment, DNS modification or live WordPress write occurred. Local server processes belong only to this project; runtime originals and unrelated projects were not modified.

## Phase 04 rendering checkpoint

Original-symbol scene, procedural studio, material alternatives, bounded interaction, quality gates, context-loss fallback and responsive integration implemented. Static checks, 24 unit/component tests and production build pass. Full production browser run: **105 passed**, 35 per engine. Additional visibility/low-memory checks and final evidence/payload reporting are in progress. Earlier failing iteration exposed mobile background overflow and a stale no-canvas Phase 03 test; both were corrected before the 105-test passing run. No CSP exception added.
