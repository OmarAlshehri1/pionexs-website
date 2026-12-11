# Original asset inventory

Read-only recursive inspection on 11 December 2026 found 19 filesystem entries: 18 substantive files and `.DS_Store`. Dimensions below come from file metadata; previews were visually reviewed in local contact sheets. No originals copied into Git. Source folder is owner-provided and intentionally not recorded as a machine-specific absolute path.

| Asset | Format / size or resolution | Purpose, quality and recommended use | Optimization / rights / 3D |
| --- | --- | --- | --- |
| `pioneers identity  (2).ai` | PDF-compatible AI, 13 pages, 1080pt square, 219,439,210 bytes | Primary identity book; text, palette, lockups, clear space, pattern and applications inspectable | Original excluded. Clean approved symbol/lockup SVG export needed before website use; vector concept conversion succeeded; best 3D source |
| `pioneers identity  (1).ai` | Same size and SHA-256 as (2) | Exact duplicate, no second revision | Exclude; no duplicate processing or distribution |
| `newlogo.png` | RGBA PNG, 845 × 418 | Transparent expanded bilingual horizontal lockup; usable comparison/fallback but relatively limited density | Prefer vector; preserve alpha, remove redundant transparent bounds only on a derivative; contains actual symbol but unsuitable as extrusion source |
| `pioneers logo5 -01 (1).png` | RGBA PNG, 4501 × 4501 | Large vertical رواد / PIONEERS lockup | Derive responsive transparent WebP/PNG only after lockup decision; no tracing if vector exists |
| `8CF3C469-7FBB-4546-9EA4-BEC42DB1B64B-Photoroom.jpg` | JPEG, 2000 × 1333 | Expanded bilingual logo on white | Flattened; not a preferred transparent logo; reference only |
| `pionexs  1-03.png` | RGB PNG, 4501 × 4500 | Symbol concept/identity composition on light field | Reference, not full-image site chrome; vector extraction from AI preferred |
| `pionexs logo 1.png` | RGBA PNG, 4500 × 3000 | Office-wall identity mockup with Pionexs lettering | Brand application evidence; not proof of real office appearance; use only if approved/licensed; no useful 3D topology |
| `IMG_4974.JPG` | JPEG, 4096 × 2304 | Wall/reception identity image | Authenticity/location and rights not verified. Strip EXIF on derivatives, crop and convert AVIF/WebP if approved |
| `IMG_7848.jpg` | JPEG, 768 × 1024 | Office/library scene with branding | Portrait, limited for large screens; provenance/authenticity unverified; no upscale; not 3D source |
| `مكتب رواد القانون والصحة.png` | RGB PNG, 2048 × 512 | Wide office/library branded scene matching live hero subject | Suitable proportion for a photographic alternative only after provenance approval; generate modern responsive derivatives; not evidence of a verified physical interior |
| `post .png` | RGB PNG, 4500 × 4501 | Square social template with green/sand shapes, pattern, contact strip | Reference for applications; outdated contact strip must not become source of truth; embedded photos need rights confirmation |
| `post templete -01.png` | RGB PNG, 4500 × 4500 | Alternate square social template | Same restrictions; do not ship large flattened templates |
| `post templete -02.png` | RGB PNG, 5001 × 2814 | Wide social template | Extract no private contact strip; recreate only approved brand linework as optimized vectors |
| `post templete -05.png` | RGB PNG, 5001 × 2814 | Wide alternate template | Reference only pending provenance; no direct 3D use |
| `screencapture-pionexs-2026-12-11-10_01_13.png` | RGBA PNG, 2560 × 10014 | Owner-supplied full website capture | Useful layout/content corroboration; not a production asset or substitute for live audit; keep outside Git |
| `لوحة pioneers.pdf` | PDF, one page | Signage artwork/application | Read-only sign inspection; obtain approved clean symbol/lockup export rather than distributing print PDF |
| Leading-space `طول لوحة pioneers.pdf` | PDF, one page | Alternate sign dimensions/application | Same treatment; print coordinates not digital logo minimum-size rules |
| One client work-completion PDF | PDF, one page | Potentially private client/operational document; classified by filename/type only | Contents deliberately not extracted, previewed or committed; no website purpose |
| `.DS_Store` | OS metadata | No project value | Ignored |

No supplied GLB, standalone SVG, webfont files, font licence, image releases or explicit stock licences were discovered. Identity mockup/photography provenance must be established before public reuse. The approved symbol can likely be created through code from vector outlines; PNGs are fallback/inspection sources only.

## Proposed derivative workflow

Keep originals immutable outside the repository. Record source hash and owner approval for each derivative. Export symbol-only SVG and full horizontal/vertical lockups with transparent background, stable viewBox, expanded strokes, no embedded raster, no scripts/events/external links and no fonts. Review visually against identity, sanitize, then optimize without changing silhouette. Preserve a restricted source-to-derivative manifest outside public assets if it includes private information.

Production image derivatives need sRGB conversion, EXIF removal, explicit dimensions, mobile crops, quality review and measured AVIF/WebP sizes. Host only reviewed licensed derivatives, with meaningful alt text for content images and empty alt for decoration. Approved webfont exceptions to `.gitignore` must be narrow and supported by a recorded licence. Source AI books, client PDFs and reference screenshots must remain excluded.
