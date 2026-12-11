# Project brief and environment audit

Evidence date: 11 December 2026 (Asia/Riyadh). Phase 01 is accepted by the owner for Phase 02 foundation development. The original audit below is historical; current implementation/validation is in PROGRESS.md.

## Outcome and scope

Rebuild the existing Saudi legal practice's WordPress site into an original premium experience grounded in its identity. The first implementation milestone is the homepage. Deliver outstanding Arabic typography, immersive logo sculpture, restrained cinematic motion, strong security/SEO, responsive behavior, performance, WCAG 2.2 AA and maintainable tested code.

Phase 01 authorizes read-only public and original-asset inspection, planning, documentation and genuine local commits. It excludes framework initialization, dependency installation, components, placeholder pages, scenes, deployments, production/DNS changes, pushing and Phase 02 work. Quality takes precedence over speed.

## Environment: observed

| Item                 | Finding                                                                                                                                                                                  |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Workspace            | Expected newly cloned project directory; initially contained `.git` only                                                                                                                 |
| Git                  | Unborn `main`; no initial commits or changes; upstream `origin/main` reported gone because remote branch has no known commit                                                             |
| Remote               | Fetch/push `https://github.com/OmarAlshehri1/pionexs-website.git`; no remote writes performed                                                                                            |
| Identity             | Existing user name/email configured and usable; personal values intentionally omitted; global settings unchanged                                                                         |
| Runtime              | Node 25.2.1; npm 11.6.2. Node meets Next's numerical minimum but is not the proposed production runtime; use a supported LTS in Phase 02                                                 |
| Browser              | Installed Google Chrome driven headlessly by an existing Playwright installation, read-only, from another local project; no package copied or installed                                  |
| Browser alternatives | Firefox and Safari installed; cached Playwright WebKit present. Their automation compatibility was not executed; no claim of cross-browser coverage                                      |
| Inspection           | Python 3 standard library, `file`, `sips`, Quick Look, Poppler `pdfinfo`, `pdftotext`, `pdffonts`, `pdftoppm`, `pdftocairo`, `pdfimages` available                                       |
| Vector/PDF           | Primary AI is an unencrypted PDF-compatible Illustrator document; all 13 pages rendered, text/font metadata inspected, page 2 converted to SVG outside repository                        |
| Missing/unneeded     | No dedicated browser connector; no Illustrator application found in Applications listing. Python Playwright/Pillow/PyMuPDF not available; working alternatives used without installation |
| Testing              | No project toolchain/manifest exists. No application tests, build, lint, Lighthouse or field CWV measurement performed                                                                   |

## Evidence discipline

The [production website](https://pionexs.com/) and authorized local assets are factual sources. The [reference](https://grlicalaw.com/) informs visual principles only. Metadata and DOM extraction supplement actual desktop/mobile screenshots, scrolling, pointer movement and menu interaction. Public reads only; no form submission, intrusive testing, authentication bypass or access-challenge circumvention.

Temporary screenshots, extracted SVG, JSON evidence and rendered identity pages live in an OS temporary discovery directory outside the repository; they are not permanent deliverables and may expire. No downloaded reference source code or artwork is committed. Owner documents are classified without extracting private client contents. Source filenames are used only where appropriate, with no sensitive absolute paths.

## Known limitations

Some direct HTTP reads returned 403 while ordinary Chrome navigation succeeded; do not infer missing pages from extraction failures. Animation-hidden text differs from `innerText`; inspect original DOM text as well. Reference first view stayed on its loader for more than seven seconds; later loaded captures were inspected. Exact animation curves, source camera/light parameters, field performance and business registration are not established by public inspection.

The owner approved PIONEERS law & healthcare as English display name. Registered entity naming, licensed webfonts, approved English copy, historical brand contact conflicts and current substantiation of published statistics remain review items. Phase 01 must not be labelled complete while essential identity/content questions remain unverified.

## Phase 02 owner authorization

The owner approved local production-foundation work and explicitly deferred unresolved official font/English/photography/contact matters to production gates. Implement licensed substitute typography, precise original-identity derivatives, typed source content and unpublished translation drafts, responsive tokens, security/SEO, tests/CI and a local design-system preview. The Phase 02 authorization excluded final header, rail, homepage hero/sections, 3D, advanced motion, push/deployment/DNS and live-site changes; the subsequent Phase 03 authorization below expands only the opening scope. At the end of Phase 02 the foundation was complete and awaiting Phase 03 approval; that approval was subsequently given as recorded below. Original history remains unchanged.

## Phase 03 authorization and delivery

The owner explicitly accepted Phase 02 and authorized the premium header, section navigation and hero. That authorization supersedes the historical Phase 02 gate above. Implemented locally: original source-backed Arabic opening, physical left desktop rail, monumental right static symbol, native mobile menu and restrained CSS entrances. No final Three.js scene, remaining homepage sections, secondary pages or English release. Phase 03 is ready for visual review; Phase 04 requires explicit approval. See [review](PHASE_03_REVIEW.md) and [progress](PROGRESS.md).

## Phase 06 authorization and delivery

Owner accepted Phase 05 and authorized cinematic homepage motion, two recorded choreography concepts, premium section/navigation interactions, dedicated mobile motion, profiling and a shareable gallery/ZIP. Implemented locally with native effects and a single deferred demand-rendered scene; no new dependency or verified-content change. All 23 preceding commits are preserved. Actual results, five review passes, limits and remaining production gates are in [PHASE_06_REVIEW.md](PHASE_06_REVIEW.md). Stop before Phase 07 for explicit owner visual approval; secondary pages/publication/push/deploy/WordPress/DNS remain outside this phase.

## Phase 07 authorized scope and result

Owner accepted Phase 06 threshold choreography and explicitly expanded Phase 07 to all six source pages, per-page navigation, full protected bilingual drafts and responsive/accessibility/SEO/security/per-page payload review. All six Arabic routes are now implemented locally; 151 paired English draft rows are review-only, with no public language switch/English renderer. Phase 07 is ready for owner visual approval; Phase 08 and release remain gated. See [current report](PHASE_07_REVIEW.md), [progress](PROGRESS.md) and [production decisions](PRODUCTION_APPROVAL_REGISTER.md). No push/deployment/WordPress/DNS/indexing authorization is inferred.
