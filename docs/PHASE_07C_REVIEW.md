# Phase 07C — UI/UX, art direction and sculpture refinement

Local review: **11–12 December 2026**. The owner approved the continuous journey's direction and authorized this refinement. Final visual approval is pending; **Phase 08 remains gated**. No push, deployment, WordPress, DNS, indexing or English-publication change.

## Preview and evidence

Local production-build preview: **http://127.0.0.1:3100/**. Development remains http://127.0.0.1:3000/. Review index: `artifacts/phase07c/review/index.html`. Archive: `artifacts/phase07c/pionexs-phase07c-visual-review.zip`. These are local files/loopback servers, not deployments.

## Rendered decisions and before/after

The 34-commit Phase 07B implementation was captured before edits at 1440×1000 and 390×844, including complete pages and five individual sections. Original history is retained through `ea239d2`.

| Concern              | Phase 07B                                                      | Selected Phase 07C                                                                                                            |
| -------------------- | -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Sculpture regions    | Visible slender vertical frames                                | Invisible layout reservation; framing markup removed                                                                          |
| Surface distribution | Consecutive forest sections                                    | Forest hero; warm-white About; deep-forest Rationale; limestone Services; restrained sand Process; deep-forest Contact/footer |
| Typography           | Large values, 800+ focal figure and monumental process numbers | Shared responsive role tokens; body and step descriptions hold priority                                                       |
| Vertical rhythm      | 65vh thresholds, tall minimums and four large process chambers | Content-driven chapters, shorter measured crossing corridor, compact four-stage overview                                      |
| Sculpture motion     | Scroll and pointer; stopped when settled                       | Three independent layers: scroll pose, slow autonomous float, damped pointer response; user pause for autonomous motion/light |
| Lighting             | Static gallery lights                                          | Slow neutral key/fill/rim variation; original champagne material and environment retained                                     |

Two **complete color-distribution concepts** were rendered in desktop/mobile viewport and full-page captures: Porcelain (white About, limestone Services, sand Process) and Limestone (limestone About/Process, white Services). Porcelain was selected for stronger reading separation, warm practice exploration and retention of sand as a restrained process accent. Neither adds a generic gradient or new identity asset. Official forest/sand/warm-white tokens stay unchanged; deep forest #142F27 and limestone #F0EAE1 are explicit complementary surface tokens.

Three process concepts were actually rendered at both sizes, with the same exact four steps:

- **A, compact architectural timeline:** connected vertical stages, restrained numerals. Clear but closest to a conventional list.
- **B, native interactive progression:** an exclusive details/summary presentation with an active stage; selected-step captures demonstrate actual interaction. More compact, but hides descriptions until opened and adds effort to understanding the whole process.
- **C, balanced editorial overview — selected:** four complete stages in a two-column ordered composition next to the sculpture; a sequential single-column mobile interpretation. All four descriptions are available together. There are no generic cards or panel-height scroll requirements. Production tests verify all four stages fit within a normal 1440×1000 browsing viewport.

Two dynamic lighting setups, Studio and Silk, were recorded in the existing production-404-guarded development review route. Studio was selected for slightly stronger metallic depth and controlled rim highlights; Silk was gentler/flatter. Two autonomous configurations, Suspended and Drift, were recorded. Suspended's slower, smaller movement was selected; Drift's broader, quicker motion was rejected for the final presentation. Comparisons use one scene at a time, with original geometry/material. Subsequent refinements move the values into a coherent labeled identity group after the introduction, distinguish active service hierarchy, remove obsolete process-stage emphasis logic and avoid waking the renderer for unrelated pointer movement.

## Shared typography and page rhythm

Licensed Tajawal/Manrope files and provenance hashes are unchanged. New centralized tokens in `tokens.css` define hero, mobile hero, section, subheading, step title, body, statistic, process number, contact number, navigation, action and label roles. Fluid ranges are controlled instead of multiplying section-specific overrides.

| Role              | Desktop fluid range | Mobile treatment                                            |
| ----------------- | ------------------- | ----------------------------------------------------------- |
| Hero              | 64–96px             | 40–64px, whole Arabic phrases                               |
| Section title     | 36–60px             | Controlled minimum, reflows with text enlargement           |
| Subheading        | 24–32px             | Step/practice titles use 20–26px role where appropriate     |
| Body              | 16–20px             | Readable line height and shorter measures                   |
| Statistics        | 48–80px             | 40–64px within intrinsic columns                            |
| Process number    | 32–56px             | 28–40px beside step text                                    |
| Navigation/action | 16–18px             | Native menu/touch targets retained                          |
| Supporting label  | 13–15px             | Contrast checked; never the only carrier of essential facts |

Sections no longer all impose a full viewport. Desktop threshold space is bounded at 12–18rem, while the crossing trajectory delays horizontal travel and reduces scale inside that empty corridor. Mobile frames are 11–17rem and follow ordinary document movement. The original fixed-scene architecture is retained; stable server-reserved dimensions prevent late graphics loading from moving text. Finite collision sweeps check the complete drawing rectangle, which conservatively contains the autonomous offsets.

## About, rationale, services and contact

About uses warm-white reading space, two original paragraphs with balanced hierarchy, and a compact labeled values composition. It no longer stacks three oversized words or frames the sculpture. All source wording remains exact.

Rationale uses deep forest and a compact three-figure composition with clear aligned labels. Exact 800+, 200+ and 8+ سنوات values and production-confirmation flags remain. These are observations of published source claims, not independently substantiated outcomes.

The practice explorer keeps native exclusive disclosures and all six server-rendered descriptions/destinations. The selected practice has a warm-white active surface, stronger title, contextual position label, readable description and real service-page link. Remaining options use a quieter title role. No generic legal icons, new claims, unrelated imagery, rounded card grid or excess border treatment.

Contact retains its successful reserved sculpture arrival and exact phone/email links. Its scale and spacing are reduced to support the actions. The approved secure VelonWeb credit, footer/legal links, office/map/social data and all original URLs remain unchanged.

## Secondary-page audit

Shared tokens reduce oversized About/Services/Contact openings, values, founder/service numbers, biographies and contact typography. Page openings are content-driven; their decorative underline is removed. Legal pages keep a controlled reading measure and restrained titles. No page regains a rail or mobile index, and secondary pages mount no WebGL scene. Exact biographies, 30 subservices, eight-section legal records and six Arabic paths remain unchanged. No inferred office/contact/English identity correction was made.

## Layered motion and dynamic studio architecture

One persistent WebGL context/canvas reuses the existing geometry, champagne material, procedural softboxes and environment. `autonomousPose` is a deterministic, bounded time function: selected vertical amplitude 0.085 world units, horizontal 0.045, Y rotation 0.065 radians (about 3.7°), very small tilt/roll and an 8.4s base cycle with slower nonidentical axes. Mobile scales amplitudes to 60% and lengthens the cycle by 25%. Pixel displacement depends on camera/frame size; no unmeasured exact physical-pixel claim.

The scroll handler now changes **only scroll progress**. Pointer handlers own their own bounded input. Frame interpolation adds the independently timed float to section and pointer rotations. Pointer departure damps toward the held autonomous pose without resetting scroll. Input outside the scene does not intercept anything or schedule unnecessary frames when the pointer is already neutral. The drawing layer stays pointer-transparent.

Studio key, fill and rim lights vary neutral direction/intensity slowly with the same suspendable elapsed clock. No colored flash, bloom, glow, texture/HDR download or material replacement. The static environmental reflection rig remains; dynamic light changes avoid repeated environment generation.

A small header button pauses autonomous movement **and light variation**. It is a named keyboard/touch toggle with pressed state; the preference survives reload/route changes within the browser session. It freezes the current phase rather than snapping to a new pose. Deliberate scroll/pointer input remains available. The control is hidden without JavaScript and disabled when reduced motion requests a static experience.

## Scheduling, fallback and lifecycle

The existing demand renderer is retained. A bounded timer requests ambient frames at nominal 24Hz desktop/18Hz low tier, with a one-way adaptive 18/12Hz downgrade and existing DPR reduction after sustained slow samples. Requested cadence is not achieved FPS; browser/GPU timing is measured separately. Pointer/scroll settling can request additional frames in response to explicit input.

Timers stop when paused, document-hidden, offscreen, context-lost or unmounted. Elapsed autonomous time stops too, preventing a resume jump. Reduced motion/save-data/low-memory gates retain SVG without a graphics import; preference changes dispose/recreate the canvas through the existing gate. Failed WebGL/chunks/context loss preserves the original SVG and essential content. No scene owns source prose, link semantics or route availability.

No new dependencies, lockfile changes, CSP exceptions or remote assets. Installed Next server/client-boundary guidance was consulted; the header/content remain server components with one small client preference control and the existing isolated scene.

## Actual validation and profiling

Final production-browser suite: **237 passed** (79 each Chromium/Firefox/WebKit). Development suite: **six passed**. Strict `check`: **36 unit/component tests in ten files**, TypeScript, zero-warning ESLint, Prettier and reviewed brand/font/SVG integrity pass. Production build passes. Clean `npm ci` uses pinned Node 24.24.0/npm 11.21.3; exact dependency/lockfile integrity remains unchanged. `npm audit` reports **zero vulnerabilities**. No skipped/retried completion claim or remote CI run.

Coverage includes autonomous/light change without input, bounded cadence, keyboard/session pause, pointer/scroll independence and return, unrelated neutral pointer movement, mobile low tier, offscreen and hidden suspension, reduced motion/no import, WebGL/context/chunk failure, exact server/no-JS content, all six routes, all nine widths, normal/200% text reflow and unbroken figures, native keyboard/touch navigation/disclosures, direct fragments/history/SPA teardown, full desktop process overview, open/enlarged/no-JS header geometry, production CSP/parser-injection/nonce/headers and SEO publication guards. The final dense sweep records **435 positions over all nine widths, zero drawing-region/text collisions**. Open-menu remeasurement is checked separately. These finite tests do not prove all possible environments.

Normal-scale full-page captures measure **11,491 → 6,689 CSS px at 1440px width (41.8% shorter)** and **9,219 → 6,673 at 390px (27.6% shorter)**, with verified content unchanged. This is observed page height, not a claim of faster reading or universal viewport savings.

Isolated loopback profiling used Playwright Chromium **160.0.8195.19**, reporting **ANGLE Vulkan SwiftShader software rendering**. Visual captures used installed Chrome **159.0.8154.58**. Measurements ran after browser tests/captures completed. Gzip equivalents recompress decoded response bodies; they are not deployment transfer-byte claims.

| Resource                              | Phase 07B | Phase 07C | Difference |
| ------------------------------------- | --------: | --------: | ---------: |
| Homepage initial JS, gzip equivalent  | 144,744 B | 145,129 B |     +385 B |
| Deferred graphics JS, gzip equivalent | 208,323 B | 208,950 B |     +627 B |
| Homepage CSS, gzip equivalent         |  14,802 B |  14,784 B |      −18 B |
| Each secondary page initial JS        | 142,937 B | 142,937 B |  Unchanged |
| Each secondary page CSS               |  11,910 B |  12,278 B |     +368 B |
| Fonts, decoded                        |  95,544 B |  95,544 B |  Unchanged |

Each secondary page records **zero deferred graphics bytes and zero canvas**. Homepage initial/deferred decoded JS is 480,142/775,360 B. Drawing buffers are **490×512 desktop / 312×187 mobile**, versus 562×620 / 343×254 in Phase 07B. Geometry remains **20,164 / 9,796 triangles and nine calls**. Single cold geometry preparation measured 61.7/39.7ms; first ready marks 1079.2/996.9ms after navigation. Startup no-input observers recorded no layout shifts; isolated LCP entries are not field CWV evidence.

| Actual sampled scene/profile                   |                   Desktop 1440×1000 | Mobile viewport 390×844 |
| ---------------------------------------------- | ----------------------------------: | ----------------------: |
| Autonomous sample duration                     |                            6013.2ms |                6003.7ms |
| Render callbacks in that interval              |                       140 (~23.3/s) |           105 (~17.5/s) |
| Nominal ambient request cadence                |                                24Hz |                    18Hz |
| Autonomous task / script duration              |                   3746.86 / 33.82ms |       1467.44 / 59.95ms |
| Autonomous layout / style work                 |                             0 / 0ms |                 0 / 0ms |
| Forward/reverse scroll sample                  |                          10,054.3ms |              10,020.3ms |
| Scroll render callbacks                        |                                 378 |                     499 |
| Scroll task / script duration                  |                10,063.11 / 114.39ms |      4036.47 / 173.12ms |
| Scroll layout / style duration                 |                      1.68 / 30.61ms |          2.85 / 50.75ms |
| Long tasks overlapping sampled scroll          |                                   0 |                       0 |
| Paused extra frames, ~1505ms                   |                                   0 |                       0 |
| Hidden extra frames, ~705ms                    |                                   0 |                       0 |
| Verified fully offscreen extra frames, ~1004ms | Not sampled in this desktop profile |                       0 |
| Reduced-motion running effects / scene         |                          0 / static |              0 / static |
| Product style attributes                       |                                   0 |                       0 |

The continuous idle request deliberately changes Phase 07B's zero-settled-frame behavior: the comparable 500ms startup samples now contain 12/9 frames while running; user pause restores zero. **Autonomous rendering is not cost-free.** Software graphics/browser task cost is substantial even with small script/layout cost. Metrics brackets include CDP sampling/query overhead, which can make task deltas slightly exceed the inner timed scroll window. Render callbacks are not completed GPU frames or physical display FPS. Separate cold profiling records startup long tasks of **1388ms desktop / 878ms mobile**, before sampled motion. The desktop profile has two tiny recent-input layout-shift entries (~0.0000198 each) not an established CLS score; mobile has none.

No GPU-time/power/battery/thermal, stable 60 FPS, physical-device or Lighthouse/field-CWV claim. Hidden-document branching is exercised by a controlled visibility override; actual OS lifecycle behavior on phones remains a device review. Finite software-browser observations establish local behavior only.

Reproduce separately: `MEASURE_PHASE=phase07c ./scripts/npm.sh exec -- node scripts/check-journey.mjs`, then `measure-sculpture.mjs`, `measure-pages.mjs`, and `./scripts/npm.sh exec -- node scripts/profile-refinement.mjs`. Raw records are in `artifacts/phase07c` and copied into the review archive. The 44px mobile pause target has explicit clearance from the open menu toggle. An initial all-engine accessibility scan caught overlap after enlarging the target; a header reservation and direct overlap regression check correct it. The first new offscreen test also assumed the frame had left the viewport at an About paragraph; compact mobile framing legitimately showed the next frame there. The test now verifies actual offscreen geometry at the footer before checking suspended frames. No remote CI, physical-device FPS, GPU power, battery/thermal, Lighthouse, field CWV, complete accessibility conformance or manual screen-reader speech claim.

## Visual review and limits

The package includes **177 screenshots and seven recordings**: before/after views; two complete color distributions; three process concepts and interactive selected-state examples; two lighting and two autonomous configurations; desktop/mobile full pages, individual normal-scale sections and nine-width sculpture frames; secondary pages, enlarged text, reduced/no-JavaScript/no-WebGL alternatives; complete desktop/mobile forward/reverse tours; a dedicated **18-second interval with no pointer or scroll input**; and pointer/pause/resume recording. Full-page screenshots show the fixed canvas at capture position; normal viewport frames and recordings are the authoritative evidence of composition and motion.

Owner visual review remains required. Physical devices, actual browser-UI zoom, native Arabic specialist typography review, manual VoiceOver/NVDA and production environment validation remain unmeasured. Existing source-statistics/service wording, contact/identity, Shamel rights, photography, translation and legacy-media migration gates remain in their registers. Do not begin Phase 08, push, deploy, alter WordPress/DNS, enable indexing or publish English.

The enlarged-text/open-menu review also verifies that the logo can shrink within the header rather than forcing the pause target into a second oversized row. The motion control keeps a 44px minimum target, with sufficient open-menu clearance. The scene's layout observer includes header height changes so opening/closing native navigation remeasures the reserved frames; it cannot leave a cached sculpture position over the shifted hero copy. This interaction has explicit geometry and axe coverage in addition to the closed-page collision sweep.

Native no-JavaScript navigation retains its own regression coverage: a positive flexible basis for the header brand forces the opened details panel onto its own row even when the client-only pause button is hidden. This prevents the first menu link from occupying the close button's hit area. Statistics also use intrinsic columns at enlarged text, with an explicit all-nine-width check that each published figure remains on a single line.

## Local Git delivery

All 34 original commits through `ea239d2` remain ancestors. New meaningful commits: `31830b9` visual hierarchy/layered motion; `c84031a` mobile navigation/enlarged-layout protection; `b364216` tests/evidence/profile tools; final `chore(review): finalize Phase 07C documentation and capture tools`. **38 total** after the documentation commit. No amendment, rebase, artificial timestamp, empty commit, push or remote change. Source content, package/lockfile, security proxy/publication controls and original asset hashes are unchanged.
