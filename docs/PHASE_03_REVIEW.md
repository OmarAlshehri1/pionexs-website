# Phase 03 creative implementation and visual review

Date: 11 December 2026, Asia/Riyadh. Scope: header, page-section navigation and homepage opening. This report distinguishes the implemented **static symbol study** from the unimplemented Phase 04 WebGL sculpture.

## Reference and original direction

Revisited https://grlicalaw.com/ in actual Chromium at 1440 × 1000 and 390 × 844, including loaded hero, pointer/wheel movement and mobile menu. Private reference captures remain in temporary storage outside this repository. The first-phase analysis still applies: monumental right-hand subject, anchored left navigation, strong type/object scale contrast and an editorial reading column. No reference code, sculpture, fonts, photos, credentials or neon palette was copied.

The implemented opening uses Pioneers' forest canvas, warm-white Arabic and sand original symbol. A physical left navigation lane, central/right-aligned Arabic column and large right symbol form three independent systems. The source hero sentence is retained word-for-word across four typographic lines; the supporting sentence is an excerpt from the verified introduction, not a new marketing claim. One underlined call link uses the verified telephone. No statistics, badges, service cards, testimonials or invented qualifications are displayed.

The reference has only one-page navigation; this project also requires actual global pages, so the sticky top header contains the four verified labels and an original-lockup monochrome presentation. The shape/alpha of the expanded supplied lockup is preserved through a CSS mask using official warm white, without redrawing lettering. The prominent symbol remains the exact reviewed SVG in sand, with restrained static perspective and a forest-derived cast shadow. There is no card, stock statue, abstract replacement or spinning effect.

## Implemented behavior and boundaries

- Global header: local rebuilt home; unrebuilt about/services/contact/legal links go to their exact verified `https://pionexs.com/.../` destinations in the same tab. No placeholder secondary routes, language switch, locale redirect or production migration. Central `navigationHref` supplies this policy independently of publication/sitemap gates.
- Page navigation: only actual `introduction` and compact `contact` endpoint links are rendered. All six future homepage definitions remain central for Phase 05. No empty anchor targets or dummy content sections exist. IntersectionObserver selects the latest registered content entering the reading area, with resize/hash handling and cleanup. The rail remains physically left in RTL; mobile uses a separate two-link page index.
- Mobile global menu: native details/summary disclosure, so opening/link access works without JS. It stays in document flow rather than obscuring the hero or pretending to be a modal. Small client enhancement adds Escape/focus restoration, outside dismissal, close on link/focus departure, and clean desktop-resize focus recovery. Focus intent is retained across the browser hiding the disclosure before its resize callback, with a targeted unit regression and nine repeated cross-engine checks. Native expanded/collapsed semantics are retained. Chromium's accessibility tree exposes a focusable DisclosureTriangle with the correct name/expanded property; Playwright uses the accessible label rather than assuming its native role maps to button.
- Motion: concurrent 400ms header, 650ms text and 800ms symbol entrances; initial text is already partially visible, not hidden behind a loader. Small underline/arrow/menu transitions use centralized easing/tokens. Reduced motion removes entrance animations and smooth anchor travel. No GSAP, scroll hijacking, new animation dependency, inline style/script exception or ongoing frame loop.
- Compact contact endpoint: verified phone, company name and existing legal links provide a real end target for the opening. It is not the full future homepage/contact form. No remaining practice/process/about sections or secondary pages were built.

## Actual visual review passes

| Pass                                 | Rendered findings                                                                                                                                                                                        | Changes made and reviewed                                                                                                                                                                                                                         |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1: establish composition             | 1440/390/320 screenshots established type/symbol scale; supporting text ended on a different axis; a redundant return control clipped at rail edge; menu covered the title                               | Retained Tajawal's geometric 400/700 hierarchy; aligned support to title/CTA axis; removed redundant rail return/scroll controls; changed menu to native in-flow disclosure                                                                       |
| 2: refine proportional relationships | Revised desktop/mobile renders improved clarity. 768px portrait had too much space above the copy and short laptop needed tighter vertical sizing; added ground rule competed with actual logo base bars | Dedicated tablet height/alignment, shorter-laptop type/scene sizing, tighter headline rhythm and removal of artificial ground line                                                                                                                |
| 3: inspect refined layout            | Viewed revised 1440, 320, tablet and laptop compositions. Original silhouette remained clear at monumental scale, and the mobile object was deliberately placed below readable type                      | Kept the selected font and original assets; verified controlled Arabic wraps, protected copy/scene regions and no normal-width overflow                                                                                                           |
| 4: accessibility/reflow              | Browser checks found insufficient opacity-reduced index-number contrast and large-text CTA/phone overflow; native disclosure role assumption caused test lookup failures                                 | Full-contrast index numerals; bounded call link; soft wrap opportunity in unchanged phone digits; accurate native accessible-label testing. Extended 200% text checks across all nine widths, including the remaining tablet CTA case             |
| 5: final scrolled-state review       | Interaction capture exposed rail labels blending into the forest/paper transition when the whole rail changed tone too early                                                                             | A continuous solid forest left lane extends through the desktop contact area. All rail text stays on a legible forest plane. No blend mode, gradient, opaque card or color exception. Added scrolled-lane geometry/contrast/axe regression checks |

Pass 1–3 captures were actually inspected during implementation; later interaction/accessibility passes address observed issues rather than cosmetic change-count targets. All project-owned captures are ignored under `artifacts/phase03/`; source/reference artwork is not committed.

## Responsive and typography decisions

Tajawal 400/700 remains the licensed interim Arabic family; Manrope remains for numeric/English treatments. No font changed or additional licence/file was introduced. The complete Arabic hero sentence is semantically one H1 despite its display hierarchy. Emergency wrapping permits enlarged text without truncation; phone DOM text and tel destination remain unchanged, with `wbr` only allowing a narrow-screen line break.

Desktop at 1120px and above uses the physical left rail and right symbol. A separate tablet composition removes reserved rail space, reduces unnecessary viewport-height fill and keeps the symbol beside the copy where it fits. Narrow screens place title/call link, full original symbol and supporting copy in a deliberate reading sequence; there is no text-over-object collision. The compact page index is separate from global navigation. Short-height views scroll naturally and do not use a pinned scene or forced viewport crop. Nonessential dark shadow is a documented mix of 65% forest and 35% black, and inverse hairlines use 18% warm white; these are digital adaptations, not additions to the official palette.

## Evidence and reproduction

Use an already-built local server, then:

```sh
./scripts/npm.sh exec -- node scripts/capture-opening.mjs
```

Default capture origin is `http://127.0.0.1:3100`; `CAPTURE_ORIGIN` may select another loopback preview only. The helper uses existing Playwright/FFmpeg support, not a new dependency. Generated final evidence:

- `opening-1920.png`, `opening-1440.png`, `opening-1280.png`, `opening-768.png`, `opening-390.png`, `opening-320.png`.
- `opening-1440-viewport.png`, `mobile-menu-open.png`, `header-hover.png`, `section-contact-active.png`, `reduced-motion.png`.
- `walkthrough.webm`: short actual browser walkthrough of desktop hover, section navigation and mobile disclosure.

All files are under ignored `artifacts/phase03/final/`. Final captures must be regenerated after visual changes. Validation counts and exact latest commit information are recorded in PROGRESS rather than inferred from these screenshots.

## Phase 04 handoff and remaining limits

`src/features/brand-presentation/BrandPresentation.tsx` is a server-rendered, dimensionally stable static boundary. Phase 04 may add a lazy isolated client canvas inside it, while retaining the original SVG fallback and HTML content outside. Preserve the approved front silhouette/voids and desktop right/mobile stage placement. Extrusion/bevel, materials, studio lighting/reflections, bounded pointer/scroll poses, adaptive DPR and context-loss/disposal/offscreen handling remain unimplemented requirements. Revalidate enforced CSP, runtime/geometry budgets, reduced motion, no-WebGL/no-JS behavior and all browser/device layouts after adding WebGL.

No completed 3D experience, final full homepage, manual screen-reader conformance, real-device performance, Lighthouse score or deployment readiness is claimed. Expanded vector lockup delivery, official Shamel rights if adopted, English translation approval, photo rights, content/contact/legal review and retained-page/media migration obligations remain production gates. The next owner decision is visual approval of this opening before Phase 04; no new factual/brand invention is required to continue locally.
