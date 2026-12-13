# Current corporate typography — 12 December 2026

Owner explicitly selects IBM Plex Sans Arabic and IBM Plex Sans for the final bilingual refinement. This supersedes the earlier Tajawal/Manrope visual choice recorded below. Exact official source revision, SHA-256 hashes and full OFL notices are in [font permissions](../licenses/fonts/README.md).

Use 400 body, 500 navigation/actions and 600 headings; no artificial bold or Arabic letter spacing. Body leading is 1.9, responsive headline sizing is recalculated for Plex, prose widths are controlled, and English reading flow is explicit without mirroring the physical right sculpture. Original logo artwork is untouched. The 800+, 200+ and 8+ figures retain indivisible number/suffix layout. Arabic proper names within English biographies retain Arabic shaping while approved transliterations remain pending.

Six unmodified upstream WOFF2 files total 290,588 bytes (previous source set: 95,544). Arabic keeps complete upstream coverage; English uses IBM's own Latin1 files. No local font subsetting or embedded-program extraction. Next local-font uses swap, adjusted Arial fallback, explicit weights, no synthesized styles and no preload of unused language faces. Actual per-route font requests and layout shifts are measured separately; source size is not transfer size or a zero-CLS guarantee.

Review covers all twelve local/staging pages, seven widths, joined Arabic forms, paragraphs, legal documents, navigation, English/Arabic direction and mixed-script names. The current local preview is port 3100; development-only specimens remain absent from production builds. Final owner visual approval and translated legal/business approval are still pending. See [final review](FINAL_BILINGUAL_REVIEW.md) for executed evidence.

---

# Typography system

Historical Phase 02 status: licensed interim implementation for local foundation review; official Shamel web licensing remains a production decision. The owner explicitly authorized a close licensed substitute, so it does not block Phase 02.

## Rendered comparison

Compared Tajawal, Alexandria and IBM Plex Sans Arabic at 1440px desktop and 390px mobile against the supplied Shamel identity specimens. Used the same company-name heading, values, verified hero sentence, body paragraph, Arabic joining/hamza/lam-alif forms and numerals. Original identity pages remained outside Git. Candidate renders were local inspection artifacts, not public routes or downloaded reference artwork.

| Candidate            | Actual visual observations                                                                                                                                                                                 | Decision                                                                                |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Tajawal              | Compact geometric construction, relatively open counters, restrained terminals and balanced 400/700 contrast. The company-name line stays composed on narrow screens; body rhythm remains clear at 17–20px | Strongest interim visual fit to Shamel's geometric sans direction. Selected 400 and 700 |
| Alexandria           | Broad proportions and substantial heading presence; at the same mobile size the company name wraps earlier. More assertive width and heavier apparent paragraph color                                      | Useful display character but less faithful to the compact identity rhythm               |
| IBM Plex Sans Arabic | Clear technical detailing and strong readability; more calligraphic modulation and distinctive terminals/joins than the official geometric specimens                                                       | Credible legal/editorial alternative, but a weaker match for this identity              |

This is visual judgment, not a claim that Tajawal duplicates Shamel. Manrope complements the selected Arabic with clean geometric Latin proportions and clear weight contrast, close to the identity's sans-serif English direction. No additional serif or third-party reference font is introduced.

## Implementation

`src/styles/fonts.ts` uses `next/font/local`: Tajawal Regular 400 (20,860 bytes), Bold 700 (20,940), Manrope variable 200–800 (53,744); total **95,544 bytes** of WOFF2 source. Files retain full glyph coverage, names and licence metadata; lossless format conversion only, no subsetting. Preloaded, self-hosted, `font-display: swap`, adjusted Arial fallback metrics, explicit weights and `font-synthesis: none`. Body/heading/display sizes use `clamp`, Arabic body leading 1.85 and heading leading 1.3; no Arabic letter-spacing. Mixed-direction contact text uses `bdi` in the specimen. Actual line wrapping still needs owner approval for the future homepage.

Both selected families use SIL OFL 1.1. Full notices and input/output hashes are in `licenses/fonts/`; source links are recorded there. Shamel binaries were neither extracted nor bundled. Additional candidate fonts were not added to application delivery.

## Local review

- Foundation preview: `http://127.0.0.1:3000/`.
- Typography specimen: `http://127.0.0.1:3000/dev/typography/` during `next dev` only. It returns 404 in a production build, even when hosted on localhost. It is excluded from sitemap and all foundation output is noindex.
- Generated review screenshots: `artifacts/phase02/foundation-{desktop,mobile}.png` and `typography-{desktop,mobile}.png`. Artifacts are ignored, project-owned output and can be regenerated; no reference screenshots are committed.

Review covers Arabic/English headings, regular/bold samples, paragraphs, numerals, diacritics/joins, email/phone isolation and mobile wrapping. Automated browser tests complement visual inspection; they do not replace native-reader typography review or physical device testing. Headings permit emergency word wrapping for 200% text at 320px rather than allowing long Latin brand words to overflow.

## Phase 03 hero evaluation

Retained Tajawal 400/700 after actual desktop/mobile hero review: regular opening, bold central phrase and sand emphasis, followed by the smaller final line of the same verified source sentence. It remains one semantic H1. No font binaries, weights, licences or loading strategy changed; no unlicensed Shamel. Manrope remains for Latin/numerals. All nine widths also pass 200% root-text reflow; unchanged phone digits use bdi/wbr for safe narrow wrapping. Final rendered evidence is under ignored artifacts/phase03/final; native-reader visual approval remains pending.

## Phase 07C controlled interface scale

Licensed fonts/hashes remain unchanged. `--ui-*` tokens centralize hero (64–96px; mobile 40–64), section (36–60), subheading (24–32), step (20–26), body (16–20), statistic (48–80; mobile 40–64), process number (32–56; mobile 28–40), contact, navigation/action (16–18) and supporting-label roles. These are fluid CSS ranges at normal root size, not forced pixel locks under text enlargement. Process descriptions now outweigh numbering; About values are a compact identity group and figures keep equal labels/alignment. Both palette/process comparisons were reviewed at normal desktop/mobile browsing scale. The full six-route/nine-width 200%-text reflow and axe checks remain acceptance evidence, not a native-Arabic specialist or full accessibility-conformance claim. See [Phase 07C review](PHASE_07C_REVIEW.md).
