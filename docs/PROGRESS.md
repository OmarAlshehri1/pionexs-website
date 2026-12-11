# Project progress

Updated: **11 December 2026, Asia/Riyadh**.

**Phase 01 accepted for foundation development. Phase 02 implemented and locally validated. Phase 03 is not approved or started.** Outstanding font/translation/photography/contact/claim questions are retained as production gates per explicit owner instruction, without blocking this local foundation.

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

## Executed validation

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

## Performance and review evidence

Unthrottled local production cold contexts at 1440 × 1000 and 390 × 844 requested the same resources: scripts **140,511 bytes gzip equivalent / 466,774 decoded bytes**, CSS **4,164 bytes gzip equivalent**, fonts **95,544 bytes**, images **82,428 bytes**. These are foundation payload observations, not final homepage metrics, a Lighthouse score or field CWV. Per-request nonce security deliberately prevents static HTML caching.

Local URLs while servers run:

- `http://127.0.0.1:3000/` — development foundation.
- `http://127.0.0.1:3000/dev/typography/` — development-only specimen.
- `http://127.0.0.1:3100/` — built foundation with enforced CSP; specimen 404.

Ignored project-owned review captures: `artifacts/phase02/foundation-desktop.png`, `foundation-mobile.png`, `typography-desktop.png`, `typography-mobile.png`; resource details in `baseline.json`. Original/reference captures remain outside Git. Screenshots were visually inspected. No claim of physical-device/manual screen-reader/full WCAG conformance, real 400% browser zoom, Lighthouse, field INP/CWV, deployment TLS/edge testing or future WebGL/form validation.

## Git history

The original five commits are unchanged: `46d99ee`, `a095d5e`, `1d84112`, `e7c6342`, `ca65300`.

New coherent local work:

| Commit                            | Work                                                                  |
| --------------------------------- | --------------------------------------------------------------------- |
| `f56de7e`                         | `feat: establish server-rendered brand foundation`                    |
| `3ee6009`                         | `feat: complete sourced content and draft translation records`        |
| `cab2cfd`                         | `test: verify foundation security accessibility and browser behavior` |
| `077424b`                         | `ci: establish reproducible foundation quality checks`                |
| Final handoff commit; see git log | `docs: record validated Phase 02 foundation and release gates`        |

No remote push, deployment, DNS modification or live WordPress write occurred. Local server processes belong only to this project; runtime originals and unrelated projects were not modified.

## Remaining approval gates

For **Phase 03**: owner review of foundation/typography and explicit permission to begin final header, rail and hero composition. Phase 02 implementation is ready for that review; those features are not built.

Before production: approved English translations for any English route; Shamel licence if switching from the licensed substitute; final expanded vector lockup review; photography/portrait rights; source statistics/biographies and unusual service wording confirmation; contact/email/map and legal-entity clarification; policy/enquiry provider/retention decisions if a form is implemented; preservation of all six pages and valuable media; later performance/accessibility/security/device verification; concrete preview/release/rollback review and separate push/deployment/DNS permissions. See DECISIONS.md and ROADMAP.md.
