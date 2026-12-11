# Bundled font permissions and provenance

Both selected families are SIL Open Font License 1.1, permitting self-hosting and format conversion under their accompanying terms. Keep the complete copyright/licence notices distributed with the fonts. Shamel has not been licensed or extracted.

| Family | Copyright/source | Selected derivative |
| --- | --- | --- |
| Tajawal | 2018 Boutros International; [Google Fonts source](https://github.com/google/fonts/tree/main/ofl/tajawal) | Regular 400 and Bold 700, full glyph coverage, WOFF2 |
| Manrope | 2018 The Manrope Project Authors; [Google Fonts source](https://github.com/google/fonts/tree/main/ofl/manrope) | Variable 200–800, full glyph coverage, WOFF2 |

Downloaded the original TTF and licence from the Google Fonts repository on 11 December 2026, then converted losslessly to WOFF2 using FontTools 4.51.0 with Brotli. No outlines, names, glyph coverage or licence text were altered. No subsetting was performed. Font files are in `src/styles/fonts`; source originals remain outside Git. `provenance.json` records exact input/output SHA-256 values and bytes. These are intentional licensed exceptions to the restricted-font ignore rules.

Tajawal is an interim digital adaptation selected by rendered comparison, not the official Shamel font or an assertion that the two are identical. See `docs/TYPOGRAPHY.md` for visual rationale and review status.
