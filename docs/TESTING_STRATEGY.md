# Quality engineering plan

Status: Phase 02 foundation implemented and locally validated. The strategy below remains applicable to later phases; actual executed results are recorded at the end and in PROGRESS.md.

## Test responsibilities

| Layer             | Meaningful checks                                                                                                                                                         | When                                                 |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------- |
| Static            | strict TypeScript, ESLint, production build, dependency/engine compatibility                                                                                              | Foundation onward                                    |
| Unit              | route/locale availability, canonical/hreflang mapping, section definition validation, content status rules, quality-tier decisions; later contact validator               | Only where logic exists                              |
| Components        | menu focus/escape/restore and section disclosure semantics, form errors; avoid snapshotting static prose as a proxy for correctness                                       | Interactive components introduced                    |
| E2E               | Global/section navigation, deep links, active section after scroll, CTA destinations, no JS critical content, back/forward, locale parity only when translations approved | Relevant phase onward                                |
| Responsive        | All nine target widths, short landscape, RTL/LTR, overflow, title/CTA visibility, canvas boundary and touch                                                               | Every visual phase                                   |
| Accessibility     | axe plus keyboard, focus order/visibility, contrast, zoom, VoiceOver and later NVDA                                                                                       | Every interaction/visual phase                       |
| Visual regression | Reviewed stable desktop/mobile baselines in Arabic and published English; fonts loaded, deterministic scene/static capture                                                | After art-direction approval                         |
| SEO               | Raw server HTML, headings, canonical, robots/noindex env, sitemap membership, hreflang reciprocity when published, JSON-LD and links                                      | Every routing/content change                         |
| Security          | Headers/CSP on production build, sanitized assets, dependency/secrets review; mocked server-input/Origin/limiter/provider failures                                        | Every security boundary change                       |
| Performance       | Build sizes/network budgets, Lighthouse defined profiles, frame/memory profiles; later field CWV                                                                          | First rendered shell, each graphics/motion milestone |

Use Vitest for pure modules and Testing Library where interactive semantics need isolated tests. Playwright Chromium/Firefox/WebKit cover browser behavior on the actual production build. The local environment has working Chrome automation; future CI must install the exact browser revisions matching the pinned Playwright version. An installed Firefox/Safari app does not establish Playwright support. Real iOS/Android touch and GPU behavior require device checks in addition to emulation.

## Critical scenarios

1. Visit every real route directly and through global links; compare Arabic content meaning/source, phone/email/map/social destinations and footer/legal availability. Do not submit live forms in automated discovery. Future preview sends use mocks/test recipients only.
2. Rail links move to the right section with header offset; passive scrolling updates current state; direct hashes/back navigation work; mobile disclosure does not obstruct content. With reduced motion, navigation stays functional without animation.
3. Menu opens/closes by keyboard and touch, Escape restores focus, background/modal state is correct, resize/navigation cleans up listeners and scroll locks.
4. Disable JavaScript or block WebGL chunks: title, service text, contact links and navigation remain useful. Simulate WebGL creation failure, context loss, network failure, reduced motion and low-quality tiers; canvas failure must not produce a blank hero or page error.
5. Repeated navigation, viewport changes, background/foreground and scene mounts do not leak WebGL contexts, memory, event listeners or ScrollTriggers. Inspect browser console and unexpected failed requests; record allowlisted external noise explicitly rather than ignoring all errors.
6. All routes have one useful H1, exact approved metadata/canonical, valid schema and no invented properties; preview is noindex/protected; production is indexable. Test all URL_MIGRATION rows including encoded Arabic slugs and sitemap aliases, 404 behavior and absence of redirect chains.
7. If form implemented: server rejects invalid/oversized/cross-origin/rate-limited inputs, optional email works, Arabic survives, header injection fails, provider timeouts remain safe, responses/logs do not disclose confidential data. Tests use local or explicitly authorized preview only.

## Visual and performance method

Use fixed viewport/device scale, pinned browsers, deterministic date/data, loaded licensed fonts and a settled animation/static scene hook. Capture motion separately with short recordings/pose checks; do not use flaky moving pixels as screenshot baselines or disable motion in every behavior test. Review diffs manually before updating baselines; never bulk-accept unexplained changes. Restricted reference screenshots never become committed baselines; project-owned rendered screenshots may be committed after asset review.

Lighthouse: production build, fixed tool version, cold cache and documented throttling, median of three runs per mobile/desktop profile. Keep JSON/HTML reports as CI artifacts, not claims without measurements. Field p75 CWV is a separate post-release evidence source. Validate JSON-LD with parsers/schema tooling and appropriate Google validators without assuming rich-result eligibility. Broken-link crawler checks internal URLs locally/preview and throttles public external checks.

## Proposed GitHub Actions pipeline (later phase)

On PR: least-privilege checkout with pinned actions, supported LTS, `npm ci`, typecheck, lint, meaningful unit/component tests, production build. Start built application with preview/noindex env; run Playwright browser matrix, axe/SEO/header/link checks and reviewed visual baselines; upload failures/traces with short retention and no PII. Run production-bundle/secret checks and dependency advisory/licence review. Lighthouse may run on a stable runner as a dedicated job with budgets, with variance triaged rather than concealed.

Required checks gate merge; no deployment or push is authorized by this document. Scheduled dependency maintenance can be configured only after repository workflow approval; no automation was created. CI configuration should distinguish PR build verification from owner-approved preview and production releases; do not expose secrets to forked code. Phase 09 additionally requires rollback and production smoke checks.

## Evidence/reporting rules

Record build commit, commands, tool/browser versions, date, environment, actual results and unresolved failures in PROGRESS. Fix a failing relevant check and rerun affected scope; do not claim the full suite from a partial run. Low-impact documentation changes need link/structure/whitespace/sensitive-file checks, not invented application unit tests. Document manual-only and unavailable tests. Security, SEO, responsive design and accessibility apply throughout; Phase 08 is integrated verification, not their first implementation.

## Phase 02 actual results

- Clean npm ci passed on project-local Node 24.24.0 / npm 11.21.3; npm ls --all resolves without peer errors.
- TypeScript strict validation, ESLint (zero warnings), Prettier check, brand/font hashes/SVG checks and production build passed.
- Vitest: **13 tests / 3 files passed**, including source-claim preservation, draft/publication and translation-coverage gates, unsafe origin rejection, legacy slug preservation, section definition validation, JSON-LD escaping/property restraint, external-link protocol rules, CSP nonce validation and component skip/external-link semantics.
- Production Playwright: **54 tests passed**, 18 in each of Chromium 160, Firefox 162 and WebKit 27.2 (pinned Playwright revisions). Covers nine widths, semantics/error console, keyboard skip, six mobile/desktop axe scans, short landscape/200% text reflow, no-JS identity, reduced motion, actual enforced CSP/parser injection/nonces/headers and noindex/robots/sitemap/404 publication guards.
- Development Playwright: **6 tests passed**, two per engine: report-only headers/noindex and local specimen rendering/mobile axe. Specimen returns 404 in production in all three engines.
- npm audit: **0 vulnerabilities** at all severities after removing the temporary vulnerable SVG optimizer chain; no forced fixes.
- GitHub Actions quality.yml parsed locally, pinned action refs checked, job/permission structure validated and relevant commands run locally. Remote Actions has **not run**; no push/deployment occurred.

Initial test-code type errors were corrected before a successful build; enlarged-text overflow was fixed, duration assertions account for equivalent 0s/0ms normalization, and the CSP test now injects into parser input instead of using trusted DevTools evaluation. The final full suite passes without skipped tests. Tests do not submit live forms or fetch live service accounts.

Not measured/audited: Lighthouse, field CWV/INP, real mobile devices, manual screen readers, full visual regression baselines, deployment edge/TLS behavior or a future WebGL/form implementation. These are explicit future checks, not failed current foundation tests. Review screenshots and local resource baseline are ignored artifacts under artifacts/phase02; browser HTML reports/traces are generated by Playwright.

## Phase 03 executed results

- Strict typecheck, zero-warning ESLint, formatting, asset/font provenance checks and production build pass.
- Vitest: **20 tests / 5 files passed**. Original 13 tests retained; source/navigation selection and native-menu focus/cleanup regressions added.
- Production Playwright: **78 passed**, 26 per engine (Chromium 160, Firefox 162, WebKit 27.2). Existing security/noindex/no-JS/reduced-motion guards retained; opening navigation, real targets, scrolled contrast lane, keyboard/menu/no-JS interactions, resize focus and short-height coverage added. Normal and 200% root-text reflow cover all nine widths.
- Development Playwright: **6 passed**. Menu keyboard/resize regression additionally repeated three times per engine: **9 passed** after the focus-race fix. No retries/skips needed in final local suites.
- Dependency audit: **0 vulnerabilities**, unchanged dependency graph. No remote GitHub Actions run or push.

Production/development output and HTML reports use separate directories so one mode does not erase the other. `scripts/capture-opening.mjs` generates six required widths, interaction/reduced-motion states and a short real-browser WebM using existing Playwright/FFmpeg support; it accepts loopback origins only. Captures are ignored artifacts/phase03/final. Five visual review stages are documented in PHASE_03_REVIEW.md. No final scene, physical-device, screen-reader, Lighthouse or field-CWV validation is claimed.

## Phase 04 executed validation

Final strict typecheck/lint/format/assets pass; production build succeeds; Vitest **25 tests / six files pass**. New useful regressions check original topology/winding/finite triangulation/bounded bevel/mobile geometry, capability gating and frame-rate-independent bounded poses. Production Playwright **108 pass**, 36 each Chromium 160/Firefox 162/WebKit 27.2, no retries/skips; development **6 pass**. Original no-JS/navigation/reflow/axe/nonce/parser-injection/noindex/route guards remain. The obsolete no-canvas Phase 03 assertion now verifies a decorative canvas plus original SVG alt.

Graphics cases: real initialization under enforced CSP, no inline canvas styles, zero unexpected normal-console/CSP errors, budget/bounds/layout stability, pointer response/return/idle convergence, actual context loss and fallback, unavailable context without graphics download, deferred-script failure, reduced motion/save-data/low-memory, runtime preference replacement, touch-safe poses, actual offscreen pause/resume, simulated document-hidden suspension and all-nine-width initialized resize. The visibility override tests the controller branch; it is not proof of OS lifecycle behavior on an actual phone.

Clean npm ci / npm ls / dependency audit succeed, zero vulnerabilities. Six actual rendered review stages, six required widths, geometry/material/light/camera/fidelity comparisons, pointer/scroll/static states and desktop/mobile recordings are ignored artifacts/phase04. `capture-sculpture.mjs` regenerates local-only evidence; `measure-sculpture.mjs` records initial versus deferred bodies/gzip equivalents, render stats/renderer/marks and idle observations. Chromium explicitly identifies software SwiftShader; hardware/real-device/manual AT/Lighthouse/field-CWV validation remains unavailable. See PHASE_04_REVIEW.md and PERFORMANCE.md for conditions and limits.

## Phase 05 implemented evidence — 11 December 2026

Final strict check: typecheck, zero-warning ESLint, Prettier, 26 unit/component tests in six files and brand/font/SVG integrity pass. Exact-lockfile clean install, production build and audit (zero vulnerabilities) pass. **129 production Playwright checks pass**, 43 per Chromium 160 / Firefox 162 / WebKit 27.2, no retries/skips; **six development checks pass**. Original applicable regression coverage is preserved; 21 new browser checks cover source-complete no-JS content, section navigation/history/rapid scroll, mobile keyboard/focus, stable practice row geometry/destinations, footer/contact/secure credit and axe states.

Initial diagnostics: 120 passed, nine failed across engines (one actual 200%-text reflow issue and two selector issues). Fixes preceded the final 129-pass run. Full-page three-engine console/CSP smoke also passes. Evidence is under ignored `artifacts/phase05/`, not a claim of remote CI execution. Gallery/ZIP validation verifies 57 PNGs, two real full-coverage videos, 62 archive files, CRC/source bytes and relative references. Reproduction helpers: `scripts/capture-homepage.mjs`, `scripts/package-homepage-evidence.py`. See [PHASE_05_REVIEW.md](PHASE_05_REVIEW.md) for exact evidence/limits.

## Phase 06 implemented evidence — 11 December 2026

Final strict check includes **29 unit/component tests in eight files**, TypeScript, zero-warning ESLint, Prettier and asset integrity. Production build passes. **147 production checks pass (49 per Chromium/Firefox/WebKit)** and **six development checks pass**; no retry/skip completion claim. New motion cases cover progress reversal, direct fragments, live preferences/duplicate-effect prevention, throwing animation engines, once-only accents, sequential rules, mobile timing, real native touchscreen activation/stable rows and guarded route (destination intercepted locally, no external request). A deliberate queued observer delivery after unmount reproduced a detached-element animation; disposed guards fix it and the new component regression passes. Existing hover/canvas-dimension assertions now check the changed sand-sweep/extended-viewport contracts. Audit zero findings. Five rendered review passes and real slow recordings are documented in [PHASE_06_REVIEW.md](PHASE_06_REVIEW.md). Raw results, traces, captures and diagnostics remain ignored; no remote CI execution claimed.

## Phase 07 executed complete-site validation

Final strict `check` passes with 34 unit/component tests in nine files and unchanged reviewed asset hashes; production build passes. Production browser suite passes 216 checks (72 each Chromium/Firefox/WebKit), zero retries/skips; six development checks pass, dependency audit zero. Tests cover all exact routes, source legal hashes, all 30 subservices, actual global/page-specific links, SPA identity/focus/history, real touch, native disclosures/anchors, unknown/English 404s, metadata/security/noindex/sitemap guards, nine normal/200% text widths and four height/orientation combinations. New hover assertion uses document coordinates to distinguish row reflow from 1px WebKit viewport auto-scroll. Existing scene/no-JS/fallback/motion/security coverage remains. Final evidence has 89 screenshots, two full six-page recordings and validated 95-file ZIP. Five rendered review passes, native-zoom/speech/physical-device limits and commands/log paths are in [Phase 07 report](PHASE_07_REVIEW.md). Automated checks do not replace manual AT or field measurement.

## Phase 07C executed refinement coverage

Final strict check passes with 36 unit/component tests in ten files, unchanged reviewed asset hashes and production build. Production suite: **237 passed**, 79 per engine; development: **six passed**. New bounded-pose tests and browser cases cover autonomous light/float changes without input, independent pointer/scroll layers, bounded cadence, keyboard/session pause, reduced/no-import, low mobile tier and measured offscreen suspension. Existing process coverage is updated to verify a complete four-stage desktop overview and readable mobile sequence. All six routes, nine normal/enlarged text widths, unbroken statistical figures, native touch/keyboard/no-JS menus, actual open-header scene remeasurement, axis bounds/history/SPA cleanup, fallback/context/chunk failures, axe and nonce/CSP/parser/publication regressions remain.

Actual findings were corrected before the final run: the expanded pause target needed separate open-menu clearance; header height changes required scene anchor remeasurement; a positive brand flex basis preserves the no-JS native disclosure row; an initial offscreen test was moved to a location verified fully outside the viewport. The final dense sweep observes 435 closed-page positions with zero drawing-region/text collisions. Open-menu geometry is separately tested. Isolated render/cost samples are not concurrency-contaminated by the screenshot/test jobs; actual software and manual/hardware limits are recorded in [Phase 07C review](PHASE_07C_REVIEW.md). No remote CI or full conformance claim.

## Phase 07D additional regressions and evidence

Digit/suffix rectangle alignment and containment across widths; distinct route profiles, actual prior-context release, native Services selection; footer preference and floating-return obstruction/threshold/focus; secondary frame and SVG scrolling containment; no-JavaScript static symbol reservation. Native browser zoom uses temporary isolated extension `tabs.setZoom/getZoom` with viewport emulation disabled. Browser screenshot captures, dense collision checks and automated axe are evidence with separate purposes; none imply owner design approval or complete WCAG conformance. Curated final originals are opened for visual review separately. Actual results and untested manual/device scope: [07D review](PHASE_07D_REVIEW.md).

## Phase 08 actual production validation

Final product suite: 40 unit/component, 330 production browser checks and six development checks; strict types/lint/format/build/asset hashes and dependency audit are recorded in the final report. Added positive/negative publication contract fixtures, encoded-alias protection, linked schema/nonce/sharing assertions, parser-inserted base rejection, opener/cache/source-map/optimizer checks, font failure, pending-context navigation, generic retry recovery and forced-colors identity/menu visibility. WebKit lacks the exercised forced-color-adjust capability; its normal contrast/keyboard fallback is recorded rather than claiming forced-colors validation there.

Use actual browser screenshots separately from layout/axe checks. Review all six pages at nine widths plus native 200%/400% zoom, short/intermediate/menu/selection/focus/footer/fallback states. Normal source geometry/material/wording is unchanged. No physical-phone, manual screen-reader or complete WCAG claim.

Lighthouse 13.8.0 runs three mobile and three desktop samples per route before/after on the same installed Chrome. Full reports/configuration, cold first pass, invalid trace attempt and rejected precompile candidate remain distinguishable. Main preview noindex is never disabled. The separate loopback publication fixture tests intended release SEO only and does not produce a production performance/approval claim. Profile graphics and discrete synthetic input events separately; synthetic TBT/event timing is not field INP/CWV. Exact results and remaining scope: [Phase 08 engineering report](PHASE_08_REVIEW.md).

## Phase 09A actual hosted CI and preview-origin verification

Actual GitHub workflow quality plus Chromium/Firefox/WebKit jobs run on Ubuntu 24.04. First run exposed unavailable WebGL2 in headless Linux Firefox in the pending-context navigation test; retain those assertions and run hosted browsers under Xvfb with Mesa software rendering. Corrected run 48992193024 passes all four jobs: each engine 110 production + two development checks (330 + six total). No skip or weakened lifecycle assertion was introduced for that failure. This is software-rendered behavioral validation, not a physical GPU benchmark.

Generated preview-origin boundaries add two meaningful unit cases (42 total), checking provider staging/initial-production targets in app preview mode, explicit-origin precedence, malformed hosts, missing platform marker and negative production inference. Final local strict/build/hash checks and 102 focused three-engine browser checks pass with simulated Vercel preview environment settings. Actual Vercel hosted validation/Lighthouse, physical/manual accessibility and hosting rollback are owner-managed and unverified here. The latest pushed main workflow is verified separately before delivery; see [handoff](PHASE_09A_HANDOFF.md).

## Final bilingual refinement coverage

The original 330 production-browser cases are retained, with authorized English review-route expectations and cinematic-motion settling preconditions updated. The new bilingual spec adds 48 executions across Chromium, Firefox and WebKit: six English server-rendered routes, seven-width reflow/axe, equivalent-page native language switches, no-JS English access, URL-derived locale-header enforcement, raw server-rendered 404 recovery, media cache headers, responsive hero/fonts, single scene and short-landscape mobile menu visibility. Three additional native-scroll executions assert stable document coordinates synchronously before another JavaScript frame, preventing a real mobile compositor-frame overlap found in video review. The production suite now contains 381 executions. Legal reflow cases also assert a substantial reading width on wide screens. Five pure spring-continuity tests bring the unit total to 47. Exact pose/zero-idle assertions remain; baselines now wait for the intentional scroll/pointer transition to finish before testing quiescence. Final executed totals and limitations are recorded in the final review, not inferred from this plan.
