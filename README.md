# Pionexs — PIONEERS law & healthcare

Arabic-first foundation for **رواد القانون والصحة**. **Phase 02 is implemented and locally validated. Stop before Phase 03 until the owner explicitly approves.** This is a design-system study, not the final homepage or a deployable replacement for the six-page live website.

## Run locally

Use **Node 24.24.0 LTS / npm 11.21.3**. `.node-version`, `.nvmrc`, package engines and `.npmrc` define the runtime. The existing system Node 25 was left untouched. This workstation has a checksum-verified official Node runtime under ignored `.tools/node`; `scripts/npm.sh` uses it when available, otherwise it checks the selected Node 24 runtime. On another machine, select the pinned version using your preferred version manager first.

```sh
./scripts/npm.sh ci
./scripts/npm.sh run dev
```

- Foundation: <http://127.0.0.1:3000/>
- Local typography specimen: <http://127.0.0.1:3000/dev/typography/> — development only, 404 in every production build.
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
src/app/                 Arabic document/root foundation, dev specimen, 404, robots/sitemap
src/components/          foundation study, reviewed brand images, skip link, safe external link
src/config/              environment, route/navigation and locale publication contracts
src/content/             source-linked Arabic data, company contacts, unapproved English drafts
src/lib/                 URL safety, security headers/CSP, metadata and JSON-LD utilities
src/proxy.ts             fresh request nonces, noindex and uncached document responses
src/styles/              official/semantic tokens, responsive CSS, local licensed fonts
public/brand/            original-outline symbol, lossless expanded lockup, provenance
licenses/fonts/          OFL notices and exact font source/derivative hashes
scripts/                 local runtime wrapper, runtime and asset checks
tests/                  meaningful unit/component and three-browser E2E checks
.github/workflows/       reproducible quality/browser CI; no deployment jobs
```

No empty animation/WebGL/homepage-section directories or placeholder components are created. Those boundaries are documented for later implementation; GSAP, Three.js, Fiber and Drei are not installed.

## Design and evidence

Official colors: `#224D3D`, `#E3C7A7`, `#FFF9F7`. Licensed interim **Tajawal** Arabic and **Manrope** English are self-hosted (SIL OFL 1.1); Shamel rights remain pending. The isolated symbol uses four original filled vector paths, not a traced replacement. The expanded lockup preserves the supplied raster proportions; a final expanded vector export remains a production-quality asset gate.

Sources: [existing website](https://pionexs.com/), authorized original identity assets, [creative reference](https://grlicalaw.com/). Statistics/services remain unchanged in local records and flagged for production confirmation. English drafts are not imported by routes/components or published.

## Documentation

| Area                     | Documents                                                                                                                                               |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Status and authorization | [Progress](docs/PROGRESS.md), [decisions](docs/DECISIONS.md), [roadmap](docs/ROADMAP.md), [agent instructions](AGENTS.md)                               |
| Scope and architecture   | [Brief](docs/PROJECT_BRIEF.md), [architecture](docs/ARCHITECTURE.md)                                                                                    |
| Creative and identity    | [Reference/wireframe](docs/DESIGN_REFERENCE.md), [brand](docs/BRAND_GUIDELINES.md), [assets](docs/ASSET_INVENTORY.md), [typography](docs/TYPOGRAPHY.md) |
| Content and search       | [Content](docs/CONTENT_INVENTORY.md), [English drafts](docs/ENGLISH_DRAFTS.md), [SEO](docs/SEO_STRATEGY.md), [migration](docs/URL_MIGRATION.md)         |
| Quality                  | [Security](docs/SECURITY.md), [performance](docs/PERFORMANCE.md), [accessibility](docs/ACCESSIBILITY.md), [testing](docs/TESTING_STRATEGY.md)           |

No push, deployment, DNS change or live WordPress modification is authorized or performed. Photography rights, official font/translation approval, contact/legal clarification, published-claim review and preservation of all live routes remain production gates.
