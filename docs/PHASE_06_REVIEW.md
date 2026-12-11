# Phase 06 — cinematic motion and interaction review

**Implemented locally; stop for explicit owner visual approval before Phase 07.** 11 December 2026, Asia/Riyadh. The owner accepted Phase 05 and authorized this phase. All 23 preceding commits remain intact. This report supersedes the historical Phase 06 gate in the Phase 05 review.

## Preview and delivery

Production-mode local review: <http://127.0.0.1:3100/>. Development: <http://127.0.0.1:3000/>. Gallery: `artifacts/phase06/final/index.html`. Share archive: **`artifacts/phase06/pionexs-phase06-visual-review.zip`**. Final gallery includes nine-width compositions, entrance/threshold frames, both choreography concepts, service hover/keyboard, section transitions/progress, mobile index, complete closing and reduced-motion/no-JS/unavailable-WebGL states. Archive inventory, checksum and recording durations are recorded below after verification.

## Motion architecture and dependency decision

`src/motion/system.ts` defines bounded progress/pose functions and durations/easing/staggers. `HomeMotion.tsx` is a small enhancement boundary; every heading, paragraph, statistic, service description, process step and footer link remains server output. Native Web Animations provide scoped one-shot accents and paused scroll effects. IntersectionObserver starts accents once; reversing does not replay them. A single event-driven `subscribeScroll` scheduler is shared by navigation, DOM progress and the lazy scene. Scroll sampling reads scrollY and cached document positions; ResizeObserver/font readiness/resize invalidate geometry. No perpetual DOM requestAnimationFrame loop or React state per animation frame.

Desktop accents use 820ms and 85ms stagger, mobile/coarse-pointer 430ms and 45ms; easing is cubic-bezier(0.16,1,0.3,1). One-shot starting opacity is 0.78 or greater, with modest phrase/row movement; unsupported/throwing animation APIs preserve the complete static composition. Nothing starts display:none or opacity:0 to await hydration. Arabic words are never split into letters. Focus cancels an ancestor's entrance effect; hidden documents finish one-shot accents and suspend scroll/scene work. Cleanup disconnects observers/listeners, cancels effects and releases the shared scheduler. Preference changes reconstruct only the appropriate enhancement; reduced motion cancels all choreography and retains the SVG.

[GSAP/ScrollTrigger documentation](https://gsap.com/docs/v3/Plugins/ScrollTrigger/), its [standard licence](https://gsap.com/community/standard-license/) and the [native Animation API](https://developer.mozilla.org/en-US/docs/Web/API/Animation) were reviewed. GSAP offers coordinated timelines/pinning, but this design needs neither pinning nor a second rendering owner. Native effects, cached progress and existing R3F demand rendering provide the selected result without another dependency, style-attribute writes or a policy exception. **No dependencies added; package.json/package-lock.json unchanged.** This is a scope decision, not a general claim that GSAP is incompatible with CSP.

## Concepts compared and selected sculpture

| Concept              | Actual browser comparison and assessment                                                                                                                                                                                                                                      |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Threshold — selected | Restrained turn toward architectural depth, slight reduction in scale and a short downward hold as the warm-white introduction panel rises over the sculpture. The object remains present at the section boundary and then departs; no essential content is covered.          |
| Axial recession      | Stronger inward turn and deeper reduction in scale, with an earlier quiet exit. Actual forward/reverse recording exposed a weaker connection to the following panel and more empty space during departure. Retained as a development-only comparison, not a product selector. |

The initial moving-canvas prototype exposed a partial repaint in bundled software Chromium; installed Chrome rendered it correctly. The selected implementation keeps the drawing surface stationary and performs movement inside the scene. Desktop adds 180px of drawing surface below the existing stage; a manual off-axis view preserves the approved original FOV, camera position and resting projection. Mobile/coarse-pointer adds no drawing extension. The desktop pixel-area increase is an explicit rendering tradeoff, not a free performance optimization. Native SVG pose/translation follows the same departure direction while the existing crossfade handles graphics readiness.

Threshold target offsets are bounded: desktop rotation contribution up to 0.12/-0.38/0.035 radians, vertical offset -0.9 scene units, scale 0.84; mobile Y rotation -0.16, offset -0.12 and scale 0.92. Original resting pose, mouse-only bounded tilt, topology, bevel, champagne physical material, procedural lighting/environment and palette remain. Time-based damping remains frame-rate independent. No geometry distortion, duplicate canvas, device-motion sensor, mandatory loader, perpetual spin or scroll interception. The process section includes one very faint static echo of the already authorized original symbol, not another WebGL instance.

The sculpture deliberately leaves after the opening threshold. Later continuity comes from the physical-left rail, paper/forest/sand panels, directional accents and progressive rules. It is not forced behind every reading section.

## Section transitions and interaction details

| Area                     | Final behavior and purpose                                                                                                                                                                                                                                                                                                             |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Opening                  | Header/rail, whole Arabic headline lines, support/CTA and studio falloff resolve in a short stagger. Essential content and SVG are immediately available; GPU readiness does not gate them. Strong physical-left rail/right sculpture composition retained.                                                                            |
| Introduction and values  | Warm-white panel occludes the departing sculpture; heading moves laterally, prose settles over a shorter distance, offset value rows enter from the opposite direction and their rules draw in sequence.                                                                                                                               |
| Rationale and statistics | Forest passage retains complete source copy. Exact 800+/200+/8+ figures receive a single scale/opacity accent. No counter, numerical replacement, repeated announcement or new substantiation.                                                                                                                                         |
| Six practices            | Full descriptions stay open. Hover, visible keyboard focus and pressed touch states sweep a sand field from the reading edge, extend a forest rule, shift the whole title slightly and send the directional arrow outward. Row dimensions/padding and verified destinations stay stable. No essential hover-only preview.              |
| Four-step process        | Sand field, existing stepped sequence and original copy retained. Rules fill with viewport progress and number emphasis grows gently; both reverse naturally. No pin, extra step, forced timing or hidden text.                                                                                                                        |
| Contact and footer       | Whole closing phrase/telephone/email accents, directional focus/hover feedback and existing functional contacts conclude the page. At 390/430px footer page/practice links share two columns; narrow widths and enlarged text stack, keeping office/contact full width. Approved VelonWeb credit and secure new-tab link remain exact. |

Section panels stay in normal document flow; no global clipping or scroll hijacking. Native anchor scrolling, direct fragments, back/forward and keyboard travel retain their browser semantics. Desktop rail preserves accurate aria-current and contrast across all surfaces, adds continuous overall-page progress and directional focus/hover feedback. Mobile keeps the separate compact native section index, a thin overall progress rule and a short disclosure accent; the global menu remains separate. Current section continues through the footer.

## Rendered review passes and reference study

1. **Opening and concepts:** actual forward/reverse threshold/recession recordings and 0/180/420/650/900px frames. Compared presence/negative space, retained threshold, identified the moving-canvas/software repaint problem and moved choreography into the stationary scene.
2. **Panel continuity:** desktop scroll states at 360/600/900/1400/2000/2600/3200/4000/4900/5700px. Reviewed panel rhythm, rail state and sculpture departure. Preserved normal panel flow instead of pinning the page.
3. **Practices, statistics and process:** paired arrival/settled section renders, service hover/keyboard states and process progress. Selected sand feedback for clear readable text during a moving background; no color inversion that depends on the sweep completing.
4. **Mobile/tablet:** actual 320/390/768 about/practice/process/contact/footer views, plus the nine-width production regression suite and enlarged text. Shorter mobile motions, no expanded drawing surface, full initial sculpture visibility and compact responsive footer verified.
5. **Final timing and safety:** final production entrance/transition/fallback captures and slow desktop/mobile walkthroughs; live preference changes, simulated animation failure, queued callbacks after unmount, no-JS, context loss, hidden/offscreen rendering, CSP and browser profiling reviewed. All reported final suites pass; raw earlier diagnostics remain separate.

The [reference](https://grlicalaw.com/) was revisited in real installed Chrome at desktop/mobile. Initial page loading, pointer/early wheel behavior, desktop practice/vision/values/team/contact anchors, mobile burger menu and mobile contact anchor were inspected. Wheel-only captures stayed in the early page; actual section links reached later sections reliably. The mobile contact anchor reached scrollY 8674 in the observed viewport. Principles adapted: stable navigation, one spatial subject, contrast/scale changes, section-dependent framing, clear rhythmic pauses and a compact mobile menu. Exact reference easings/camera settings were not recovered or copied. No reference code, statue, artwork, copy, fonts or photos enter the product or ZIP. Reference evidence stays outside the repository.

## Actual validation

- Strict TypeScript, zero-warning ESLint, Prettier, **29 unit/component tests in eight files**, asset/font/SVG integrity and **production build pass**.
- **147 production Playwright checks pass**, **49 per Chromium 160 / Firefox 162 / WebKit 27.2**, no retries/skips. Existing applicable coverage retained; canvas-size and hover-color assertions now check the explicitly changed visual contracts.
- **Six development checks pass**. Development motion comparisons return real 404s in production.
- Motion-specific checks: reversible full-page progress, final/initial active rail state, direct fragments, live reduced-motion release/restart without duplicate effects, failing native animation engine, once-only accents, progressive rules, shorter mobile effects, native touch activation/stable row dimensions and guarded review route.
- Existing checks retain nine widths, short/landscape and 200% text, no-JS source-complete content, real service/contact/legal destinations, menu keyboard/focus/history, reduced/data-saving/low-memory graphics gating, resize, context loss, hidden/offscreen suspension and settled idle frames. Axe reports zero violations in tested states; no complete conformance claim.
- **Dependency audit: zero vulnerabilities.** No package/lockfile changes, asset replacements, new fonts or remote effects.

Earlier diagnostics include floating-point tolerance/negative-zero test mistakes, CSS-duration serialization and checking an already-complete process rule. Initial visual-contract assertions expected the former forest service hover and canvas height. A superseded browser run overlapped rebuilding; it was stopped and is not accepted evidence. A component regression also reproduced a queued observer callback creating an effect after unmount; disposed guards reject it. Its initial incomplete fixture needed a strict TypeScript correction before the final check/build. Native touchscreen contexts also activate the real service anchor in all three engines; the destination is intercepted locally so no request is sent externally. Firefox DOMRect/protocol geometry differed by 0.000015px, so that cross-API assertion uses subpixel tolerance. The final fresh build/server run passed all 147 checks. Normal console and policy checks pass; expected simulated resource failures remain separate.

## Security, SEO and performance evidence

CSP/proxy/header/metadata/routing policy code is unchanged. Native effects write no product style attributes; all graphics/source assets remain local. Fresh nonce/no-store, parser-inserted unnonced-script blocking, strict production CSP, Arabic lang/dir/one H1, preview noindex, empty sitemap, guarded development pages and genuine missing-page 404 regressions pass. No unsafe-inline/eval, worker/blob/remote exception, invented schema, published English draft, form/provider or production migration introduced. Verified company copy, exact numbers, original brand hashes and approved secure footer credit remain.

| Resource, same local method           | Phase 05  | Phase 06                   | Change                                                                       |
| ------------------------------------- | --------- | -------------------------- | ---------------------------------------------------------------------------- |
| Initial JS, gzip equivalent           | 143,166 B | **144,823 B / 141.43 KiB** | **+1,657 B**, shared scheduler/native effects                                |
| Deferred graphics JS, gzip equivalent | 207,917 B | **208,171 B / 203.29 KiB** | **+254 B**, scene choreography/view framing                                  |
| CSS, gzip equivalent                  | 9,266 B   | **10,194 B**               | **+928 B**, motion/interaction/responsive rules                              |
| Fonts, decoded body total             | 95,544 B  | **95,544 B**               | Unchanged                                                                    |
| Images, decoded body total            | 82,428 B  | **86,748 B**               | +4,320 B: another cached use of the existing symbol SVG for the process echo |

Gzip equivalents recompress decoded response bodies; these are not deployment transfer claims. The additional SVG resource observation reports a 300-byte transfer/4,320-byte decoded body in this run, not a new image asset. Cold unthrottled loopback Chromium 160 identifies **ANGLE Vulkan SwiftShader software rendering**. Initial/deferred decoded scripts are 479,546/773,200 bytes. Desktop/mobile triangles remain 20,164/9,796, nine calls each. Drawing buffers: **482×900 desktop** (formerly 482×720; deliberate 25% height increase), **350×331 mobile** (unchanged). Settled 500ms windows record zero scene frames. Single-run desktop/mobile geometry preparation 60.2/39.2ms and first-ready marks 1034.5/997.5ms are cold host/JIT/shader observations, not controlled hardware benchmarks.

CDP tracing and Performance metrics cover separate ~10s forward/reverse scroll windows after initialization:

| Observed browser profile                                       | Desktop 1440×1000    | Mobile viewport 390×844 |
| -------------------------------------------------------------- | -------------------- | ----------------------- |
| Scroll sample duration                                         | 10006.1ms            | 10007.8ms               |
| Main-thread script duration delta                              | 114.79ms             | 181.74ms                |
| Layout duration delta / count                                  | 7.55ms / 34          | 9.28ms / 29             |
| Style recalculation delta                                      | 90.42ms              | 124.63ms                |
| rAF interval median / p95 / max                                | 16.7 / 33.3 / 33.4ms | 16.7 / 16.8 / 16.8ms    |
| Observed long tasks overlapping scroll window                  | 0                    | 0                       |
| Additional scene frames while offscreen / settled (600ms each) | 0 / 0                | 0 / 0                   |
| Running effects after reduced motion / scene                   | 0 / static           | 0 / static              |

Raw startup tasks include **1407ms desktop / 894ms mobile** during cold software-rendered graphics initialization, before these scroll windows. Any return-to-hero tasks remain visible in the raw long-task list. These costs are not folded into a claim of uniformly smooth rendering. CDP trace Paint totals were 32.28/12.39ms during the sampled window, not GPU timing. Product main content has zero style attributes in both profiles. Native animation/renderer/browser overhead varies with host scheduling. **No stable 60 FPS, physical-device/GPU/battery/thermal, Lighthouse or field Core Web Vitals compliance claim.** Raw records: `artifacts/phase06/performance.json`, `motion-profile.json`, `trace-1440.json`, `trace-390.json`.

## Evidence reproduction and local history

```sh
./scripts/npm.sh exec -- node scripts/capture-motion.mjs
MEASURE_PHASE=phase06 ./scripts/npm.sh exec -- node scripts/measure-sculpture.mjs
./scripts/npm.sh exec -- node scripts/profile-motion.mjs
EVIDENCE_PHASE=phase06 python3 scripts/package-homepage-evidence.py
```

Capture uses installed Chrome and local origins only. Concept comparisons additionally require the development server on port 3000. `CAPTURE_MOTION_MODE=studies` reproduces the separate interaction/mobile studies; `CAPTURE_GALLERY_ONLY=1` rebuilds gallery HTML from final manifest. Profiling uses bundled Chromium/CDP and should run without simultaneous captures/tests. Prior-phase artifacts remain untouched. Generated captures, videos, traces, source inspection and ZIP remain outside tracked files.

Verified archive: **54,099,180 bytes / 51.59 MiB**, **59 files**: **52 PNG screenshots**, **four WebM recordings**, HTML gallery, README evidence index and capture manifest. ZIP CRC, every archived byte against its source, gallery media/relative references and overlapping full-page walkthrough coverage pass. SHA-256: `fa75824b6aeb6903c1a072d2c65eab021f27a1af1db14031749081b1208c3466`. No private originals, restricted fonts, reference captures, source code or credentials are included.

Desktop/mobile walkthroughs are **61.80s / 61.88s**; threshold/recession comparison recordings are **20.08s each**. They are actual browser recordings, not still-frame slideshows. Walkthroughs show initial loading, slow complete forward scrolling with pauses, complete footer, reverse travel, section navigation and service/menu interactions. Original browser files are included without recompression. Manifest records coverage; sampled video frames and final gallery were inspected. Capture-frame labels describe stages, not exact real-device timing. Standalone gallery opens locally with all 52 image references and four video elements.

Four coherent Phase 06 increments make **27 total** after the final documentation handoff, preserving the original 23:

- `170f435` — feat: orchestrate cinematic homepage motion and sculpture passage
- `f5e05c8` — fix: reject motion callbacks delivered after cleanup
- `789862a` — test: validate cinematic motion and package review evidence
- Final review/native-touch handoff — generated hash available in git log and the owner handoff.

No rewrite, fabricated timestamps or empty commits. Nothing pushed or deployed.

## Remaining limits and Phase 07 readiness

Ready for **owner motion/visual review**, not automatic Phase 07 or production release. Phase 07 may address owner-approved targeted responsive/accessibility refinement after this gate. Physical iOS/Android/GPU/battery/thermal, manual screen readers/forced colors/native Arabic review, Lighthouse and field CWV remain unmeasured. Software/browser timing and occasional diagnostic rendering differences must not be represented as physical-device guarantees. Existing procedural shadow remains an approximation.

Shamel rights if adopted, English company translation approval, expanded vector lockup, photography rights if used, published-claim/statistical/legal/contact confirmation and preservation of every existing public route/media remain production gates. Homepage completion does not complete the six-page website. No secondary pages, English publication, WordPress/DNS modification, remote push or preview/production deployment occurred. **Stop before Phase 07 until explicit owner visual approval.**
