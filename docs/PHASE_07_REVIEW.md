# Phase 07 — Complete website review

11 December 2026, Asia/Riyadh. **Expanded Phase 07 is complete locally and awaits owner visual approval. Stop before Phase 08.** Phase 06 threshold choreography is retained. No push, deployment, indexing, English publication, WordPress or DNS change occurred.

## Preview and implemented inventory

Production-mode local preview: <http://127.0.0.1:3100/>. Development: <http://127.0.0.1:3000/>. All six source pages now have actual local routes; refresh, direct fragments and internal transitions work. Each Arabic path preserves its existing production path, including the leading `1` on both legal slugs.

| Page            | Existing production path → implemented local path | Composition / section index                                                                                         |
| --------------- | ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| الرئيسية        | `/` → `/`                                         | Approved editorial homepage, six groups, original deferred sculpture and selected threshold motion                  |
| نبذة عنا        | `/about/` → `/about/`                             | Paper introduction/values, forest numbered founder biographies, sand team and paper alliance narrative; four groups |
| خدماتنا         | `/services/` → `/services/`                       | Six large numbered practice chapters, alternating paper/sand, all 30 sourced subservices; six stable fragments      |
| تواصل معنا      | `/contact/` → `/contact/`                         | Large direct contact directory and separate office/map section; two groups, no form/embed                           |
| الشروط والأحكام | `/1الشروط-والأحكام/` → same                       | Restrained paper reading column, all eight source chapters, exact normalized legal copy                             |
| سياسة الخصوصية  | `/1سياسة-الخصوصية/` → same                        | Matching legal typography and eight actual source chapters, unchanged wording                                       |

Branded 404 uses shared identity and recovery links without an empty section rail. Unknown URLs and English paths return actual 404 responses. Unicode legal parameters are decoded once and NFC-normalized; decoded/encoded and canonically equivalent requests are tested. Old sitemap aliases `/page-sitemap.xml`, `/sitemap_index.xml`, `/wp-sitemap.xml` redirect locally in one 308 hop to `/sitemap.xml`.

Fresh installed-Chrome observation reconfirmed the public six-page sitemap and about/services/contact/legal text on 11 December. No additional pages were found in those links. An empty public site-search result does not prove no historical indexed URLs. Search Console/backlinks, all legacy media and a complete migration/export reconciliation remain production requirements. See [URL migration](URL_MIGRATION.md) and [content inventory](CONTENT_INVENTORY.md). Published biographies, statistics and policy statements are observations, not independently substantiated claims or legal approval. Exact source legal blocks have whitespace-only normalization and checked SHA-256 provenance in `src/content/ar/legal-provenance.json`.

## Navigation and architecture

Typed route/locale contracts and page-section definitions drive actual global links, active-page state, each physical-left desktop rail and native mobile section disclosure. Homepage remains six groups; unrelated pages never reuse its labels. Services preserve the source services-page order (commercial, civil, criminal, administrative, medical, personal); homepage order remains unchanged. Footer/home practice links target actual service fragments. Header, all content, legal paragraphs and footer are server-rendered. Route-keyed section/motion lifecycles reset on transitions; a small route-focus component focuses main after a changed non-fragment route without forcing scroll. Existing fragment focus/history and native menu behavior remain. No blocking transition overlay, extra canvas, API endpoint or dependency was introduced.

The approved palette, licensed Tajawal/Manrope derivatives, original symbol/lockup and physical-left rail/right homepage sculpture composition remain. Secondary pages use source-led typography and rules rather than repeated image cards. No portraits, external stock, unconfirmed media, inferred mission/vision or newly generated company claims were added. Phone/email, address text, map and social destinations remain source-backed. `inf@pionexs.com` is preserved with a correct `mailto:` link; its unresolved discrepancy is not silently “corrected.” Shared footer retains **تصميم وتطوير VelonWeb**, linked to <https://velonweb.com/> with `target="_blank"` and `rel="noopener noreferrer"`.

## Localization and approval safeguards

[Complete bilingual review](BILINGUAL_REVIEW.md): **151 paired rows in seven groups**, covering all six pages, biographies, all 30 subservices, full legal prose, shared UI/footer and proposed metadata. The full readable HTML version is `artifacts/phase07/drafts/index.html`, also included in the gallery/ZIP as `bilingual-review.html`. Arabic cells have RTL/lang=ar and English cells LTR/lang=en; long URLs reflow at 390px with no horizontal overflow. Existing approved English display name **PIONEERS law & healthcare** and credit **Designed & Developed by VelonWeb** retain their wording approval; this is not verification of a registered company name or approval to publish the English locale.

English company/legal translations remain owner drafts, with specialist review required for legal/medical terminology and legal effect. Source identities are preserved, including the source's differing Latin names. Founder Arabic names are retained pending approved transliteration. Review notes flag terminology such as legal accounting. No public language switch, English application renderer or English preview route was added: review is an offline Markdown/local-file HTML document outside public assets. Locale-aware route, document-attribute, font, metadata and alternate helpers are prepared. Every route explicitly lists implemented locales; changing an approval flag alone cannot publish unimplemented English templates. Completing an approved English application and reviewing its actual full-page LTR rendering remains a future authorized step. Automated tests enforce English/draft 404s and exclusion from sitemap/hreflang.

## Five actual rendered review passes

1. **Secondary art direction:** desktop about/contact/services/legal renders. First legal-page review exposed a real Unicode route 404; the ASCII dynamic handler and normalized decoder resolve it.
2. **Cross-page consistency:** page openings, legal hierarchy/44rem reading width, shared footer, current-page index, intentional 404 spacing. Duplicate client keys were corrected.
3. **Desktop/mobile navigation:** actual current service section, native mobile index, menu, keyboard focus and route transitions. Rendered section states were inspected.
4. **Responsive/bilingual:** every page's 320/390/768 opening and body, long biographies/privacy paragraphs, 200% text and legal translation review. Phone wrapping/intrinsic grid sizing and offline source-URL wrapping were refined without truncation.
5. **Final polish/accessibility:** final production gallery, all nine widths across six pages, focus/reduced-motion/enlarged-text/404 states and actual cross-page videos. Desktop services, mobile about, paired legal draft and sampled desktop/mobile video frames were visually inspected; final archive validation verifies all listed media and complete overlapping scroll coverage to every footer.

Working review images remain under ignored `artifacts/phase07/pass01` through `pass04`; final evidence is separate. Capture navigation initially raced a cross-page mobile transition; the evidence helper now waits for the target URL and exact heading before sampling. Both final tours were re-recorded successfully with empty runtime-error lists.

## Responsive and accessibility findings

All six pages were tested at **320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px**, with normal and 200% root text. Additional every-page orientation/height checks cover 1280×720, 844×390, 1024×768 and 768×1024, including the final section link by keyboard and Escape. Mobile navigation uses real touchscreen contexts/taps; safe-area CSS remains. Zoom-equivalent 640 CSS px / DPR 2 tests reflow; this is not a native browser-UI zoom measurement. Gallery includes that distinction.

Automated coverage includes landmarks/headings, names, skip/focus/fragment navigation, route focus, active states, history, native disclosures, reduced motion, no-JavaScript content and WebGL fallback. Axe desktop/mobile states report no violations in the tested three engines. Rendered keyboard/focus and touch geometry checks pass. Embedded Latin identifiers are directionally isolated without rewriting source copy. All essential content remains readable without animation/JavaScript/WebGL.

Manual VoiceOver speech was **not** exercised: VoiceOver was installed but inactive, and global system settings were not changed. No NVDA speech, physical iOS/Android/browser chrome, hardware safe-area, native browser zoom, forced-colors or native-Arabic specialist audit is claimed. Language attributes/focus destinations are tested, but actual screen-reader announcements remain unverified. These limits prevent a full WCAG conformance claim; see [accessibility](ACCESSIBILITY.md) and [production register](PRODUCTION_APPROVAL_REGISTER.md).

## Route-specific SEO and security

All six Arabic pages have unique verified titles/descriptions and Open Graph metadata, correct Arabic RTL document identity, semantic headings and actual internal links. Secondary pages emit only minimal nonce-authorized WebPage JSON-LD; no invented business entity, ratings, credentials or company schema. Homepage's prior schema policy remains. Canonical/alternate helpers are approval/publication-aware: unpublished preview intentionally emits no canonical or hreflang. Sitemap eligibility requires implemented, published, indexable, approved content and an explicit indexing authorization; the current sitemap is empty and robots deny all. HTTP/meta noindex remains enforced even with production environment settings. Future English alternates remain gated.

Production route regressions cover CSP/request nonces, no inline-style weakening, enforced security headers, safe external links, uncached preview responses and localization/publication boundaries. Existing parser-injection/security/fallback checks remain in the suite. No tracking/embed/form/backend/new dependency was added. Exact dependency lock and original brand/font hashes remain unchanged. Dependency audit reports **zero vulnerabilities**. This is evidence for tested controls, not a penetration-test claim.

## Actual per-page payload measurements

Fresh isolated bundled Chromium **160.0.8195.19**, 1440×1000, loopback production build; `scripts/measure-pages.mjs` captures actual response bodies after fonts and homepage graphics settle. Script/CSS values below are **gzip-equivalent bytes computed over decoded bodies**, not claimed real wire-transfer sizes. Font/image columns are decoded response-body observations (including observed cache uses), not compressed transfer/unique-file budgets. Raw details: `artifacts/phase07/pages-performance.json`.

| Page     | Initial JS gzip | Deferred JS gzip | CSS gzip | Fonts decoded | Images decoded | Canvases |
| -------- | --------------: | ---------------: | -------: | ------------: | -------------: | -------: |
| home     |         144,776 |          208,171 |   11,742 |        95,544 |         86,748 |        1 |
| about    |         143,770 |                0 |   11,742 |        95,544 |         78,108 |        0 |
| services |         143,770 |                0 |   11,742 |        95,544 |         78,108 |        0 |
| contact  |         143,770 |                0 |   11,742 |        95,544 |         78,108 |        0 |
| terms    |         143,770 |                0 |   11,742 |        95,544 |         78,108 |        0 |
| privacy  |         143,770 |                0 |   11,742 |        95,544 |         78,108 |        0 |

Against Phase 06: homepage initial JS **144,823 → 144,776 bytes (−47)**; deferred graphics **208,171 → 208,171 (unchanged)**; CSS **10,194 → 11,742 (+1,548)**; fonts **95,544 unchanged**; images **86,748 unchanged**. Additional responsive secondary CSS is currently shared in the generated stylesheet; no false claim of zero homepage CSS cost. Secondary initial JS is **1,006 bytes below** this phase's homepage initial JS and avoids the entire **208,171-byte** deferred graphics payload. Each secondary page has zero canvases/no scene-import marker. No new font/image file was added.

Original scene geometry/material/camera/threshold implementation is unchanged. Phase 06 software-renderer triangle/demand-frame evidence remains historical; no new physical-GPU timing is inferred from byte measurements. Lighthouse, field Core Web Vitals, physical-device battery/thermal/GPU and network-conditioned loading remain unmeasured. This phase does not claim 60fps or a Lighthouse score.

## Executed validation

- `./scripts/npm.sh run check`: strict TypeScript, ESLint, formatting, **34 unit/component tests in nine files**, asset/font/SVG integrity pass.
- `./scripts/npm.sh run build`: production build passes, including dynamic legal routing and metadata.
- `./scripts/npm.sh run test:e2e`: **216 production browser checks**, **72 each Chromium/Firefox/WebKit**, final run with no retries/skips.
- `./scripts/npm.sh run test:e2e:dev`: **six development checks** pass.
- `./scripts/npm.sh run audit:dependencies`: **zero vulnerabilities**.
- Gallery/manifest/ZIP checks: all references exist, no runtime errors in final tours, each tour covers all six pages continuously through the footer; CRC and every archived source byte match.

Earlier full run: 213/213 before adding three orientation checks. The next 216-check run exposed one WebKit hover assertion with a 1px viewport-scroll difference while row dimensions remained stable. The assertion now compares document coordinates (rect + scroll offset), retaining meaningful no-reflow coverage; focused three-engine rerun passes. Final full result above supersedes the diagnostic run. Logs: `artifacts/phase07/check.txt`, `build.txt`, `production-tests.txt`, `development-tests.txt`, `audit.txt`, `archive.json`. No new dependency or lockfile change.

## Visual evidence and local history

- Gallery: `artifacts/phase07/final/index.html` — **89 actual browser screenshots**, full offline bilingual review and two real site tours.
- Desktop: `artifacts/phase07/final/walkthrough-desktop.webm` — **56.60s**.
- Mobile: `artifacts/phase07/final/walkthrough-mobile.webm` — **84.88s**.
- ZIP: `artifacts/phase07/pionexs-phase07-visual-review.zip` — **95 files, 41,116,802 bytes / 39.21 MiB**.
- SHA-256: `cf7b11411d7af339280ac4ba309be462db5b072d55e542777ff6ba9e73d8b4ee`.

Generated evidence remains ignored, with no restricted originals, reference art, unlicensed fonts or source files packaged. Reproduction commands are in README. Preserve the original **27** commits through `88ecc91`. New genuine increments: `9636417` (`feat: complete verified Arabic website and guarded bilingual drafts`); `18f0d69` (`test: verify complete website and package bilingual review evidence`); this final review/documentation increment. Final total **30 commits**; exact final hashes are in `git log` and the owner handoff. No fabricated/empty history or remote write.

## Production register and Phase 08 readiness

[Production approval register](PRODUCTION_APPROVAL_REGISTER.md) separates implemented work from observed publication, translation approval, claims/biographies, email/location confirmation, photography rights, licensed OFL substitutes versus pending Shamel web rights, registered entity naming, source legal inconsistencies and complete legacy/media migration. No outstanding item was silently approved. Legal source policies referring to processing that this preview does not implement need owner/legal reconciliation before release; they were preserved rather than rewritten.

**Ready for Phase 07 visual review. Phase 08 is not started or authorized.** After explicit owner visual approval, subsequent authorized QA can address manual assistive technology, physical devices/native zoom, performance audits and production-register actions. No release, public English/indexing or migration write is implied by local completion.
