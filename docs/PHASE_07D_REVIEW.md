# Phase 07D — creative correction and visual review

**Implemented and locally validated; final evidence inspected. Owner visual approval remains pending. Phase 08 is not authorized.** Preview: <http://127.0.0.1:3100/>. Review date: 12 December 2026.

## Direction and information design

The selected direction is an Arabic editorial practice with architectural structure: original champagne sculpture, forest/sand/paper surfaces, clear reading measures and different information patterns. The approved homepage side-to-side journey remains; chapter thresholds are shorter and the object stays within its reading chapter before crossing. No reference artwork, code, identity or typography was imported. The actual [GrlicaLaw reference](https://grlicalaw.com/) was opened and its browser captures inspected for focal hierarchy, depth and rhythm; private reference captures are excluded from Git and the review archive.

- **Home identity:** the three verified values become the typographic focal point above the supporting source paragraphs. No new marketing claims.
- **Rationale:** exact published 800+, 200+, 8+ figures precede the source rationale. Indivisible LTR groups, shared number rows and right alignment connect each figure to its label. The years line has its own reserved row. Original publication/owner-confirmation status is unchanged.
- **Practices:** native radio choices and a separate detail field. All six options appear before the detail in DOM and reading order. Every description and destination remains server-rendered and operable without JavaScript. Three actual desktop compositions were compared; the compact two-column Services index was selected. Wide-screen choice labels are navigation size rather than captions.
- **Process:** a compact connected four-stage path, restrained markers and exact source descriptions; no two-by-two block grid or large pinned panels. Removed the old number-opacity scrub after an actual contrast failure.
- **About:** compact masthead, firm identity/profile with depth sculpture, full-width value foundation, two-column founder spread, and distinct team/alliance editorial bands. Removed the repeated page/section heading. Sculpture containment was corrected after the values screenshot exposed overlap.
- **Services:** compact introduction, selectable atlas and six source-backed chapters containing all 30 subservices. Selection subtly changes sculpture yaw without changing the mark.
- **Contact:** contact channels and suspended sculpture share the arrival composition. Phone, email, socials, office and approved map link remain native actions. Removed the empty repeated introduction.
- **Legal:** quieter introductory sculpture and bounded reading measure, smaller introduction/headings, exact legal wording and legacy URLs. No identity conflict was silently rewritten.

## Shared brand experience

One deferred renderer implementation uses typed profiles: continuous document journey on Home; depth/pitch on About; selection yaw on Services; suspended contact pose; low-tier demand-only legal pose. The original symbol geometry and champagne material are unchanged. Ambient float and studio lights stop together with the session preference; pointer and scroll remain separate. WebKit's stationary synthetic pointer events after scrolling are ignored so scroll does not rewrite intentional pointer input.

A shared context lease releases the previous scene before creating another. Context release is idempotent, including delayed renderer cleanup; route tests inspect the previous actual context after navigation. Secondary canvases use their actual reserved frame, with no inherited homepage overscan. Secondary SVG fallback receives no hero-only scroll translation. Legal uses DPR 1 and low geometry, settles without ambient frames, and retains the shared deferred graphics download when enhancement is allowed.

Essential content, original SVG fallback and native navigation remain available without graphics or JavaScript. Reduced motion/save-data/low capacity avoid graphics. No new dependencies, brand assets, fonts, licensing assumptions or CSP exceptions.

## Header, footer and return

Header contains official identity, global navigation and mobile controls. Persistent-motion preference moved into a small footer disclosure; it is hidden when JavaScript is unavailable and disabled when reduced motion applies. The repeated footer identity/return strip is removed. All verified footer navigation, contact details, legal URLs, copyright and secure VelonWeb credit remain.

The named Arabic floating return has a 44px target, meaningful-scroll threshold adjusted for short documents, and an inset focus ring visible on light/dark surfaces. Cached reading/action rectangles suppress it where it would cover content. Measurements happen on layout changes; ordinary scroll does not read layout for this control. Native fragment navigation and reduced-motion behavior are retained.

## Inspection and corrections

Read [the visual defect register](PHASE_07D_VISUAL_REGISTER.md) for before/after evidence and section findings. Browser screenshots were opened, defects identified, code corrected, and affected evidence regenerated. Tests and screenshots do not constitute owner design approval.

Actual review caught detached plus signs; statistic baseline/label misalignment and mobile spacing; header distraction; repeated footer identity; process numeral wrapping and contrast; repeated page openings; an inherited hero-only measurement; service detail/label overlap; mobile detail interruption; small Services labels; arrow/text obstruction and short-page invisibility; About sculpture/values collision; and repeated context-loss warnings. A separate final export pass reopened normal viewport images, including footer, legal reading, service selection, fallback, menu and short-height states. This caught static SVG overflow into the mobile hero caption: explicit logical dimensions now bound the mark to its reserved slot, with a new no-JavaScript regression at four widths.

## Validation and measurement

Strict checks pass: TypeScript, ESLint, formatting, 36 unit/component tests and brand/font hashes; production build succeeds. The final full production run passed 296 of 297 checks in Chromium, Firefox and WebKit. The remaining menu assertion sampled transient entrance geometry and, on native focus/scroll anchoring, a 20px document scroll. Actual screenshots and repeated measurements showed clear reading content. The opening-state test now explicitly resets to document top after fonts load and compares both settled edges in one layout snapshot; **15 repeated checks pass (five per engine)**. The new static SVG reservation regression also passes all three engines at four widths. No product menu behavior or accessibility assertion was removed. Six development checks pass; dependency audit reports zero vulnerabilities. Nine widths were inspected on all six pages; dense homepage containment covers 382 scroll positions with zero drawing-region/text intersections. No collision result substitutes for visual judgment.

Actual native 200%/400% zoom on all six routes yields 640/320 CSS-pixel viewports from a 1280px client window, with no horizontal overflow. Statistics have digit/suffix rectangle regressions in all three engines. Fallback and selected exported images were reopened separately.

**Graphics cost:** each secondary route now loads the shared deferred graphics chunk when enhancement is permitted: 209,286 gzip-equivalent bytes (~204.4 KiB), versus zero in 07C. Initial JS is 145,813 bytes Home / 145,049 each secondary. Fonts remain 95,544 decoded bytes. These are gzip equivalents over actual decoded local production response bodies, not field wire transfer. Final measured CSS is 17,730 bytes Home / 15,224 each secondary. Raw per-route response costs are in `artifacts/phase07d/pages-performance.json` and the offline package.

| Route    | Initial JS gzip equivalent | Deferred graphics | CSS gzip equivalent |
| -------- | -------------------------: | ----------------: | ------------------: |
| Home     |                  145,813 B |         209,286 B |            17,730 B |
| About    |                  145,049 B |         209,286 B |            15,224 B |
| Services |                  145,049 B |         209,286 B |            15,224 B |
| Contact  |                  145,049 B |         209,286 B |            15,224 B |
| Terms    |                  145,049 B |         209,286 B |            15,224 B |
| Privacy  |                  145,049 B |         209,286 B |            15,224 B |

Separate unthrottled installed Chrome 159 profiles report **ANGLE Metal / Apple M1**, requested DPR 2 desktop and 3 mobile, with adaptive caps 1.5/1.15 (legal 1). Across 1,200ms windows, active nonlegal scenes render 28 desktop / 21–22 mobile frames, with 25.48–58.47ms sampled main-thread task duration. Legal settles at zero frames and 12.83–13.54ms tasks. Every immediate pause sample records zero added frames. Verified fully-outside samples also record zero; desktop Home/Contact remain partly visible at the footer and are not claimed as offscreen samples. Main-thread task duration is not GPU time. Driver differences prevent timing comparisons with 07C's SwiftShader results. Raw route profiles preserve initialization long tasks and buffer sizes. Native browser zoom uses an isolated temporary Chromium profile and the documented [tabs.setZoom/getZoom API](https://developer.chrome.com/docs/extensions/reference/api/tabs#method-setZoom), with viewport emulation disabled; no user browser profile or installation is changed. It verifies actual 200%/400% browser zoom, rather than substituting CSS zoom. Numeric regression measures individual digit/suffix rectangles, direction, containment and label-edge alignment.

## Limits and retained gates

Only the owner can approve the visual direction. Local headless rendering and automated accessibility checks do not establish physical-device FPS, battery/thermal behavior, field Core Web Vitals, Lighthouse performance or full WCAG conformance. VoiceOver/NVDA and representative physical phones are not claimed as tested. Long verified biographies/legal copy remains complete rather than shortened for appearance.

Shamel web rights, final translations, approved photography, content/figure confirmation, source identity/contact inconsistencies, full legacy media migration and production readiness retain their existing gates. English drafts remain protected and unpublished; indexing is disabled. No push, deployment, WordPress, DNS or production change. Stop for explicit visual approval before Phase 08.

## Local history and evidence

All original 38 commits are preserved. The initial implementation increment is `ad2e602` (`feat(ui): redesign Arabic compositions and route sculpture profiles`). The corrective increment is `ccf9d4f` (`fix(ui): correct reading flow, static fallback and sculpture containment`). The evidence/documentation increment preserves that history. Final commit IDs are available in local Git history; total 41 commits after handoff. The package curates 53 final viewport images, 22 baseline comparisons, two exploration images and two native zoom images, plus five walkthroughs. Curated archive: `artifacts/phase07d/pionexs-phase07d-visual-review.zip`; offline entry: `artifacts/phase07d/review/index.html`. The package contains original viewport PNGs, before/after comparisons, five browser walkthroughs, native zoom/fallback/focus evidence, this report, the defect register, raw measurement JSON and SHA-256 file hashes. Working/failed renders, redundant matrix images, private reference captures and original restricted assets are excluded.
