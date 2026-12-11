# Phase 05 — complete homepage review

**Implemented locally and validated; stop for owner visual approval before Phase 06.** Date: 11 December 2026, Asia/Riyadh. The owner explicitly accepted the Phase 04 visual evidence and authorized this phase. All 19 preceding commits are preserved. This report supersedes the historical pending Phase 05 gate in the Phase 04 report.

## Local review and delivery

- Production-mode local preview, enforced CSP: <http://127.0.0.1:3100/> while the review server runs.
- Development: <http://127.0.0.1:3000/>.
- Visual gallery: `artifacts/phase05/final/index.html`.
- Single upload archive: **`artifacts/phase05/pionexs-phase05-visual-review.zip`**, **20,725,215 bytes / 19.77 MiB**, 62 files.
- Complete recordings: `artifacts/phase05/final/walkthrough-desktop.webm` (**14.76s**) and `walkthrough-mobile.webm` (**13.96s**).

The ZIP contains the relative-link gallery, 57 actual browser screenshots, both recordings, README and capture manifest. CRC integrity, every archived file against its source, gallery references/media inventory and continuous walkthrough coverage were checked. SHA-256: `bf2b64e2b7b244aee6e3ec9e6038b13e6ace81ce3b41379469aa2034e3f516e6`. No private originals, reference captures, client documents, source code, credentials or restricted fonts are in the archive.

## Complete section inventory and art direction

| Page group               | Implemented content and visual direction                                                                                                                                                                                                                              |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 01 — الرئيسية            | Approved editorial Arabic hero and one original-symbol champagne-metal sculpture. Desktop physical-left rail/right sculpture remain. Tighter mobile rhythm and matched SVG framing improve the opening.                                                               |
| 02 — نبذة عنا            | Complete published introduction in two paragraphs, not a shortened marketing replacement. Warm-paper editorial field; asymmetric copy and stepped large الثقة / العدالة / الالتزام typography; verified about destination.                                            |
| 03 — لماذا تختار مكتبنا؟ | Complete published rationale in two paragraphs on forest, large offset heading and phone CTA. Exact **800+ / 200+ / 8+ سنوات** in a staggered sand-number register. Intrinsic wrapping supports enlarged text.                                                        |
| 04 — مجالاتنا القانونية  | All six original titles/descriptions, in recorded homepage order. Open numbered editorial rows, substantial Arabic titles and restrained rules; each links to the verified services URL. Hover/focus change color and small transforms without changing row geometry. |
| 05 — خطوات عملنا         | All four original process titles/descriptions in order. Sand field and sequential stepped horizontal dividers; vertical progression rather than four cards. Narrow mobile/large text reflows stages without losing order.                                             |
| 06 — تواصل معنا          | Published closing invitation and company heading, separated typographically into prefix and identity without rewriting the sentence. Large verified call link and email on forest; corrected internal spacing preserved.                                              |
| Footer                   | Original lockup, return-to-start link, four global pages, four source footer practice highlights, telephone/email/office/map/social destinations, unusual existing legal slugs, original ©2025 notice and owner-directed VelonWeb credit.                             |

The six rail groups intentionally combine values with about and statistics with rationale. No applicable homepage content is omitted because those subgroups lack separate rail links. All essential copy is server output; there are no hidden service descriptions, collapsed-content requirements or count-up placeholders. No testimonials, awards, client logos, people, additional services or numerical claims were invented. No unauthorized photographs, reference artwork or new product assets were added.

## Content provenance and approval status

The source of truth remains [CONTENT_INVENTORY.md](CONTENT_INVENTORY.md), existing typed Arabic records and the observed [homepage](https://pionexs.com/), [services](https://pionexs.com/services/) and [contact page](https://pionexs.com/contact/). Public homepage text was rechecked read-only. “Published-source” establishes observed publication, **not independent substantiation**. Complete no-JavaScript browser tests compare the rendered introduction/rationale, three values, statistics, six descriptions, four process steps and closing directly against the retained source records. Original wording, including editorial peculiarities, is preserved.

Statistics and service claims retain production-confirmation flags. The published inf@pionexs.com spelling is unchanged; the owner authorized correct link formatting, so the preview uses **mailto:inf@pionexs.com**. Preferred address/deliverability and office/map consistency remain production gates. Phone stays **0504161167 / tel:+966504161167**. No WhatsApp destination, opening hours, coordinates or registered English entity were inferred.

The owner explicitly requested **تصميم وتطوير VelonWeb**, linking to **https://velonweb.com/** in a new tab with **noopener noreferrer**, and rejected a legacy-site qualifier. This credit is owner-approved wording, not an observation attributed to the old footer. The supplied English credit, **Designed & Developed by VelonWeb**, is retained for a future English locale; company English drafts remain unpublished.

Unrebuilt about/services/contact/legal links still point to their exact existing live destinations. Local unimplemented pages remain genuine 404s. No broken placeholder route, new English page, canonical/redirect migration or contact form was introduced. All retained routes/media must be implemented or otherwise safely preserved under an approved plan before production cutover.

## Navigation, responsive design and opening refinements

The physical-left rail now contains all six actual page groups, with central labels/numbering, aria-current and header-aware anchors. A continuous forest navigation lane preserves contrast through paper/sand/forest fields. Fixed minimum row space prevents active bold labels moving the index around. The rail fits below the header and scrolls internally when enlarged text or short height requires it.

Navigation caches document positions, remeasures through ResizeObserver/font-ready/resize changes and uses a passive rAF-throttled scroll update. Scrolling reads scrollY and cached positions rather than repeatedly measuring six sections. Header and mobile-disclosure dimension changes invalidate those positions. Rapid scroll, anchor navigation, history and current-section retention through the footer are browser-tested. Passive scrolling does not force focus.

Mobile replaces the expanded horizontal list with a separate native section disclosure below the global header. It stays compact while closed, provides all six real links when open, supports Escape/outside dismissal and places focus on an explicitly selected target. Global and page menus have distinct names/responsibilities. Both native disclosures and anchors work without JavaScript; scroll-based current states are an enhancement.

All nine approved widths were tested: **320, 375, 390, 430, 768, 1024, 1280, 1440, 1920**, along with short laptop/mobile landscape and 200% root text. Tablet about columns and statistics use intrinsic minimum widths to stack when enlarged content needs room. Footer identity/return and numerical registers wrap naturally. No body-wide overflow hiding or clipped claims were used as a repair. Licensed Tajawal/Manrope remain unchanged.

Mobile removes the unnecessary CTA-to-stage gap and excess hero spacing; the full sculpture is visible in the initial 390×844 and 320×740 viewport captures. The fallback uses container-relative dimensions and a resting pose aligned to the approved perspective footprint, retaining the existing crossfade and stable stage. Material, lighting, camera, original geometry and asset hashes are unchanged. No second WebGL canvas, scene pinned across later sections, scroll hijacking or advanced synchronized choreography.

The scene now skips scroll layout reads while inactive and refreshes its introductory pose on visibility resume. Existing lazy capacity gating, demand rendering, reduced-motion/data-saving/low-memory handling, context-loss recovery and resource disposal remain intact. The full page introduces no new client island for its editorial sections; only the existing navigation boundary grows modestly.

## Actual rendered creative review

| Pass                                  | Actual evidence, findings and refinements                                                                                                                                                                                                                                                                                                                       |
| ------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1 — Individual sections               | Inspected desktop about/rationale/practice/process/closing and full-page/mobile opening renders. Established paper/forest/sand rhythm, offset value words, staggered figures and sequential process. Found active rail labels could wrap differently and service padding hover could reflow text; fixed reserved rail space and stable row padding.             |
| 2 — Continuity and practice direction | Inspected the full-page sequence and actual open-ledger/native-accordion browser studies. Chose open rows for immediate six-description visibility and a stronger editorial index. Split the existing closing title into prefix/name treatments to avoid a dangling final word; no copy change.                                                                 |
| 3 — Mobile/tablet and enlargement     | Inspected 320/390/768 section renders and enlarged-text captures. Browser tests/range inspection exposed footer-return, numeric and offset-value overflow; intrinsic grid/wrapping fixes pass all widths without hiding content. Narrow process stages get a dedicated vertical composition.                                                                    |
| 4 — Final production consistency      | Captured and inspected production full-page/opening/section/navigation/service/fallback states; sampled walkthrough frames and verified complete footer coverage. Refined section-only capture framing to prevent fixed header/index chrome obscuring content. Final gallery opens locally with seven organized groups, all 57 screenshots and both recordings. |

The [creative reference](https://grlicalaw.com/) was revisited in real Chromium/installed Chrome: desktop practice, vision, testimonials, values, team and contact, plus mobile opening/early scroll. The first software-browser inspection stalled during a later screenshot and was resumed in installed Chrome. Mobile wheel captures did not reliably reach every intended distant section; no exact mobile scroll timing, camera parameter or complete mobile reference interaction audit is claimed. The adapted principles are anchored navigation, scale contrast, varied surfaces and deliberate asymmetry. No reference code, sculpture, photos, fonts, copy or neon palette was copied.

## Actual validation results

- Exact-lockfile **npm ci** and **npm ls --all** succeed on pinned **Node 24.24.0 / npm 11.21.3**. Package manifest/lockfile are unchanged from Phase 04; **no new dependencies**. Archive tooling uses existing Python 3 standard-library facilities only.
- **check passes:** strict TypeScript, zero-warning ESLint, Prettier, **26 unit/component tests in six files**, SVG/font/brand provenance and safety checks.
- **Production build succeeds** with the dynamic Arabic root, guarded development routes, robots and sitemap. Production developer specimens return 404.
- **Production Playwright: 129 passed**, **43 each** Chromium 160 / Firefox 162 / WebKit 27.2, no retries/skips in the final run. Previous applicable checks retained; expanded native-index selectors reflect the new collapsed menu contract.
- **Development Playwright: 6 passed**, two per engine.
- New complete-homepage checks cover exact no-JS content/order, all six real targets, rapid scroll/history/footer state, keyboard/mobile target focus, six verified practice destinations and stable hover/focus geometry, all contacts/footer links and the protected owner credit. All nine normal/enlarged widths, landscape, keyboard, WebGL lifecycle/failure/static preferences and no-JS behavior remain covered.
- Axe reports **zero violations in tested states**, including mobile/desktop, open global/section menus and contact/footer. This does not establish full WCAG conformance or substitute for manual assistive-technology/native-reader review.
- **npm audit: zero vulnerabilities**. Optional fsevents installation scripts remain unapproved/unneeded. No remote CI execution, push or deployment is claimed.

The initial production run passed 120 checks and failed nine repeated cases: one enlarged-text regression plus two test-selector issues across three engines. All were corrected before the final 129-pass run. Diagnostic screenshots with incomplete framing or temporary accordion studies are not presented as final product states.

## Security, SEO and performance

Nonce CSP/proxy/security-header code is unchanged: no unsafe-inline/eval/blob, new remote origin, worker/frame permission or inline product style exception. Essential content remains semantic Arabic SSR with one H1. Header/no-store/fresh nonce/parser-inserted unnonced-script blocking and noindex/metadata/robots/empty-sitemap/404 regressions pass. No invented company schema, translated route or unimplemented sitemap URL. Normal browser console/CSP checks and an additional full-page scroll smoke in all three engines pass with no errors or violations; source and asset integrity remain verified. Section-only evidence crops use a temporary nonce-authorized capture stylesheet to hide persistent chrome; product policy is not weakened.

| Payload, same local method            | Phase 04  | Phase 05                   | Change                                                      |
| ------------------------------------- | --------- | -------------------------- | ----------------------------------------------------------- |
| Initial JS, gzip equivalent           | 142,833 B | **143,166 B / 139.81 KiB** | **+333 B**, expanded navigation/disclosure logic            |
| Deferred graphics JS, gzip equivalent | 207,906 B | **207,917 B / 203.04 KiB** | **+11 B**, small lifecycle/compiled-code change             |
| CSS, gzip equivalent                  | 7,065 B   | **9,266 B**                | **+2,201 B**, complete section layouts and responsive rules |
| Fonts, decoded                        | 95,544 B  | **95,544 B**               | Unchanged                                                   |
| Images, decoded                       | 82,428 B  | **82,428 B**               | Unchanged                                                   |

Cold 1440×1000 / 390×844 unthrottled loopback observations identify **ANGLE Vulkan SwiftShader**, a software renderer. Scene triangles/calls remain **20,164 / 9 desktop**, **9,796 / 9 mobile**; settled 500ms windows show **zero frames**. Mobile drawing buffer is now 350×331 at device DPR 1, reflecting the tighter stage. Single-run first ready frame: 1036.5ms desktop / 1001.2ms mobile; geometry preparation 74.0/42.6ms. Such timings vary with cold JIT/host scheduling and are not a controlled hardware regression benchmark.

These byte counts are Node gzip equivalents over requested decoded response bodies, not claimed deployment compression. Brief buffered observers reported no layout-shift entries; isolated loopback LCP entries were SVG IMG at 68/56ms. **No Lighthouse score, physical mobile/GPU/battery/thermal result, INP or final field Core Web Vitals compliance is claimed.** See PERFORMANCE.md and raw `artifacts/phase05/performance.json`.

## Evidence, reproduction and local history

Gallery includes all-nine-width full-page/opening captures, desktop/mobile individual sections and footer, section-active states, hover/keyboard focus, expanded native menus, reduced motion, no-JavaScript, unavailable-WebGL and 320px enlarged text. Section-only crops hide persistent chrome for clarity; full-page and viewport captures retain the real navigation. The manifest records overlapping scroll samples from top to complete footer: desktop y=0→5927 over 6927px and mobile y=0→6340 over 7184px.

```sh
./scripts/npm.sh exec -- node scripts/capture-homepage.mjs
MEASURE_PHASE=phase05 ./scripts/npm.sh exec -- node scripts/measure-sculpture.mjs
python3 scripts/package-homepage-evidence.py
```

Capture accepts loopback origins only. `CAPTURE_GALLERY_ONLY=1` rebuilds gallery HTML from the existing manifest without recapturing. Images/videos/ZIP, reference inspections and diagnostic reports stay outside tracked source files. Accepted Phase 04 performance artifacts are preserved separately.

Four coherent Phase 05 commits make **23 total** after the final documentation commit, preserving all original 19:

- `92099f1` — feat: complete sourced Arabic homepage and section navigation
- `0f3b1b1` — fix: refine homepage reflow and offscreen rendering
- `53e1aba` — test: validate homepage and package visual evidence
- Final documentation/evidence commit — generated hash available in git log; no fabricated timestamps, empty commits or history rewrite.

## Limits, production gates and Phase 06 readiness

The complete homepage is ready for **owner visual review**, not automatic production release or Phase 06 execution. Physical Android/iOS/GPU/thermal/battery, manual screen readers/forced colors/native Arabic typography and field CWV remain unmeasured. The approved scene's procedural contact shadow remains an approximation. Shamel rights if adopted, approved English translations, expanded vector lockup, photography rights if used, statistics/qualifications/legal/contact confirmation and all retained routes/media remain production gates.

After explicit visual approval, Phase 06 can consider coordinating the existing single-scene pose at the hero/about boundary and restrained practice/process transitions. These are opportunities only; no advanced choreography was implemented. No secondary pages, unapproved English publication, WordPress/DNS change, remote push or deployment occurred. **Stop here until the owner explicitly approves Phase 06.**
