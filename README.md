# Pionexs — PIONEERS law & healthcare

Complete Arabic-first local website for **رواد القانون والصحة**. **Phase 07D is implemented and locally validated; awaiting owner visual approval before Phase 08.** Six verified routes share global navigation and the approved footer. The homepage uses one continuous original-brand sculpture, balanced light/dark editorial sections, a connected process, native practice selector and subtle studio motion. All six pages have distinct sculpture profiles; motion preferences live in the compact footer. English stays an offline approval draft; deployment and indexing remain disabled.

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

To inspect the actual production build locally on port 3100:

```sh
./scripts/npm.sh run build
./scripts/npm.sh exec -- next start --hostname 127.0.0.1 --port 3100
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
src/app/                 six Arabic routes, dynamic legal documents, dev specimens, branded 404, robots/sitemap
src/components/          server header, native menu, brand images, skip link and legacy section utilities
src/sections/home/       source-backed refined homepage and continuous sculpture composition
src/sections/pages/      distinct about, six-practice services, contact and exact legal layouts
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

The header, all essential page content and footer are server-rendered. Typed section identifiers retain semantic fragments; visible rails/mobile indices and their width reservations are removed. Internal Next links disable prefetch and preserve route/history/focus behavior. Only the homepage loads deferred Three/Fiber; no GSAP/Drei or new dependency was added. Reduced motion/save-data/low-memory/no-WebGL retain the SVG. Autonomous float/light and pointer/scroll layers are independent; a session pause, hidden/offscreen suspension and bounded demand-frame scheduling control persistent motion.

## Design and evidence

Current review: [Phase 07C](docs/PHASE_07C_REVIEW.md), with 177 screenshots, seven recordings, full palette/process/light/motion alternatives and actual software-rendering costs. Open `artifacts/phase07c/review/index.html` or share `artifacts/phase07c/pionexs-phase07c-visual-review.zip`. The earlier [Phase 07 review](docs/PHASE_07_REVIEW.md) for all six exact routes, page art direction, five rendered passes, actual payloads and validation limits. Open `artifacts/phase07/final/index.html` or share `artifacts/phase07/pionexs-phase07-visual-review.zip` (89 screenshots, two complete site tours and full offline bilingual review; 95 files). [151 paired translation rows](docs/BILINGUAL_REVIEW.md) remain drafts except the previously approved name/credit wording; legal prose requires specialist/owner approval. No public English route exists.

Exact Arabic paths: `/`, `/about/`, `/services/`, `/contact/`, `/1الشروط-والأحكام/`, `/1سياسة-الخصوصية/`. All are implemented; unknown/English routes are real 404s. Publication-aware canonical/hreflang/sitemap architecture stays disabled for this noindex preview.

Recreate current review evidence with the production preview on 3100 and development on 3000; outputs remain ignored. The before captures are preserved historical Phase 07B evidence.

```sh
./scripts/npm.sh exec -- node scripts/explore-refinement.mjs
./scripts/npm.sh exec -- node scripts/capture-refinement-evidence.mjs
./scripts/npm.sh exec -- node scripts/capture-refinement-menus.mjs
python3 scripts/package-refinement-evidence.py
```

Run profiling separately from tests/captures:

```sh
MEASURE_PHASE=phase07c ./scripts/npm.sh exec -- node scripts/check-journey.mjs
MEASURE_PHASE=phase07c ./scripts/npm.sh exec -- node scripts/measure-sculpture.mjs
MEASURE_PHASE=phase07c ./scripts/npm.sh exec -- node scripts/measure-pages.mjs
./scripts/npm.sh exec -- node scripts/profile-refinement.mjs
```

Earlier phase artifacts remain historical evidence. The full bilingual review is an offline local file; no English route or public draft asset is introduced.

Official colors: `#224D3D`, `#E3C7A7`, `#FFF9F7`. Licensed interim **Tajawal** Arabic and **Manrope** English are self-hosted (SIL OFL 1.1); Shamel rights remain pending. The isolated symbol uses four original filled vector paths, not a traced replacement. The expanded lockup preserves the supplied raster proportions; a final expanded vector export remains a production-quality asset gate.

Sources: [existing website](https://pionexs.com/), authorized original identity assets, [creative reference](https://grlicalaw.com/). Statistics/services remain unchanged in local records and flagged for production confirmation. English drafts are not imported by routes/components or published.

Strict types, lint, formatting, **36 unit/component tests**, reviewed hashes, production build, **237 production browser checks (79 each Chromium/Firefox/WebKit)** and **six development checks** pass; dependency audit zero. Production CSP/noindex and guarded English publication remain. Actual per-page payload measurements and manual screen-reader/native-zoom/physical-device limits are in the report; automated axe success does not establish full conformance.

See [progress](docs/PROGRESS.md) and the [production approval register](docs/PRODUCTION_APPROVAL_REGISTER.md). Generated evidence and browser reports remain ignored; private originals and reference captures are excluded from Git.

## Documentation

| Area                     | Documents                                                                                                                                               |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Status and authorization | [Progress](docs/PROGRESS.md), [decisions](docs/DECISIONS.md), [roadmap](docs/ROADMAP.md), [agent instructions](AGENTS.md)                               |
| Scope and architecture   | [Brief](docs/PROJECT_BRIEF.md), [architecture](docs/ARCHITECTURE.md)                                                                                    |
| Creative and identity    | [Reference/wireframe](docs/DESIGN_REFERENCE.md), [brand](docs/BRAND_GUIDELINES.md), [assets](docs/ASSET_INVENTORY.md), [typography](docs/TYPOGRAPHY.md) |
| Content and search       | [Content](docs/CONTENT_INVENTORY.md), [English drafts](docs/ENGLISH_DRAFTS.md), [SEO](docs/SEO_STRATEGY.md), [migration](docs/URL_MIGRATION.md)         |
| Quality                  | [Security](docs/SECURITY.md), [performance](docs/PERFORMANCE.md), [accessibility](docs/ACCESSIBILITY.md), [testing](docs/TESTING_STRATEGY.md)           |

No push, deployment, DNS change or live WordPress modification is authorized or performed. Photography rights, official font/translation approval, contact/legal clarification, published-claim review and preservation of all live routes remain production gates.

## Phase 07D review

[Final report](docs/PHASE_07D_REVIEW.md) · [Visual defect register](docs/PHASE_07D_VISUAL_REGISTER.md) · [Curated offline index](artifacts/phase07d/review/index.html) · [Review ZIP](artifacts/phase07d/pionexs-phase07d-visual-review.zip). Artifacts are local and ignored by Git. Owner visual approval remains pending; Phase 08 is gated.
