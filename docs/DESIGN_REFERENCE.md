# Creative reference and homepage direction

Status: observed reference; proposed original direction awaiting approval. Inspected 11 December 2026. Source: https://grlicalaw.com/.

## Inspection and evidence

Actual headless Chrome at 1440 × 1000 and 390 × 844; initial/loaded screenshots, pointer movement, wheel scrolling, desktop section-link activation and mobile burger activation. Loaded captures were obtained after a 30-second allowance, not just HTML extraction. Section navigation reached practice (scrollY 1100), vision (4625), testimonials (5925), values (7225), team (8167) and contact (11173); these are inspection measurements, not design specifications.

Screenshots are outside Git in temporary discovery storage: `ref-loaded.png`, `ref-pointer.png`, `ref-section-{practice,vision,slider,values,team,contact}.png`, `ref-mobile-loaded.png`, `ref-mobile-menu.png`, `ref-mobile-real-scroll.png`. Initial seven-second captures still displayed a black loader; they must not be mistaken for the final design. Screenshots and reference assets must never be committed.

## Visual observations

- A persistent logo occupies the upper left. The desktop header is sparse, with section links in a separate left rail and a lower-left contact control; it is not a conventional multi-page top menu.
- Hero takes approximately a viewport. A large two-line white headline occupies the central-left region; a monumental justice figure extends beyond the right and lower edges. Narrow supporting credentials and an outlined CTA balance the sculpture.
- The rail has compact labels, subdued dots and a larger colored active dot/bolder label. It stays visually anchored while the content advances.
- Black/dark blue surfaces, saturated green/purple reflections, and white text define the dark scenes. A white vision section changes both text contrast and the sculpture's apparent material to pastel pearlescence.
- Broad vertical gaps, staggered text columns and oversized faint numbering create rhythm. Practice entries sit at different heights, rather than within identical cards. Large headings and short measure body copy preserve hierarchy.
- Team portraits appear in outlined circular treatments with tinted backgrounds and staggered positions. The image treatment is specific to that firm's content, not a requirement to import into Pionexs.
- Computed font loading reports TTCommons 700, Manrope 400/700 and Albula 400, plus swiper-icons. These are observations, not licensed recommendations for this project.
- Visually inferred grid: about 240–300px reserved at left for navigation and breathing room; content starts near x=324, with staggered columns extending toward the right. This is an approximation from the 1440px captures, not a recovered proprietary grid.

## Motion and 3D observations

The first state is a black screen with a fine circular loader. After load the composition resolves to headline, CTA, credentials and sculpture. Exact entrance order/durations were not captured frame by frame. Section-link activation produces a smooth journey, changes the active rail entry and reframes the figure. Early short wheel waits showed incomplete movement; settled anchor captures establish the destination states more reliably.

A viewport-sized canvas was measured at 1440 × 1000. The figure remains a spatial presence across sections: hero cropped at right, practice closer and more central, vision more fully visible and light, team a large edge crop. Glossy contours carry strong green/purple highlights; dark recesses give depth. There is no clearly isolated floor/contact-shadow plane in inspected scenes. Apparent perspective is cinematic and slightly oblique; exact FOV, geometry scale, light rig, material values and reflection source are unknown. Highlight/object changes followed pointer movement, but pointer influence cannot be separated conclusively from continuous animation and scroll state. Do not claim recovered rotation angles or camera settings.

Mobile replaces the desktop rail with a circular burger. Opening it reveals a vertical section menu over a dark blurred scene and a close icon. Hero type, credentials and CTA stack over a much tighter crop of the sculpture. Mobile scrolling was executed; exact touch gesture behavior and physical device performance were not measured. Testimonials and contact states were captured, but carousel advancement, form submission and every hover state were not exhaustively tested. Exact easing curves and transition timing remain unverified; no reference code was copied.

## Principles to adapt

Use one coherent spatial subject, a stable navigation anchor, decisive scale contrast, generous negative space, varied editorial sections and continuous restrained transitions. The sculpture and typography should feel composed together. Preserve the clarity of company information through every state. Translate those principles into the supplied green/sand identity; do not copy the justice statue, neon palette, typefaces, credential badges, photographs or proprietary code.

## Proposed Pionexs composition

```text
┌───────────────────────────────────────────────────────────────┐
│ Official lockup | verified global pages | locale (when ready) │
├──────────────┬──────────────────────────┬──────────────────────┤
│ Section rail │ Editorial Arabic hero   │ Original symbol      │
│ Hero         │ right-aligned within    │ extruded in 3D,      │
│ About        │ its own text column     │ physical sand/brass  │
│ Why us       │ verified introduction   │ appearance with      │
│ Practice     │ and contact CTA         │ green studio setting │
│ Process      │                          │                      │
│ Contact      │                          │                      │
└──────────────┴──────────────────────────┴──────────────────────┘
  About → rationale/statistics → six practice areas → process →
  company/contact feature → full footer and legal navigation
```

Global header links: الرئيسية، نبذة عنا، خدماتنا، تواصل معنا. Header and rail have different accessible labels and responsibilities. The rail represents the current page only; typed page section definitions allow future pages to replace the list. Use IntersectionObserver, `aria-current="location"`, real hash anchors, header-aware offsets and visible focus; reduced motion jumps without animated travel. On mobile offer a compact section disclosure separate from the global menu, without covering content.

Desktop artistic placement is physically left rail and right sculpture in both locales; Arabic text keeps correct RTL reading. Use logical spacing within text/components, explicit grid areas for artistic placement. At narrow widths place a complete readable title and CTA first, with a smaller sculpture below or beside the lower text where space permits. Do not crop the symbol until its meaning is lost. Design short landscape layouts independently.

Proposed digital palette roles: official green background, warm white text, sand sculpture/rules. Alternate warm-white editorial sections and green spatial passages. Material response and accessible focus treatments are digital adaptations, not new official palette values. Prefer a textual practice index and asymmetric editorial rows over repeated rounded cards. Retain original meaning; any copy shortening, new section names or statistics placement needs review.

## Proposed motion language

Keep content present on the server. Stage only opacity/translation and sculpture depth; never wait for 3D to reveal essential text. Initial targets for prototyping: 400–800ms entrance, 120–200ms hover, mild pointer tilt capped around 3–5 degrees, one restrained scroll pose progression. These are proposals, not observed reference timings. No perpetual spinning, forced scroll hijacking, cursor replacement or long mandatory loader. Reduced motion uses a static composition. Reserve enough space for a static fallback before any canvas mounts.

## Phase 03 rendered adaptation

Reinspected the loaded reference in actual Chromium at desktop/mobile sizes, including scrolling, pointer movement and menu. Implemented original code with the physical left rail, off-center Arabic editorial column and monumental right official symbol. The four-link global header is required for the verified multi-page Pioneers site. Mobile uses a native in-flow global disclosure and separate compact page index rather than a title-covering overlay. The solid forest plane, sand symbol and original artwork replace reference-specific materials/branding. The interim symbol is static, not completed 3D. Five actual review stages and their screenshot findings are recorded in [PHASE_03_REVIEW.md](PHASE_03_REVIEW.md).

## Phase 06 implemented evidence — 11 December 2026

Owner accepted Phase 05 and authorized cinematic motion. Revisited loaded desktop/mobile reference in installed Chrome: early scroll/pointer, desktop practice/vision/values/team/contact anchors, mobile menu and mobile contact anchor. Wheel-only samples remained early; section-link destinations reliably exposed later compositions. Observed stable navigation, changing sculpture framing/material contrast and compact mobile menu; exact timing/camera/easing remains unverified. Adapted principles through two original-symbol choreography concepts, selected threshold, varied whole-phrase/row accents, sand service sweep, progressive process and compact mobile footer. No reference code/artwork copied. Five actual local review passes, slow recordings and scope/limits: [PHASE_06_REVIEW.md](PHASE_06_REVIEW.md).

## Phase 07 realized secondary compositions

Preserve the accepted homepage sculpture/threshold and physical-left desktop rail. About uses offset paper narrative, forest numbered biographies and sand team content; services uses six large anchored chapters/open numbered lists rather than cards; contact uses a direct typographic directory and separate office section; legal pages use restrained paper reading columns. Native mobile section indices adapt to each page. Branded 404 intentionally omits the rail. No reference code/art, invented profiles or unconfirmed photography was introduced. Five actual rendered review passes and the final 89-image/two-tour gallery are documented in [Phase 07 review](PHASE_07_REVIEW.md).

## Phase 07B owner supersession and selected direction

The owner's complete browser review explicitly withdraws the prior rail/hero-only visual approval. Persistent desktop section rails, their reserved width and mobile indices are removed on every page. Global navigation and semantic fragment destinations remain. Phase 08 is still gated.

Two complete homepage directions were rendered at 1440×1000 and 390×844, including every chapter: **A, warm editorial gallery**, used pale panels, cascading value typography, an open service ledger and a compact numbered pathway; **B, Forest atelier**, uses continuous forest space, monumental stacked values before the verified introduction, a dark rationale chamber with asymmetric numbers, native exclusive service disclosures and four large process chambers on sand. B was selected from actual browser captures for stronger continuity and clearer service exploration. No font substitution was needed: the existing licensed Tajawal and Manrope remain unchanged.

Five subsequent rendered refinements are recorded under `artifacts/phase07b/pass-1` through `pass-5`: optical type/geometry; responsive crossing scale and distinct sculpture poses; process emphasis/index contrast; compact mobile framing; final contact hierarchy, legal-page restraint and enlarged-text reflow. Alternative sources/captures are ignored local review evidence, not public routes. These are genuine iterative layouts; automated checks do not establish creative approval.

The reference was revisited in ordinary Chrome and through its public text at https://grlicalaw.com/. Its spatial typography, persistent sculpture and service progression informed ambition, not implementation. Reference captures stay excluded in `.discovery/phase07b`, outside the distributable evidence and Git. No reference code, figure, textures, copy or styling was copied. PIONEXS uses its own SVG geometry, champagne material and verified Arabic content. The forest/sand/paper palette and brand asset hashes are preserved.

## Phase 07C owner-authorized refinement

The continuous journey direction is owner-approved, while Phase 07B visual execution is superseded by a request for comfortable hierarchy, balanced light/dark surfaces, invisible sculpture reservations, compact content-driven heights and subtle autonomous studio motion. Two complete desktop/mobile palette concepts and three real process compositions were rendered. Selected: warm-white About, limestone Services, deep-forest rationale/contact, sand process; a complete four-stage editorial overview; Studio lighting and slower Suspended float. Comparisons and later identity/service refinements are in `artifacts/phase07c`. All original content/geometry/fonts remain. A visible header pause control is mandatory for this persistent decorative motion. This is an implemented selection awaiting owner visual approval, not permission for Phase 08.

## Phase 07D supersession — 12 December 2026

Owner rejected 07C visual quality. The current proposal keeps the accepted original continuous sculpture geometry/material and light/dark balance while replacing the four-block process with a connected compact progression, accordion practices with a native selectable index/detail field, and ordinary values with a typographic focal point. Header pause and repeated pre-footer identity are removed; footer preferences and a guarded floating return replace them. Secondary pages have distinct profile/founder, service atlas, contact-channel and legal-reading compositions. Actual before/after findings: [visual register](PHASE_07D_VISUAL_REGISTER.md). This implementation is awaiting owner approval and does not establish a new accepted design.
