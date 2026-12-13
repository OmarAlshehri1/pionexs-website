# Performance and rendering strategy

All numbers below are proposed budgets/targets, not observed results. No Lighthouse or real-user field measurements were run during Phase 01. Audit date: 11 December 2026.

## Budgets

| Metric / resource                            | Initial acceptance target                                                                | Measurement                                                                    |
| -------------------------------------------- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Field CWV                                    | p75 LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 separately for mobile/desktop                        | Authorized CrUX/Search Console or privacy-reviewed RUM when enough data exists |
| Lighthouse                                   | Aim ≥90 performance on both defined desktop/mobile profiles; document material tradeoffs | Median of three production-build cold runs, fixed tool/device/network profile  |
| Initial route JS excluding deferred WebGL    | ≤180KiB compressed transferred                                                           | Build analyzer and browser network; count framework/runtime too                |
| Deferred WebGL JS                            | ≤350KiB compressed incremental target                                                    | Separate chunks/network; investigate/select imports if over budget             |
| First viewport images / fallback             | ≤200KiB mobile, ≤350KiB desktop                                                          | Responsive selected resources, not original master files                       |
| Initial fonts                                | ≤150KiB compressed total; no more than two essential weight files if feasible            | Actual licensed subset/coverage review; Arabic shaping takes priority          |
| Initial route transfer excluding deferred 3D | ≤650KiB mobile target                                                                    | Cold navigation network capture                                                |
| 3D asset transfer                            | ≤600KiB total additional model/environment resources                                     | Prefer code extrusion, procedural lights; no large HDR by default              |
| Geometry / draw calls                        | ≤30k triangles, ≤20 calls initial scene target                                           | Runtime renderer statistics on approved symbol geometry                        |
| Rendering                                    | Aim 60fps desktop, sustainable 30fps mobile; no continuous idle work                     | Browser frame profiles plus representative physical devices                    |

Budgets are starting constraints; they are not guarantees that a particular library/scene fits. If measurements exceed them, first remove unnecessary imports/passes/resources; record justified exceptions with owner review and retained CWV goals. JS budgets refer to transfer encoding (record gzip/Brotli), not uncompressed bundle sizes.

## Critical path

Server-render essential title, introduction, CTA and footer links. Avoid mandatory preloaders. The hero uses reserved dimensions and a lightweight approved static symbol fallback; it must be eligible to render immediately, while WebGL loads after critical content and capacity checks. Use priority/preload only for the real LCP candidate, not every image. Dynamic import the scene from its client wrapper; avoid shipping Three/Drei through a broad shared barrel. Load no canvas for users choosing static/reduced motion or when WebGL is unavailable.

Use explicit width/height or aspect ratio, responsive sizes and modern formats. Never send 4500px social templates to mobile. Create intentional crops from approved sources, lazy-load below fold, and preserve text as HTML. Self-host licensed WOFF2, subset only with permission and Arabic shaping tests, minimize weights, set sensible font-display and matched fallback metrics to limit CLS. A font swap must not break carefully reviewed Arabic line wraps.

## Adaptive WebGL

Initial proposal: DPR cap 1–1.25 mobile, 1.5 desktop (2 only if profiling justifies it); antialias/material/reflection quality tiers, modest bevel segments and reusable geometry/materials. Avoid multipass post-processing, bloom, real-time shadow maps and large HDR textures by default. Use a small procedural studio environment or licensed optimized environment if approved; shadows may be a cheap reviewed static/contact approximation if sufficient.

Use demand rendering while settled, invalidate on pointer/scroll pose changes, pause when document hidden or hero/active scene out of view, and dispose geometry/materials/textures/listeners on unmount. Do not run GSAP plus an unrelated perpetual loop updating React state each frame. Damp bounded target rotations through refs; no infinite spinning. Detect context creation/loss and show reserved static fallback without retry storms or layout movement. Repeated mount/unmount must not leak GPU contexts.

Reduce quality based on observed frame time and conservative capability tiers, not user-agent labels alone. Respect `prefers-reduced-motion`, save-data signals where available and user choice. Avoid using unreliable deviceMemory/connection support as a mandatory gate. Provide a clear static experience even if imports fail or JavaScript is disabled.

## Layout and animation

Use transforms/opacity, batch reads before writes and measure only at controlled resize/font-ready points. IntersectionObserver controls active sections/offscreen behavior. Scope and revert ScrollTrigger timelines on navigation/breakpoint changes. Avoid global scroll hijacking, repeated getBoundingClientRect during scroll, excessive pinned full-height scenes and animation-induced reading delays. Use stable/small/dynamic viewport units intentionally to handle mobile browser bars without hero jumps.

## Delivery and testing

Cache fingerprinted assets immutably; choose HTML caching based on static/hash versus dynamic nonce CSP decision. Keep untrusted form responses private/no-store. Serve compression and optimized image sizes from approved hosting, with measured cache headers; do not assume CDN behavior. Minimize third-party scripts/maps/tracking and load only after appropriate approval/privacy requirements.

Desktop lab: fixed 1440px viewport, production build, cold/warm navigation and GPU frame profiling. Mobile lab: fixed throttled CPU/network profile at 390px; then real mid-range Android Chrome and iPhone Safari, touch scroll and low-memory/background recovery. Test slow network, offline scene failure, no WebGL, reduced motion and landscape. Record device/browser/build/tool versions and resource waterfall with each result. Lab TBT is not a measured replacement for field INP. Post-release field p75 needs sufficient time/sample; report unavailable data honestly.

Reference: [Core Web Vitals thresholds and lab/field distinctions](https://web.dev/articles/vitals).

## Phase 02 observed baseline

Production build succeeded with dynamic server-rendered root/not-found/dev-guarded entry and static robots/sitemap. All authored page/components are server components; no motion/3D or UI framework dependencies are installed. Script payload still includes Next/React routing/hydration runtime. Per-request nonce CSP deliberately trades static HTML caching for a narrow enforced policy; re-evaluate hosting/performance on actual deployment before release.

Measured cold browser contexts at 1440 × 1000 and 390 × 844 on unthrottled local production server (11 December 2026): requested scripts 466,774 decoded bytes / **140,511 bytes gzip equivalent** (~137.2 KiB), stylesheet **4,164 bytes gzip equivalent**, fonts **95,544 bytes**, images **82,428 bytes** (symbol plus lockup). Script equivalence is computed with Node gzip over decoded requested response bodies, not represented as field transfer or a Lighthouse score. Both viewports requested the same foundation resources. Detailed resource/encoded timing evidence is in ignored artifacts/phase02/baseline.json.

The initial JS target of 180 KiB compressed and font target 150 KiB are met by this baseline. Explicit image sizes and full self-hosted WOFF2 coverage are in place; font fallback metrics/swap reduce shifts, but no field CLS guarantee is claimed. No remote font/photography/environment request is needed. Responsive/reflow/reduced-motion/no-JS tests pass in all three engines. This is a foundation measurement, not final homepage performance: no Lighthouse score, throttled-device lab CWV, real-device GPU/INP or real-user field measurements were performed.

## Phase 03 measured opening

No dependencies added. Only native-menu enhancement and section observer are client boundaries; hero/header content/static symbol remain server-rendered. CSS entrances finish within 800ms, with no continuous requestAnimationFrame loop or pinned scroll scene. IntersectionObserver reads registered target geometry only on observer/resize/hash updates. Existing local-font and static-image bytes are unchanged; no remote font/photo/lighting downloads.

Cold unthrottled local production at 1440×1000 and 390×844 requested **141,758 script bytes gzip equivalent / 470,145 decoded**, **6,608 CSS bytes gzip equivalent**, **95,544 font bytes**, **82,428 image bytes**. Script delta from Phase 02 is approximately 1.2 KiB gzip equivalent. Raw observations: ignored artifacts/phase03/baseline.json. This is not a Lighthouse/field-CWV or real-device GPU/INP assessment. Phase 04 must budget geometry/materials/DPR and offscreen/disposal behavior while preserving static fallback and the current CSP.

## Phase 04 measured scene and limits

Final production, Chromium 160.0.8195.19, cold browser contexts at 1440×1000 and 390×844, unthrottled loopback server. Final measurements were run after browser suites/captures completed. Actual renderer string: **ANGLE Google Vulkan SwiftShader (LLVM 10.0.0)**, software rendering. This is not a physical GPU/mobile-device profile.

| Observation                                         | 1440 desktop                                        | 390 mobile                      |
| --------------------------------------------------- | --------------------------------------------------- | ------------------------------- |
| Initial requested JS                                | 472,816 decoded / **142,833 gzip-equivalent bytes** | Same                            |
| Deferred Three/Fiber/scene JS                       | 772,655 decoded / **207,906 gzip-equivalent bytes** | Same code; lower rendering tier |
| CSS                                                 | 7,065 gzip-equivalent bytes                         | Same                            |
| Fonts                                               | 95,544 decoded bytes                                | Same                            |
| Images                                              | 82,428 decoded bytes                                | Same original symbol/lockup     |
| Scene triangles / calls                             | **20,164 / 9**                                      | **9,796 / 9**                   |
| Drawing buffer at device DPR 1                      | 482×720                                             | 318×390                         |
| Frames during settled 500ms window                  | **0**                                               | **0**                           |
| SVG parsing + geometry preparation, one observation | 57.1ms                                              | 38.7ms                          |
| Deferred import mark → first ready frame            | 163.1ms                                             | 131.9ms                         |
| Navigation → first ready frame                      | 984.6ms                                             | 976.5ms                         |

Initial JS is ~139.5KiB gzip equivalent, ~1.05KiB above Phase 03; deferred graphics ~203.0KiB, total JS ~342.5KiB gzip equivalent. These are sums of Node gzip over decoded response bodies, **not claimed hosting transfer encodings**. No model/HDR/texture files are downloaded. The unchanged 4,320-byte SVG is reused to construct geometry; procedural textures/reflections are generated locally. Initial JS/font/geometry/call targets remain within their starting budgets. No additional script/worker/remote-origin policy permission was needed.

Rendering waits for document load, visibility and an idle opportunity, with a 750ms scheduling delay and 1.5s idle timeout. Essential SVG/content do not wait. Reported reduced motion/save-data/memory ≤2GiB bypass graphics imports. DPR caps are 1.5 desktop / 1.15 low; slow moving frames downgrade once to 1. Mobile reduces curve/bevel subdivisions, environment/grain resolution and shading features, with antialiased edges. Demand frames stop after settling; offscreen/document-hidden behavior and resource teardown are browser-tested. No claim of sustained 60/30fps or battery/thermal safety without hardware measurements.

Short buffered observer windows reported no layout-shift entries. Initial LCP entries were the SVG IMG at 52ms desktop/36ms mobile on this loopback run; those single unthrottled observations are **not final CWV compliance**, a Lighthouse score, INP measurement or a representative network/device profile. Geometry work still occupies a measurable main-thread task after initial content; representative mobile profiling remains a release concern. Field p75 metrics need post-release evidence.

Reproduce with `./scripts/npm.sh exec -- node scripts/measure-sculpture.mjs` against the built local port 3100 server. Raw resource/body/gzip, mark/measure, browser/renderer, observer and idle evidence is ignored at `artifacts/phase04/performance.json`. Package graph is `artifacts/phase04/dependencies.txt`. Screenshots/recordings and art-direction decisions are in PHASE_04_REVIEW.md.

## Phase 05 implemented evidence — 11 December 2026

Final isolated cold loopback observations at 1440×1000 and 390×844: initial JS 143,166 gzip-equivalent bytes / 474,298 decoded (+333 gzip bytes vs Phase 04), deferred graphics 207,917 / 772,681 (+11 gzip bytes), CSS 9,266 gzip (+2,201). Fonts 95,544 decoded and images 82,428 decoded are unchanged. No new package, texture, model, HDR or font. Gzip equivalents are recompressed decoded response bodies, not deployment transfer claims.

Chrome 160.0.8195.19 identifies ANGLE Vulkan SwiftShader software rendering. Desktop/mobile triangles 20,164 / 9,796; nine calls each; zero settled frames in 500ms. Mobile drawing buffer 350×331 reflects the tighter stage; desktop 482×720. Single-run geometry preparation 74.0/42.6ms and first ready frame 1036.5/1001.2ms are cold-JIT/host-sensitive observations, not a controlled hardware regression benchmark. Short observers recorded no layout-shift entries and SVG-image LCP entries at 68/56ms; no final CWV/INP/Lighthouse or hardware/battery/thermal claim. Navigation caches positions; inactive sculpture scroll callbacks avoid layout reads. Raw method/output: `artifacts/phase05/performance.json`, `performance-summary.txt`; reproduce using `MEASURE_PHASE=phase05 ./scripts/npm.sh exec -- node scripts/measure-sculpture.mjs`. Phase 04 measurements are preserved. Full method/table/limitations: [PHASE_05_REVIEW.md](PHASE_05_REVIEW.md).

## Phase 06 implemented measurements — 11 December 2026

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

Profiling/measurement helpers and complete review: [PHASE_06_REVIEW.md](PHASE_06_REVIEW.md). Run them separately from tests/captures. No dependencies, fonts, texture/HDR/model or original-asset changes.

## Phase 07 actual per-page payloads

Fresh isolated Chromium 160, 1440×1000 loopback production response-body measurements: homepage initial JS 144,776 gzip-equivalent bytes (−47 vs Phase 06), deferred graphics 208,171 unchanged, CSS 11,742 (+1,548), fonts 95,544 decoded unchanged, images 86,748 decoded unchanged. Each of about/services/contact/terms/privacy: initial JS 143,770, deferred zero, CSS 11,742, fonts 95,544 decoded, images 78,108 decoded, zero canvas/no scene-import marker. The generated shared stylesheet includes secondary styles; no zero-cost CSS claim. Gzip equivalents are computed over actual decoded response bodies, not wire-byte claims; image observations include cache uses. Raw JSON is `artifacts/phase07/pages-performance.json`, produced by `scripts/measure-pages.mjs`. Approved homepage geometry/material/threshold remains unchanged. Physical GPU/mobile/battery/thermal, Lighthouse and field Core Web Vitals were not measured. See [Phase 07 full table/method](PHASE_07_REVIEW.md).

## Phase 07B measured continuous journey

Isolated Chromium 160/SwiftShader loopback measurements: homepage initial JS 144,744 gzip-equivalent bytes (−32 vs Phase 07), deferred graphics 208,323 (+152), CSS 14,802 (+3,060). Each secondary page: 142,937 initial JS (−833), CSS 11,910 (+168), no deferred graphics/canvas. Fonts unchanged at 95,544 decoded bytes. Canvas buffers are 562×620 desktop and 343×254 mobile; unchanged 20,164/9,796 triangles and nine calls. Single cold geometry preparation 64.8/39.6ms; first ready marks 1093.5/996ms. Settled 500ms windows produce zero frames.

Separate ~10s traced scroll windows: script 107.27/188.79ms, layout 3.04/5.06ms, style recalculation 33.27/68.15ms, no overlapping long tasks. Desktop rAF median/p95/max 33.3/33.4/50ms; mobile 16.7/16.8/16.8ms. Desktop TaskDuration is 10.005s of 10.032s (mobile 3.672s): software graphics/browser cost is substantial despite low script/layout work. Separate cold startup tasks include 1432/886ms. No physical GPU, stable 60 FPS, battery/thermal, Lighthouse or field CWV claim. The raw profile's inherited “offscreen” sample is a post-scroll settled window; actual offscreen behavior is separately tested, not inferred from that label. Full method, limits and results: [Phase 07B review](PHASE_07B_REVIEW.md). Raw records remain in `artifacts/phase07b`.

## Phase 07C bounded autonomous rendering — 12 December 2026

Isolated Chromium 160/ANGLE Vulkan SwiftShader loopback observations: initial JS 145,129 gzip-equivalent bytes (+385 vs 07B), deferred scene 208,950 (+627), homepage CSS 14,784 (−18). Secondary pages stay at 142,937 initial JS and zero deferred graphics/canvas, with CSS 12,278 (+368). Fonts unchanged at 95,544 decoded bytes. Buffers reduce to 490×512 desktop and 312×187 mobile; 20,164/9,796 triangles and nine calls remain. Single cold geometry 61.7/39.7ms; ready marks 1079.2/996.9ms.

New autonomous behavior deliberately renders while visible: 140 callbacks/6013.2ms desktop (~23.3/s) and 105/6003.7ms mobile (~17.5/s), against nominal requests of 24/18Hz. The six-second idle windows report **3746.86/1467.44ms task duration**, despite only 33.82/59.95ms script and zero layout/style. This is substantial software-rendering cost, not a claim that idle motion is free. Paused (~1505ms), hidden (~705ms) and verified mobile offscreen (~1004ms) windows record **zero additional frames**. Reduced motion has zero running effects/static SVG. A session pause is available throughout the homepage.

Separate ~10s forward/reverse windows: 378/499 callbacks, 114.39/173.12ms script, 1.68/2.85ms layout, 30.61/50.75ms style; no overlapping long tasks. Desktop task bracket ~10.063s includes sampling/driver overhead and is not GPU time. Cold software initialization has 1388/878ms long tasks in the separate profile. Two tiny desktop recent-input shift entries (~0.0000198 each), none mobile; no final CWV/INP/CLS/Lighthouse claim. No physical-device FPS, GPU power/battery or thermal measurement. Full context/table: [Phase 07C review](PHASE_07C_REVIEW.md). Raw `performance.json`, `pages-performance.json`, `refinement-profile.json` stay in `artifacts/phase07c`; profiling ran without the test/capture jobs active.

## Phase 07D route-specific graphics — 12 December 2026

Every enhanced route now imports the shared deferred scene: 209,286 gzip-equivalent bytes (~204.4 KiB); secondary routes previously had zero graphics bytes. Initial scripts: Home 145,813 / each secondary 145,049. Fonts unchanged 95,544 decoded bytes. Final measured CSS is recorded per route in `artifacts/phase07d/pages-performance.json`; gzip equivalents over decoded responses are not wire measurements.

Installed Chrome 159 / ANGLE Metal Apple M1, requested DPR 2 desktop / 3 mobile, caps 1.5/1.15 and legal 1: 1,200ms autonomous windows produce 28 frames desktop / 21–22 mobile; sampled main-thread task duration 25.48–58.47ms. Legal settles at zero frames / 12.83–13.54ms tasks. Immediate pause windows all add zero frames; every verified fully-outside window also adds zero. Desktop Home/Contact remain partly visible at the footer, so those samples are not offscreen claims. Full raw driver/buffer/initialization data: `artifacts/phase07d/route-profiles.json`. Different renderer from 07C means no direct speedup claim. No physical phone, stable FPS, battery, thermal, Lighthouse or field-CWV claim. See [07D review](PHASE_07D_REVIEW.md).

## Phase 08 final production engineering — 12 December 2026

Three repeated Lighthouse 13.8.0 / installed Chrome 159.0.8154.58 runs per page/mode before and after. Final performance medians: Home mobile **96 (96–97)**, About **98 (97–98)**, Services **98 (95–98)**, Contact **98 (98–98)**, Terms **98 (98–98)**, Privacy **98 (97–98)**; all desktop **100**. Baseline mobile medians were 98/98/99/98/99/99. Automated accessibility/best practices are 100 on all routes/modes. Preview SEO remains 66 due to intentional noindex; six separate loopback publication-contract SEO audits are 100, without approving a release.

Final median mobile LCP Home 1,998ms, About 985ms, Services 983ms, Contact 984ms, Terms 905ms, Privacy 906ms; sampled navigation CLS zero. Home TBT increases 136.5→197ms; other route timing/ranges appear in the full report. These are loopback simulated laboratory observations, not field CWV/INP or Saudi-network guarantees. The separate first cold Home mobile pass scored 73 with ~1,806ms TBT; fresh browser profiles do not reset driver shader caches. Preserve that startup warning. No overall speedup is claimed.

Initial JS gzip equivalents: Home 146,481 bytes (07D 145,813, +668); secondary 145,717 (07D 145,049, +668). Shared deferred renderer 209,406 (+120). CSS Home 17,858 / secondary 15,352 bytes; fonts 95,544 and image bodies 82,428 decoded bytes; observed requests 21/22. Source-backed schema/recovery/security controls have a real cost. Exact application dependencies, lockfile, fonts and original source graphics are unchanged. Payload values are gzip computations over decoded responses, not production wire bytes.

Explicit asynchronous shader precompilation was tested, increased repeated mobile blocking time and was rejected. Retain the original demand-draw path, a task opportunity between geometry/environment preparation and resource/timing counters. Same Metal/M1 route-profile setup as 07D: requested DPR 2 desktop / 3 mobile, caps 1.5/1.15 (legal 1). Nonlegal active windows add 28–29 desktop / 22 mobile callbacks in ~1,200ms; sampled task durations 35.52–60.19ms. Legal settles at zero frames. All immediate pause and verified fully-outside windows add zero frames; partly visible desktop Home/Contact footer windows are not offscreen evidence. Resource counts/approximate JS heap are recorded, not VRAM bytes or GPU timings. No stable-FPS/battery/thermal/physical-device claim.

Synthetic event-timing observations cover twelve page/width scenarios and remain distinct from field INP. Manual physical devices and real-user/production geography are release follow-ups. Full scores, timing ranges, payloads, graphics and rejected-candidate/cold-cache evidence: [Phase 08 engineering report](PHASE_08_REVIEW.md); raw data in `artifacts/phase08` and its curated engineering archive.

## Final corporate/bilingual measurements — 13 December 2026

The complete current [review](FINAL_BILINGUAL_REVIEW.md) records 28 final Lighthouse samples across twelve routes and both profiles, repeated homes, resource deltas, trace failures and raw evidence. Mobile performance is 92–98; desktop 100; accessibility/best practices 100. SEO63 reflects the intentionally retained noindex guard. Maximum lab LCP3.122s means the 2.5s target is not met uniformly; maximum TBT185.5ms and CLS0.0237 are observed, not field guarantees.

The selected official Plex files increase requested Arabic-home fonts to267,852B from95,544B. Source files total290,588B; other English routes request66,340B except Home138,244B and About142,276B. Native responsive hero adds75,964B mobile /118,120B wide desktop. Initial home JS151,930B gzip-equivalent; deferred209,463B; CSS20,391B. Raw24-context data and exact method are in the archive. The prior font budget is exceeded under the explicit typography choice; do not conceal that cost or disable graphics/indexing protections for scores.

Document-space travel follows native compositor scrolling before JS frames, avoiding transient fixed-layer copy overlap. Layout/text reservations are measured on font/layout changes. Four native-Chrome AppleM1/ANGLE Metal profiles retain one canvas, zero sampled paused/settled frames and bounded independent ambient rendering. No new dependency/HDR/model or per-frame React state. Physical phones, field INP/CWV, battery/thermal and hosted performance remain unmeasured.
