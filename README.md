# Pionexs — PIONEERS law & healthcare

Arabic-first foundation for **رواد القانون والصحة**. **Phase 04 is implemented and locally validated; awaiting owner visual approval before Phase 05.** The Arabic opening includes the refined header/rail and original-symbol interactive 3D sculpture, with an immediate SVG alternative. This local preview does not replace the six-page live website.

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
src/app/                 Arabic document/home opening, dev specimen, 404, robots/sitemap
src/components/          global header, native mobile menu, section index, brand images, skip link
src/sections/home/       source-backed hero and compact real contact endpoint
src/features/            server SVG presentation, lazy Three/Fiber scene and adaptive rendering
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

The header and hero content are server-rendered. Native menu enhancement, section observation and an isolated lazy graphics gate use client boundaries. Unrebuilt global links use exact verified live-site URLs; the local section index links only to implemented introduction/contact targets. Three 0.187.0/Fiber 9.8.2 are now isolated behind a dynamic import; GSAP and Drei remain uninstalled. Reduced motion/save-data/low-memory/no-WebGL retain the SVG.

## Design and evidence

See [Phase 04 review](docs/PHASE_04_REVIEW.md) for geometry, materials, lighting, interactions, evidence and limits. Local captures/recordings: `artifacts/phase04/final/`. Regenerate with `./scripts/npm.sh exec -- node scripts/capture-sculpture.mjs`; measure initial/deferred payload with `./scripts/npm.sh exec -- node scripts/measure-sculpture.mjs`.

Official colors: `#224D3D`, `#E3C7A7`, `#FFF9F7`. Licensed interim **Tajawal** Arabic and **Manrope** English are self-hosted (SIL OFL 1.1); Shamel rights remain pending. The isolated symbol uses four original filled vector paths, not a traced replacement. The expanded lockup preserves the supplied raster proportions; a final expanded vector export remains a production-quality asset gate.

Sources: [existing website](https://pionexs.com/), authorized original identity assets, [creative reference](https://grlicalaw.com/). Statistics/services remain unchanged in local records and flagged for production confirmation. English drafts are not imported by routes/components or published.

Phase 03 passed `check` (20 unit/component tests), production build, 78 production browser tests, 6 development tests and 9 repeated menu-focus checks across all three engines. Audit: zero vulnerabilities. All nine approved widths and 200% text reflow are covered. Production CSP and preview noindex remain enforced.

[Creative review and Phase 04 requirements](docs/PHASE_03_REVIEW.md) records five actual review stages. Regenerate the six-width screenshots, interaction states and walkthrough with `./scripts/npm.sh exec -- node scripts/capture-opening.mjs` against the built port-3100 server. Evidence is ignored under `artifacts/phase03/final/`; browser reports are separated under `playwright-report/production/` and `playwright-report/development/`. See [progress](docs/PROGRESS.md) for exact results and limits.

## Documentation

| Area                     | Documents                                                                                                                                               |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Status and authorization | [Progress](docs/PROGRESS.md), [decisions](docs/DECISIONS.md), [roadmap](docs/ROADMAP.md), [agent instructions](AGENTS.md)                               |
| Scope and architecture   | [Brief](docs/PROJECT_BRIEF.md), [architecture](docs/ARCHITECTURE.md)                                                                                    |
| Creative and identity    | [Reference/wireframe](docs/DESIGN_REFERENCE.md), [brand](docs/BRAND_GUIDELINES.md), [assets](docs/ASSET_INVENTORY.md), [typography](docs/TYPOGRAPHY.md) |
| Content and search       | [Content](docs/CONTENT_INVENTORY.md), [English drafts](docs/ENGLISH_DRAFTS.md), [SEO](docs/SEO_STRATEGY.md), [migration](docs/URL_MIGRATION.md)         |
| Quality                  | [Security](docs/SECURITY.md), [performance](docs/PERFORMANCE.md), [accessibility](docs/ACCESSIBILITY.md), [testing](docs/TESTING_STRATEGY.md)           |

No push, deployment, DNS change or live WordPress modification is authorized or performed. Photography rights, official font/translation approval, contact/legal clarification, published-claim review and preservation of all live routes remain production gates.
