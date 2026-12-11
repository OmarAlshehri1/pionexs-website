# Phase 04 — original-symbol 3D review

Date: 11 December 2026, Asia/Riyadh. **Implemented locally; stop for owner visual approval before Phase 05.** Owner accepted the actual Phase 03 desktop/menu captures and explicitly authorized this phase. The prior 14 commits are intact. No push, preview deployment, WordPress, DNS or live-site change occurred.

## Local review

- Production build with enforced CSP: <http://127.0.0.1:3100/> while the local server runs.
- Development opening: <http://127.0.0.1:3000/>.
- Local comparison workbench: <http://127.0.0.1:3000/dev/sculpture/?pass=materials>. Other passes: `geometry`, `lighting`, `camera`, `fidelity`. This route returns 404 in production; it is not an English company page.

The server renders the Arabic title, original SVG, phone, links and navigation immediately. A small client gate waits for document load, visibility and an idle opportunity before importing Three/Fiber. Reduced-motion, save-data and reported memory ≤2GiB retain the SVG without importing graphics. The stage has the same layout dimensions throughout loading/failure.

## Geometry and fidelity

The hash-reviewed `/brand/symbol.svg` remains unchanged. SVGLoader parses its original outlines with the current `ShapePath.toShapes` API: **four disconnected shapes, seven internal holes**, preserving the asymmetric medical/scale terminals, curls, column and stacked bars. No approximate tracing, replacement scales, wordmark extrusion or additional emblem geometry.

Only centering, uniform 0.02 scale and y-axis inversion normalize source coordinates. Baking that reflection requires reversing triangle winding; unit tests check cap winding against normals. Extrusion uses 14 original-coordinate units of depth, 0.22 bevel size and 0.33 bevel thickness, one depth step. Desktop uses 16 curve segments/3 bevel segments; mobile/low uses 10/2. Rendered 22-depth/0.5-bevel alternatives were heavier around the smaller medical terminals and were rejected. Eight zero-area tessellation triangles are removed without simplifying source contours. Curved wall/bevel normals are smoothed; cap normals stay planar to avoid false diagonal pillow highlights. UVs are normalized so procedural grain covers the actual faces.

The desktop final scene renders **20,164 triangles including the two-triangle shadow plane**, nine calls, below the initial 30k/20 budget. The mobile scene renders **9,796 triangles**, also nine calls. Timings are recorded in PERFORMANCE.md and the raw measurement artifact.

An actual front orthographic white-mask render was compared with a rasterization of the unchanged SVG at the same projection. At an integer-aligned 427×544 stage, thresholded mask intersection-over-union was **95.58%** (2,353 differing boundary pixels / 53,209 union pixels). Antialiasing, tessellated curves and raster thresholds differ; this supports visual fidelity review and does not assert pixel identity. `artifacts/phase04/fidelity.json`, `fidelity-front.png`, and final `comparison-fidelity.png` preserve evidence. Topology/bounds/winding tests provide separate checks. Owner acceptance of brand fidelity remains the phase gate.

## Materials, lighting and camera

Actual rendered comparisons are in `artifacts/phase04/final/comparison-materials.png` and `comparison-lighting.png`.

| Material              | Implemented comparison                                                                                                    | Evaluation                                                                                                                            |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Brushed champagne     | Sand base, metalness 0.88, roughness 0.34, environment intensity 1.15, restrained local grain, anisotropy 0.22 on desktop | Selected: clearest edge response and distinction between planar faces and substantial walls, without yellow-gold or chrome coloration |
| Sand satin metal      | Metalness 0.66, roughness 0.50, environment 0.95                                                                          | Calmer and lighter, but loses some depth/reflection response in the forest environment                                                |
| Architectural ceramic | Metalness 0.08, roughness 0.67, environment 0.70, slightly deeper grain                                                   | Strong silhouette, but visually closer to plaster and less responsive than the selected metal                                         |

All use official sand `#E3C7A7`, with official warm white `#FFF9F7` and forest `#224D3D` in lighting/environment. Darker edge response is a material adaptation, not a new identity color. No third-party textures or HDRs. A deterministic 128px grain map (64px low tier), 64px soft-shadow map and three procedural photographic softboxes are generated locally. PMREM uses 128px desktop/64px low-tier input. Key/fill/rim directional lights and a restrained hemisphere fill provide separation. Soft/gallery/raking variants were actually rendered; the gallery setup retains readable front faces with controlled darker recesses. ACES tone mapping/exposure 1.05 controls highlights. No bloom, neon, postprocessing or real-time shadow-map pass.

Grounding uses a cheap procedural contact-shadow approximation, **not a physically simulated cast shadow**. Transparent canvas, subtle sand-derived upper light falloff and forest-derived lower shadow integrate the stage into the hero. No photographic background or unrelated texture.

The selected camera is perspective, 30° desktop and 33° mobile. Distance/framing adapts to stage aspect; the desktop resting pose is x=0.055, y=−0.26, z=−0.025 radians. Orthographic and fully frontal alternatives were rendered and rejected as less spatial. Physical-left rail, protected Arabic reading column and right sculpture remain. Tablet and short laptop get their existing dedicated layouts. Mobile stacks title/CTA, full sculpture and support; it uses its own camera, lower shading/environment/geometry complexity, antialiasing and DPR cap rather than a scaled desktop canvas.

## Interaction and lifecycle

Pointer movement within the stage controls bounded x/y tilt (±0.045/±0.11 radians); leaving returns to rest. Exponential damping uses elapsed frame time, with long-gap clamping. Touch pointers do not drive tilt. Introductory scroll adds at most 0.045/0.12 radians and 0.12 world-unit lift as the hero leaves. The pose function is reusable for later approved sections; no future choreography, pinning, scroll interception, sensors or continuous spin.

R3F uses demand rendering and stops after convergence. Offscreen or hidden documents set the frame loop to never. Sustained slow moving frames downgrade DPR once to 1. Normal caps: 1.5 desktop, 1.15 mobile/low; actual DPR follows the device up to these limits. Low tier omits anisotropy/clearcoat. Geometry/materials/textures/environment targets, roots, contexts, observers and listeners are released on teardown. Runtime motion/data preference changes replace the canvas cleanly; repeated toggles are browser-tested.

Context loss, unsupported initialization, deferred script failure and scene errors restore the original SVG without a reload or retry loop. The SVG retains its accessible name; the canvas is decorative/aria-hidden and never intercepts links, text selection or touch scrolling. No-JavaScript content and native mobile disclosure remain usable.

## Phase 03 refinements

Header lockup stage grows from 13rem to 16rem desktop and up to 12rem mobile, preserving original alpha/proportions. Global links grow to 1.125rem; desktop rail labels to 1.0625rem and indices to 0.75rem, with space for the active dot. The established Arabic hierarchy/wording remains; the protected copy area narrows slightly to balance the larger sculpture. The contact area now reserves the rail lane separately from its internal 1.5rem content inset, so the physical-left phone/legal links have consistent breathing room. Tablet/mobile keep their own gutters. The background refinement initially extended 4px beyond narrow screens; its bounds were corrected and all nine normal/enlarged-text widths pass.

## Actual rendered review passes

| Pass                   | Evidence and decision                                                                                                                                                                                                                   |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1 — Geometry           | Compared front/no-bevel, 14/0.22 and 22/0.5; corrected reflection winding, source-coordinate UVs and zero-area tessellation; selected bounded bevel/depth                                                                               |
| 2 — Materials          | Rendered champagne/satin/ceramic together; selected champagne for wall/edge definition and controlled warmth                                                                                                                            |
| 3 — Lighting           | Rendered soft/gallery/raking; retained gallery balance with local softbox reflections and restrained rim/fill                                                                                                                           |
| 4 — Camera/composition | Rendered orthographic/perspective/frontal and desktop layouts; selected 30° perspective, protected copy column and revised rail/header/contact spacing                                                                                  |
| 5 — Mobile/interaction | Inspected 390/320/768/1280 renders; verified touch-safe poses, pointer return, scroll/offscreen behavior and static preferences                                                                                                         |
| 6 — Final refinement   | Restored planar cap normals after all-surface smoothing produced false diagonal highlights; inspected final desktop/mobile, pointer and comparison captures; mobile antialiasing plus reduced tessellation removes rough low-tier edges |

Early captures that still showed the fallback over the scene or incomplete fade were diagnostic failures, not accepted material evidence. The final capture helper waits for all canvases to render and crossfades to finish. Comparison controls remain development-only.

## Validation and security/SEO

- Clean exact-lockfile `npm ci` succeeds on Node 24.24.0/npm 11.21.3; `npm ls --all` resolves; dependency audit reports **zero vulnerabilities**. Optional fsevents installation scripts were not approved or needed.
- Strict TypeScript, zero-warning ESLint, Prettier, **25 unit/component tests in six files**, asset/font provenance/safety checks pass. Production build succeeds.
- Final production Playwright suite: **108 passed**, 36 per Chromium 160, Firefox 162 and WebKit 27.2. No retries/skips. Graphics initialization, actual context loss, unsupported context, blocked deferred script, reduced motion/save-data/low-memory, repeated canvas replacement, simulated document visibility, idle/offscreen pause and all-nine-width initialized resizing are covered.
- Existing navigation/no-JS/keyboard/mobile menu/short landscape/200% root-text/axe/security/SEO tests retained. One historical Phase 03 assertion expecting zero canvases was updated to require the decorative aria-hidden canvas and original SVG accessible name. Normal/enlarged text pass at 320/375/390/430/768/1024/1280/1440/1920. Axe reports zero violations in tested mobile, desktop, open-menu and scrolled-contact states.
- Development suite: **6 passed**, two per engine. No claim of manual screen-reader or physical-device validation.
- Production scene initialization reports no unexpected console/page errors or CSP violations. Canvas has no inline style attribute: direct R3F createRoot uses CSS dimensions and wraps Three's actual instance setSize with updateStyle=false. Existing nonce CSP, no unsafe-inline/eval/blob exception, no-store, security headers and preview noindex stay enforced.
- Parser-inserted unnonced script blocking, fresh nonces, server-rendered Arabic, metadata, noindex, robots disallow, empty sitemap and unpublished/specimen production 404 guards pass. No new factual copy, English draft publication, canonical/route migration or company schema.

## Dependencies and performance evidence

Three **0.187.0** / React Three Fiber **9.8.2** are stable MIT runtime dependencies. **@types/three 0.187.0** is MIT development-only. Fiber's installed React/Three peer ranges accept React 19.3.1 and Three 0.187.0 without forced overrides. No Drei, GSAP, physics runtime, HDR or model download was added. Type tooling brings development-only packages including Rapier (Apache-2.0), Tween, fflate and meshoptimizer (MIT); these are not imported by the website. Additional resolved runtime dependencies are MIT except ieee754 (BSD-3-Clause). Notices/provenance are retained in `licenses/webgl/` and lockfile integrity hashes.

See PERFORMANCE.md for final initial/deferred byte counts, geometry counts and available local timings. The actual Chromium renderer identifies **ANGLE Vulkan SwiftShader**, a software renderer. Browser initialization/idle tests and screenshots do not establish hardware GPU frame rate, mobile battery/thermal behavior or field Core Web Vitals. No Lighthouse, real-device INP, manual screen-reader conformance or production-host transfer/compression claim is made.

## Evidence files and reproduction

All images/recordings are ignored, outside tracked source files, under `artifacts/phase04/final/`:

- `opening-{1920,1440,1280,768,390,320}.png`: actual full-page captures; matching `viewport-{width}.png` captures.
- `sculpture-closeup.png`, `comparison-geometry.png`, `comparison-materials.png`, `comparison-lighting.png`, `comparison-camera.png`, `comparison-fidelity.png`.
- `pointer-upper.png`, `pointer-lower.png`, `introductory-scroll.png`, `mobile-menu.png`, `svg-fallback.png`, `reduced-motion.png`.
- `walkthrough-desktop.webm` (15.52s), `walkthrough-mobile.webm` (9.72s): actual browser entrance, pointer-driven sculpture response, natural scroll, mobile presentation/menu.

With local development and built review servers running:

```sh
./scripts/npm.sh exec -- node scripts/capture-sculpture.mjs
./scripts/npm.sh exec -- node scripts/measure-sculpture.mjs
```

Capture origins accept loopback only. Raw performance: `artifacts/phase04/performance.json`; full test output: `artifacts/phase04/production-tests.txt`; HTML report: `playwright-report/production/index.html`. Private reference captures remain outside this repository. The source [GrlicaLaw](https://grlicalaw.com/) was revisited in actual Chromium desktop/mobile, with pointer and scroll captures; no source code/assets were copied.

## Local history

The original 14 commits are preserved. Five actual Phase 04 increments make **19 total commits**: original geometry/controls (`a4ac9c4`), scene/fallback integration (`f76ecdd`), mobile quality/complexity (`a7417b9`), lifecycle/browser validation (`35d18ac`) and the final documentation/evidence commit. See [PROGRESS.md](PROGRESS.md) and `git log` for the complete history and generated final hash. No history rewrite or remote push.

## Remaining limitations and Phase 05 gate

Owner visual acceptance of sculpture fidelity, material/lighting and desktop/mobile composition is still required. The engineering boundary is ready for the next homepage phase **after explicit approval**; Phase 05 has not started. Physical Android/iOS/GPU, battery/thermal, manual assistive-technology/forced-colors and native-reader typography review remain outstanding. The local soft shadow is an approximation; no photorealistic cast-shadow simulation is claimed. Rendering sophistication remains subject to owner review, not an objective test pass.

Existing Shamel rights, expanded vector lockup, approved translations, photography, factual/legal/contact questions and retained legacy routes/media remain production gates. No final Three/scroll sequence across unbuilt sections, secondary pages, publication or deployment is authorized by this implementation.
