# Pionexs — PIONEERS law & healthcare

Arabic-first foundation for **رواد القانون والصحة**. **Phase 06 is implemented and locally validated; awaiting owner visual approval before Phase 07.** The complete sourced Arabic homepage now adds coordinated editorial motion, reversible navigation/process progress and one scroll-choreographed sculpture. It includes the editorial opening, approved original-symbol sculpture/SVG alternative, about/values, rationale/statistics, six practices, four process stages, contact and full footer. This local preview does not replace the six-page live website.

## Run locally

Use **Node 24.24.0 LTS / npm 11.21.3**. `.node-version`, `.nvmrc`, package engines and `.npmrc` define the runtime. The existing system Node 25 was left untouched. This workstation has a checksum-verified official Node runtime under ignored `.tools/node`; `scripts/npm.sh` uses it when available, otherwise it checks the selected Node 24 runtime. On another machine, select the pinned version using your preferred version manager first.

```sh
./scripts/npm.sh ci
./scripts/npm.sh run dev
```

- Development opening: <http://127.0.0.1:3000/>
- Built production-mode review: <http://127.0.0.1:3100/> (while the review server runs).
- Local typography specimen: <http://127.0.0.1:3000/dev/typography/> — development only, 404 in every production build.
- Sculpture comparisons: <http://127.0.0.1:3000/dev/sculpture/?pass=materials> — development only, production 404.
- Optional settings: copy `.env.example` to `.env.local`. No secrets are needed. `SITE_ENV` and `APP_ORIGIN` are validated; all current routes remain noindex even with production settings.

To inspect the actual production build locally (port 3000 must be free):

```sh
./scripts/npm.sh run build
./scripts/npm.sh run start
```

## Quality checks

```sh
./scripts/npm.sh run check
./scripts/npm.sh run build
./scripts/npm.sh exec -- playwright install chromium firefox webkit
./scripts/npm.sh run test:e2e
./scripts/npm.sh run test:e2e:dev
./scripts/npm.sh run audit:dependencies
```

`check` runs TypeScript, ESLint, formatting, unit/component tests and reviewed brand/font hash/SVG checks. Production E2E uses port 3100 and a built application; development E2E uses port 3000. Playwright starts the relevant server if needed. HTML reports/traces and generated review captures are ignored. Do not interpret an existing workflow file as a successful GitHub Actions run.

## Current structure

```text
src/app/                 Arabic document/complete homepage, dev specimen, 404, robots/sitemap
src/components/          global header, native mobile menu, section index, brand images, skip link
src/sections/home/       source-backed hero, about, rationale, practices, process and contact
src/features/            server SVG presentation, lazy Three/Fiber scene and adaptive rendering
src/motion/              native effects, shared scroll scheduler and bounded scene choreography
src/config/              environment, route/navigation and locale publication contracts
src/content/             source-linked Arabic data, company contacts, unapproved English drafts
src/lib/                 URL safety, security headers/CSP, metadata and JSON-LD utilities
src/proxy.ts             fresh request nonces, noindex and uncached document responses
src/styles/              official/semantic tokens, responsive CSS, local licensed fonts
public/brand/            original-outline symbol, lossless expanded lockup, provenance
licenses/fonts/          OFL notices and exact font source/derivative hashes
scripts/                 local runtime wrapper, asset checks and browser capture helper
tests/                  meaningful unit/component and three-browser E2E checks
.github/workflows/       reproducible quality/browser CI; no deployment jobs
```

The header, all homepage content and footer are server-rendered. Native menu enhancement, section observation and an isolated lazy graphics gate use client boundaries. Unrebuilt global links use exact verified live-site URLs; the local section index links only to six implemented homepage groups. Three 0.187.0/Fiber 9.8.2 are now isolated behind a dynamic import; GSAP and Drei remain uninstalled. Reduced motion/save-data/low-memory/no-WebGL retain the SVG.

## Design and evidence

See the [Phase 06 review](docs/PHASE_06_REVIEW.md) for motion architecture, two choreography concepts, five review passes, profiling/measurements and limitations. Open `artifacts/phase06/final/index.html` for 52 screenshots, two slow full-page walkthroughs and two concept comparisons, or share `artifacts/phase06/pionexs-phase06-visual-review.zip`.

```sh
./scripts/npm.sh exec -- node scripts/capture-motion.mjs
MEASURE_PHASE=phase06 ./scripts/npm.sh exec -- node scripts/measure-sculpture.mjs
./scripts/npm.sh exec -- node scripts/profile-motion.mjs
EVIDENCE_PHASE=phase06 python3 scripts/package-homepage-evidence.py
```

Concept capture also needs the local development server on port 3000. Run profiling without simultaneous tests/captures. The [Phase 05 content review](docs/PHASE_05_REVIEW.md) and [Phase 04 sculpture review](docs/PHASE_04_REVIEW.md) remain accepted historical records; earlier artifacts are preserved separately. No new dependency; native effects retain the enforced CSP and complete server HTML.

Official colors: `#224D3D`, `#E3C7A7`, `#FFF9F7`. Licensed interim **Tajawal** Arabic and **Manrope** English are self-hosted (SIL OFL 1.1); Shamel rights remain pending. The isolated symbol uses four original filled vector paths, not a traced replacement. The expanded lockup preserves the supplied raster proportions; a final expanded vector export remains a production-quality asset gate.

Sources: [existing website](https://pionexs.com/), authorized original identity assets, [creative reference](https://grlicalaw.com/). Statistics/services remain unchanged in local records and flagged for production confirmation. English drafts are not imported by routes/components or published.

Phase 06 passed strict `check` (29 unit/component tests), production build, **147 production browser tests** (49 per engine) and **six development tests**. Audit: zero vulnerabilities. All nine approved widths and 200% text reflow are covered. Normal browser checks found no console errors/CSP violations in Chromium, Firefox or WebKit; motion-specific tests include live preferences, animation failure, reverse progress and guarded reviews. Production CSP and preview noindex remain enforced. No dependencies were added. Software-rendered payload observations are documented; physical-device, manual assistive-technology and field-CWV validation remain outstanding.

See [progress](docs/PROGRESS.md) for current results and limits. Generated evidence and browser reports remain ignored; original private assets and reference captures are excluded from Git.

## Documentation

| Area                     | Documents                                                                                                                                               |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Status and authorization | [Progress](docs/PROGRESS.md), [decisions](docs/DECISIONS.md), [roadmap](docs/ROADMAP.md), [agent instructions](AGENTS.md)                               |
| Scope and architecture   | [Brief](docs/PROJECT_BRIEF.md), [architecture](docs/ARCHITECTURE.md)                                                                                    |
| Creative and identity    | [Reference/wireframe](docs/DESIGN_REFERENCE.md), [brand](docs/BRAND_GUIDELINES.md), [assets](docs/ASSET_INVENTORY.md), [typography](docs/TYPOGRAPHY.md) |
| Content and search       | [Content](docs/CONTENT_INVENTORY.md), [English drafts](docs/ENGLISH_DRAFTS.md), [SEO](docs/SEO_STRATEGY.md), [migration](docs/URL_MIGRATION.md)         |
| Quality                  | [Security](docs/SECURITY.md), [performance](docs/PERFORMANCE.md), [accessibility](docs/ACCESSIBILITY.md), [testing](docs/TESTING_STRATEGY.md)           |

No push, deployment, DNS change or live WordPress modification is authorized or performed. Photography rights, official font/translation approval, contact/legal clarification, published-claim review and preservation of all live routes remain production gates.
