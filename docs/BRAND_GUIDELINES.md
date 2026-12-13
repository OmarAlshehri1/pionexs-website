# Brand identity findings

Verified source: owner-supplied `pioneers identity  (2).ai`, 13 PDF-compatible pages. All pages rendered read-only; page numbering below refers to PDF pages. Discovery date: 11 December 2026.

## Official specifications

| Color      | HEX printed on page 5 | RGB conversion of printed HEX | Intended digital starting role (proposal) |
| ---------- | --------------------- | ----------------------------- | ----------------------------------------- |
| Deep green | `#224D3D`             | 34, 77, 61                    | Main surface, text on light               |
| Sand       | `#E3C7A7`             | 227, 199, 167                 | Sculpture, rules and accents              |
| Warm white | `#FFF9F7`             | 255, 249, 247                 | Light surface, text on green              |

The printed HEX values are verified specifications; RGB is their mathematical conversion, not separately printed RGB guidance. Do not sample a rendered CMYK/mockup pixel and override these values. No authoritative Pantone, web contrast exceptions or additional palette specifications were found.

Page 2 explains a combined company building, court column, stethoscope and scale. Geometry consists of a central vertical column, curled capital/arms, unequal medical/scale endpoints, and stacked base lines. Preserve those distinctive differences, voids, stroke widths and relative proportions. Do not replace it with generic scales, a justice statue or an abstract torus.

Page 3 provides vertical and horizontal lockups, sand symbol and green lettering, plus contrasting applications on green, sand and warm white. Identity book lettering reads روّاد / PIONEERS. Later supplied `newlogo.png` expands the lockup to رواد القانون والصحة / PIONEERS law & healthcare. Keep supplied lettering as artwork, not newly typed imitation.

Page 4 shows clear-space construction boxes around both lockups. The image establishes a protected border, but no named numerical unit or minimum digital size is printed. Preserve the illustrated proportions; determine exact scalable clear space from the vector construction before exports. Do not invent an official “1x” rule. Proposed digital minimum size must be tested for legibility and approved.

Page 6 labels Shamel BOLD, MEDIUM and LIGHT with Arabic and Latin specimens. PDF font metadata includes ShamelFamily-SansBold, ShamelFamily-SansMedium, ShamelFamily-SansBook, and HacenSaudiArabia. The LIGHT label versus embedded Book face is a naming discrepancy to resolve with the font supplier; Hacen's presence does not establish an additional official web family.

Page 7 has fine parallel diagonal/curved linework fading into a light field. Use sparingly as a brand-specific supporting detail after vector cleanup and contrast checks; avoid using a flattened social template as a page background. Page 8 moodboard uses columns, architectural stone and scales. Pages 9–13 show stamp, stationery, envelope and business-card applications, reinforcing physical materials, green, sand and restrained linework. Those images are identity references, not licensed web photography by default.

## Typography recommendation and rights

Prefer licensed Shamel for Arabic and test its supplied Latin against English needs. Obtain actual licensed WOFF2 exports, weight mapping, Arabic/Latin coverage and permitted self-hosting/subsetting before adoption. PDF embedding is not proof of web rights; never extract embedded font programs. No font binaries or licence documents were found. If rights cannot be obtained, propose an openly licensed Arabic/Latin alternative with specimen comparison and owner approval; Phase 02 selects Tajawal as a licensed interim substitute, with Manrope for English; see TYPOGRAPHY.md for rendered comparison and licence evidence. The owner accepted proceeding to Phase 03; the rendered hero retains this pairing and awaits Phase 03 visual approval.

Use generous Arabic line height, native joining, readable body weight, intentional line wraps and fluid sizes. Do not apply Latin letter-spacing to Arabic. Use `bdi`/LTR isolation for phones and email. Final line breaking requires Arabic editorial review at each target width. A new Latin display serif is not an official brand font and would require a deliberate approved departure.

## Owner clarification

The owner approved **PIONEERS law & healthcare** as the English display name and confirmed that both Shamel web licensing and approved English translations remain pending. This settles the public display-name choice, not the registered legal entity name. Preserve رواد القانون والصحة in Arabic.

## Conflicts and limits

- Website public name: رواد القانون والصحة, described variably as شركة and مكتب. Registered legal entity form and English registered name are unverified.
- Identity book primary lockup: PIONEERS. Some supplied applications use Pionexs. Domain/project name is not evidence of a legal rebrand.
- Stamp mockup includes an older professional-consultations company description. Treat it as historical identity evidence, not today's verified legal name or registration details.
- Social templates contain older contact strips; these differ from current website email conventions. Do not publish contact details from stationery/templates without confirmation. No private card details reproduced here.
- Both AI files have identical SHA-256 `44957014a3c503170cd1584b4b761175e923e086607a782682740155edcac64a` and are 219,439,210 bytes: duplicates, not two identity revisions.

No written brand-use restrictions or asset licence documents were found. Ownership supplied for project inspection does not grant third-party stock/font rights. Display naming is resolved by owner clarification; confirm legal entity details if needed for legal notices, approve the exact lockup derivative and obtain licensed fonts before claiming full identity readiness.

## 3D feasibility recommendation

Read-only SVG conversion of concept page 2 succeeded with Poppler. It contains vector path content alongside page presentation elements; it is not yet a clean approved symbol export. The actual flat geometry appears suitable for code-based extrusion. In Phase 04, isolate the owner-approved symbol, expand strokes, preserve holes/winding, normalize coordinates, simplify only redundant points, and compare a front orthographic render with the approved 2D symbol. Use Three.js SVGLoader → shapes → ExtrudeGeometry through R3F, bounded bevel smaller than narrow strokes, modest depth and a stable front-biased camera.

A GLB is not presently necessary. Use one only if clean path topology cannot reproduce the curls/terminals or approved sculptural detailing requires custom modelling. Required delivery then: symbol-only model, no wordmark distortion, documented dimensions/axis/origin, clean watertight topology, preserved front silhouette/holes, bevel normals, named material slots, optimized GLB and source ownership confirmation, plus matching static fallback. Validate geometry/triangle/draw-call budgets before acceptance. No model or scene was built during discovery.

## Phase 02 digital implementation

Official colors are unchanged in src/styles/tokens.css. Semantic surfaces/foregrounds use green on warm white (9.17:1), warm white on green (9.17:1), and green on sand (5.91:1). Sand never carries essential text on warm white. The subtle border is a 22% forest/paper mix and hover is an 88% forest/black mix; these are documented digital derivatives, not official new brand colors. Focus uses forest on light and warm white on dark. Fluid type, line lengths, spacing, breakpoints, layers and motion/reduced-motion values are centralized.

Tajawal/Manrope are licensed interim website adaptations, not official identity fonts. Supplied logo lettering remains original artwork; the webfont selection does not retype the logo. Original symbol geometry and expanded logo proportions are retained in prepared derivatives. No photography is shipped.

## Phase 03 identity application

The prepared symbol is unchanged. The supplied expanded lockup is displayed as a warm-white CSS mask preserving its original alpha and proportions, a one-color digital adaptation without retyped lettering. No new asset licence, photo or font was introduced. Tajawal/Manrope remain after rendered hero evaluation. The cast shadow mixes 65% forest with 35% black; inverse hairlines use 18% warm white. These derived presentation values are not new official palette entries. Official sand text on forest retains 5.91:1 contrast; decorative shadow does not carry information.

## Final corporate refinement — current override

Owner explicitly replaces the interim body/display fonts with official IBM Plex Sans Arabic and IBM Plex Sans (400/500/600). Logo typography, proportions, official colors and sculpture source geometry remain unchanged. See [typography](TYPOGRAPHY.md) and [font licence/provenance](../licenses/fonts/README.md). The source hero visual is owner-approved for local design review with responsive WebP crops; it is not verified authentic office photography. Public-use rights remain unresolved. This supersedes historical statements above that no image is delivered or that Tajawal/Manrope are current.
