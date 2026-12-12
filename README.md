# Pionexs — PIONEERS law & healthcare

Arabic-first Next.js website for **رواد القانون والصحة** in Taif. Phase 07D and its visual package are complete; owner visual approval is pending. Phase 08 local engineering and its evidence package are complete; owner technical acceptance is pending. **Stop before Phase 09.** No push, deployment, WordPress/DNS change, public indexing, English publication or tracking activation is authorized.

## Local setup

Pinned **Node 24.24.0 / npm 11.21.3**. `scripts/npm.sh` selects the ignored project-local runtime when available, otherwise validates the selected runtime. It never replaces the system runtime. The exact application lockfile is preserved.

```sh
./scripts/npm.sh ci
./scripts/npm.sh run dev
```

Development: <http://127.0.0.1:3000/>. Production-mode local review: <http://127.0.0.1:3100/> while its server runs.

```sh
./scripts/npm.sh run build
./scripts/npm.sh exec -- next start --hostname 127.0.0.1 --port 3100
```

Optional local configuration is documented in `.env.example`; no secrets are required. `SITE_ENV` and `APP_ORIGIN` are validated. Production settings are rejected on a Vercel preview/development deployment. Code authorization plus individual route/content/publication/indexability gates remain false; an environment variable cannot enable indexing. Dev specimens return 404 in every production build.

## Application architecture

Server components own the header, complete source content, native controls, footer, metadata and escaped nonce-authorized JSON-LD. Ten small authored client modules handle menu/focus, recovery, shared scroll/motion preference and optional graphics. The shared Three/Fiber renderer is deferred on all six pages, with distinct Home/About/Services/Contact/legal profiles, one active context lease, adaptive quality, independent input/ambient state, pause and hidden/offscreen suspension. Original SVG and all essential text/navigation remain available without JavaScript/WebGL and under reduced motion/save-data/low-capacity hints. No authentication, database, new enquiry form, external embed or analytics SDK.

```text
src/app/                 six Arabic routes, metadata endpoints, recovery and dev specimens
src/config/              canonical origin, route/locale/publication/environment contracts
src/content/             source-backed Arabic and protected, unimported English drafts
src/components/          semantic shell, native navigation, recovery and structured data
src/sections/            distinct server-first Home and standalone page compositions
src/features/            SVG presentation and shared deferred route-specific graphics
src/motion/              native effects and shared event-driven scroll measurements
src/lib/                 safe URLs, CSP/security headers and SEO serialization
src/styles/              central tokens, responsive compositions and licensed local fonts
public/brand/            reviewed original-outline/raster derivatives and provenance
licenses/                explicit OFL/MIT notices and source/derivative records
scripts/                 local runtime, validation, profiling and evidence utilities
.github/workflows/       pinned least-privilege quality/browser checks; no deployment
```

Exact retained Arabic paths: `/`, `/about/`, `/services/`, `/contact/`, `/1الشروط-والأحكام/`, `/1سياسة-الخصوصية/`. The leading legal-slug `1` is intentional. Unknown and English routes are genuine 404s; sitemap compatibility aliases redirect in one hop. Preview robots disallows crawling, sitemap is empty, metadata/response noindex stays enforced, and no unavailable hreflang/canonical is advertised.

Official palette: `#224D3D`, `#E3C7A7`, `#FFF9F7`. Licensed self-hosted Tajawal/Manrope derivatives are interim typography; Shamel web rights remain pending. Original assets/fonts/photography/reference captures and private documents are not imported into Git. Verified source wording, all six practices/30 subservices, figures, biographies and policies are preserved with their approval gates.

## Validation

```sh
./scripts/npm.sh run check
./scripts/npm.sh run build
./scripts/npm.sh exec -- playwright install chromium firefox webkit
./scripts/npm.sh run test:e2e
./scripts/npm.sh run test:e2e:dev
./scripts/npm.sh run audit:dependencies
```

`check` runs strict types, lint, formatting, unit/component tests and brand/font hash/SVG safety checks. Production browser tests use **3100**, development **3000**. Final product verification: **40 unit/component, 330 production browser and six development checks** pass across Chromium/Firefox/WebKit. Audit reports zero known vulnerabilities for the unchanged application graph; this does not establish complete security. The current enforced CSP uses per-request nonces/dynamic no-store documents, with no unsafe script/style exception. Error recovery uses the installed Next stable `retry` API and never displays exception details.

Actual header/parser/SEO/indexing/route/lifecycle/failure checks are separate from screenshot inspection. Forced-colors header graphics were corrected; Chromium/Firefox exercise the mode, WebKit records its capability limit and checks native fallback. Physical phones, manual VoiceOver/NVDA, full WCAG conformance, field CWV/INP and hosted CI/deployment/rollback execution are not claimed.

## Engineering and visual evidence

[Phase 08 audit](docs/PHASE_08_AUDIT.md) · [Final engineering report](docs/PHASE_08_REVIEW.md) · [Offline evidence index](artifacts/phase08/review/index.html) · [Engineering ZIP](artifacts/phase08/pionexs-phase08-engineering-review.zip).

[Phase 07D report](docs/PHASE_07D_REVIEW.md) · [Visual defect register](docs/PHASE_07D_VISUAL_REGISTER.md) · [Visual index](artifacts/phase07d/review/index.html) · [Visual ZIP](artifacts/phase07d/pionexs-phase07d-visual-review.zip). Historical phase reports/evidence remain preserved; artifacts and private discovery stay ignored by Git.

Regenerate captures with the production preview running:

```sh
CAPTURE_PHASE=phase08 ./scripts/npm.sh exec -- node scripts/capture-quality-review.mjs
CAPTURE_PHASE=phase08 ./scripts/npm.sh exec -- node scripts/capture-quality-details.mjs
MEASURE_PHASE=phase08 ./scripts/npm.sh exec -- node scripts/check-native-zoom.mjs
```

Lighthouse is an isolated local audit tool, not an application dependency. Use the pinned version in ignored `.tools/phase08-audit`; this does not change the app lockfile. Run performance jobs separately from browser/capture jobs; repeated samples and cold/driver variability remain visible in the report.

```sh
./scripts/npm.sh install --prefix .tools/phase08-audit --no-save --ignore-scripts lighthouse@13.8.0
AUDIT_STAGE=final ./scripts/npm.sh exec -- node scripts/audit-lighthouse.mjs
MEASURE_PHASE=phase08 ./scripts/npm.sh exec -- node scripts/profile-quality.mjs
MEASURE_PHASE=phase08 ./scripts/npm.sh exec -- node scripts/measure-pages.mjs
./scripts/npm.sh exec -- node scripts/measure-interactions.mjs
python3 scripts/summarize-engineering.py
python3 scripts/package-engineering-evidence.py
```

`CHROME_PATH` can explicitly select a supported installed Chrome. On this Mac the audit defaults to the same installed Chrome used for baseline; it does not modify that installation. The separate `serve-release-fixture.mjs` binds only to loopback **3201**, changes only publication directives/canonicals for SEO contract testing, and never enables indexing in the actual application. It is not a deployment or business-approval bypass. Complete Lighthouse reports, exact conditions, rejected candidates and limits are retained. With the fixture running in a separate terminal, use `AUDIT_STAGE=release-fixture AUDIT_RUNS=1` for its six SEO-only audits. The summary/package scripts require the retained baseline/final/public-audit/capture/validation artifacts and deliberately fail if evidence is missing; they are not standalone application build commands. Historical baseline measurements must remain associated with their original build, not regenerated against changed code.

## Production gates and documentation

[Deployment/rollback runbook](docs/DEPLOYMENT_RUNBOOK.md) · [Owner approval register](docs/PRODUCTION_APPROVAL_REGISTER.md) · [Migration](docs/URL_MIGRATION.md) · [17-row URL mapping](docs/PHASE_08_MIGRATION.csv) · [23 media variants](docs/PHASE_08_MEDIA_MIGRATION.csv) · [Arabic search/local SEO research](docs/ARABIC_SEARCH_RESEARCH.md) · [SEO](docs/SEO_STRATEGY.md) · [Security](docs/SECURITY.md) · [Performance](docs/PERFORMANCE.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Testing](docs/TESTING_STRATEGY.md) · [Architecture](docs/ARCHITECTURE.md) · [Portfolio draft](docs/PORTFOLIO_CASE_STUDY.md) · [Progress](docs/PROGRESS.md) · [Decisions](docs/DECISIONS.md) · [Roadmap](docs/ROADMAP.md).

Owner visual/technical acceptance, legal/business/contact/claims confirmation, font/media rights, full legacy preservation, translations and actual hosting/domain/HTTPS/rollback validation remain production gates. Source publication is not independent substantiation. No live-site or external account modification occurred in Phase 08.
