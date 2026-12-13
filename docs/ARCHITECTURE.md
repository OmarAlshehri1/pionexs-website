# Application architecture

Phase 02 status: implemented foundation; the initial Phase 01 proposal below is retained as rationale and superseded by the implementation record at the end. npm public registry metadata checked read-only on 11 December 2026; these are current stable `latest` snapshots, not an installed/tested combination. Recheck security advisories, engine/peer compatibility and lock exact approved patches at Phase 02.

## Stack evaluation

| Package / observed stable    | Decision and tradeoff                                                                                                                                                                                    |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Next.js 16.5.1               | App Router, server components, metadata/image/font tooling. Node requirement ≥20.9; use supported Node 24 LTS as proposed baseline, verify host support before adoption                                  |
| React / react-dom 19.3.1     | Match exact versions; React 19 compatible with proposed Fiber major. No experimental framework/React channel                                                                                             |
| TypeScript 7.0.2             | Strict mode and explicit content/route/locale contracts; verify eslint/parser and build compatibility before pinning                                                                                     |
| Tailwind CSS 4.3.5           | Token-driven utilities plus custom CSS for editorial layout, logical properties and choreography; not a component-template library                                                                       |
| GSAP 3.15.1 + ScrollTrigger  | Optional client-only coordinated timelines; native CSS/IntersectionObserver for simple work. Standard no-charge licence is not MIT; review actual permitted project use and record terms before adoption |
| Three.js 0.187.0             | Symbol extrusion, PBR, lighting; import only inside 3D boundary. MIT. Browser capability and geometry validation still needed                                                                            |
| R3F 9.8.2                    | React 19 renderer; peer accepts React ≥19 <19.4 and Three ≥0.156. React 19.3.1 fits observed range. R3F 10 remains alpha per official docs, so exclude it                                                |
| Drei 10.7.9                  | Selective helpers only; React 19/Fiber 9/Three ≥0.159 peers. Avoid importing a broad convenience scene or unlicensed environment assets                                                                  |
| Playwright Test 1.66.0       | Proposed E2E, browser/layout/SEO/header and visual checks; Node ≥20. Browsers installed later only when authorized                                                                                       |
| ESLint 10.16.0               | Flat config; observed Node ^20.19 / ^22.13 / ≥24. Match Next config and TS parser compatibility explicitly                                                                                               |
| Vitest 5.1.2                 | Meaningful pure-logic tests; engine ^22.12 / ^24 / ≥26 excludes local Node 25. Pin compatible Vite peer (observed ^6.4 / ^7 / ^8) in Phase 02                                                            |
| Testing Library React 16.3.3 | Use for interactive component semantics only; React 18/19 peer. No redundant tests mirroring static markup                                                                                               |
| axe Playwright 4.14.1        | Automated accessibility adjunct, Node ≥22.12; manual audit still required                                                                                                                                |

Registry source pattern: `https://registry.npmjs.org/<package>/latest` (scoped names remain scoped). Next/React/Three/Fiber/Drei/Tailwind are MIT, TypeScript/Playwright Apache-2.0, Vitest/Testing Library MIT, axe Playwright MPL-2.0 per metadata. Transitive licences still require review. No package licence assessment substitutes for asset/font permission.

[Node release status](https://nodejs.org/en/about/previous-releases) lists Node 25 as end-of-life and Node 24/26 as supported LTS on the audit date. Node 25.2.1 works for the existing browser inspection tool but is a poor project baseline and incompatible with the proposed Vitest engine range. Do not install or change runtimes during discovery. At foundation, use a project-local runtime declaration, package `engines` and CI's identical LTS. If current TS/ESLint ecosystem support fails the compatibility spike, choose the most recent jointly supported stable versions and document actual evidence rather than force-installing incompatible peers.

Sources: [Next installation](https://nextjs.org/docs/app/getting-started/installation), [R3F introduction/React pairing](https://r3f.docs.pmnd.rs/getting-started/introduction), [GSAP licence](https://gsap.com/standard-license/), public registry metadata above.

## Directory responsibilities (proposed, not created)

```text
src/
  app/                 route entries, root layout, metadata endpoints, errors
    (ar)/              unprefixed Arabic pages; route group adds no URL segment
    en/                English entries only when content is approved
  components/
    layout/            header, footer, accessible global/mobile navigation
    navigation/        reusable page section rail and mobile section disclosure
    ui/                small project-specific primitives
  sections/home/       server-rendered homepage sections and section definitions
  features/brand-3d/   isolated client entry, scene, geometry, quality, fallback
  motion/              scoped timelines, preference handling, teardown helpers
  content/ar/          verified Arabic records with provenance/review status
  content/en/          reviewed translations, unpublished until complete
  config/              routes, locale availability, site identity, SEO origin
  lib/seo/             typed metadata and safely serialized structured data
  lib/                 small pure utilities; server-only email code if approved
  styles/              brand tokens, typography, logical layout and global CSS
  types/               shared contracts when not naturally colocated
public/                licensed reviewed optimized derivatives only
tests/                 meaningful unit/component/integration/E2E checks
docs/                  requirements, decisions, evidence summaries, progress
.github/workflows/     CI only in an approved later phase
```

Arabic/English root layouts must set correct document `lang` and `dir`; verify App Router root-layout boundaries during foundation so nested HTML elements are never generated. A locale-aware root layout can use explicit route resolution; multiple root layouts are another acceptable reviewed option. Retaining Arabic URLs is a constraint, not a reason to add an unnecessary locale middleware redirect. Site-wide route identifiers resolve to locale-specific hrefs from one typed table.

## Component and data boundaries

Keep essential headings, prose, service lists, links, footer and SEO as server output. Client islands: menu state, active-section observation, animations and a 3D loader boundary. A client wrapper may dynamically load WebGL with SSR disabled; keep the static fallback and critical text outside it. Do not disable SSR for the entire hero/page. Catch scene initialization/context loss locally without crashing document navigation.

Model `Locale`, `RouteId`, `SectionId`, `PageSection`, `PracticeArea`, `BusinessIdentity`, `SourceReference` and reviewed translation status. Example contract shape: section records have stable `id`, localized `label`, `order`, route context and visibility. Rail observes only registered real section IDs, handles hash/deep links and updates on resize. Components receive serializable typed props; never pass a giant client content store. Availability controls hide unavailable English routes and prevent invalid alternates.

Start with versioned local content, no CMS/database/authentication/global state manager. Menu state is local; preferences come from browser media queries; scroll state lives in refs/observers. Future contact delivery is a minimal reviewed server action/handler, not a reason for a general API or database. A shared distributed limiter may become necessary for a production form; assess hosting support before selecting infrastructure.

Design tokens: central official palette, semantic contrast-safe roles, licensed font weights, spacing, type scale, widths, z-index and motion durations. Keep physical artistic grid areas explicit while applying logical CSS within reading-flow components. Use CSS custom properties as the source of truth; Tailwind references them. Do not scatter color literals or motion constants across scenes and sections.

GSAP owns approved DOM timelines; R3F owns canvas frame updates. A minimal ref/timeline bridge maps scroll progress to target poses; avoid React state updates each frame. Scope timelines to section refs, use responsive media matching, revert on unmount and never hide content permanently before hydration. IntersectionObserver handles active section/offscreen visibility without a global scroll library. No smooth-scroll dependency by default.

## Engineering conventions

PascalCase components, kebab-case non-component files/folders, camelCase values and explicit named exports by default (Next route files use required defaults). Prefer feature colocation and `@/` alias for cross-feature imports; avoid deep barrel imports/circular dependencies. Use strict TS, no unexplained `any`, no ignored errors, typed unknown-input validation at trust boundaries, and server-only imports for secrets/delivery. Extract a reusable primitive only when it has a clear repeated responsibility.

Handle not-found and route errors through App Router boundaries, with useful Arabic messages and non-sensitive logs. Contact errors are generic to visitors with server correlation IDs; no PII in analytics or client logs. All public factual changes carry source/review notes. Document significant tradeoffs in DECISIONS and keep comments focused on constraints, not restating code. Dependency updates must pass compatibility/security/build tests; lockfile committed and `npm ci` used in CI.

## Phase 02 implementation record

The owner approved local foundation work on 11 December 2026. Actual versions: Node 24.24.0 / npm 11.21.3; Next 16.5.1; React/react-dom 19.3.1; TypeScript 6.0.3; Tailwind/PostCSS 4.3.5; ESLint 10.16.0; typescript-eslint 8.75.0; Vitest 5.1.2; Vite 8.4.2; Playwright 1.66.0; axe Playwright 4.14.1; Testing Library React 16.3.3; jsdom 31.2.0; Prettier 3.10.2. Exact dependency graph is locked in package-lock.json; `npm ls --all` succeeds.

TypeScript 7 was rejected because the supported TS lint/parser range is below 6.1. Next's bundled legacy import/React lint plugins exclude ESLint 10, while ESLint 9 is deprecated; use supported direct Next 16.5.1, typescript-eslint and React Hooks 7.1.1 plugins with ESLint 10. No forced peer overrides remain. SVGO 4.1.0 was used on the trusted original geometry, then removed because of its selector-parser advisories; it is not a build/runtime dependency. GSAP/Three/Fiber/Drei remain uninstalled until their approved phase.

Actual directories are enumerated in README. The root is the Arabic document and foundation study, not a final homepage. `/dev/typography/` is guarded by NODE_ENV and unavailable in production builds; `/en/` and legacy secondary pages are not implemented yet. Keep their exact paths in the route register without emitting broken navigation, sitemap entries or placeholder pages. A future locale strategy will use separate approved route layouts when English is ready; no locale middleware or empty locale root exists now.

All authored page/components are Server Components. Browser state is not needed for this study. Tokens and reduced-motion CSS are the current animation foundation; no unused hooks, scene shells or empty feature directories. Future header/rail/hero, actual homepage sections and isolated lazy WebGL boundaries remain Phase 03+ work. Static SVG/known-size lossless lockup images have explicit dimensions; Next remote image sources are disabled and future raster content must use reviewed responsive image sizes.

CSP decision: per-request 192-bit nonce through Proxy, dynamic server rendering via connection(), and uncached HTML. This avoids broad script exceptions and does trade away static HTML/CDN caching. Metadata endpoints remain static because no routes are published. Production CSP is enforced after local browser validation; development uses the same narrow policy in report-only mode because tooling may need eval/styles. Framework agent-file generation/upgrades are disabled to preserve project instructions; consult installed Next documentation when changing APIs. Turbopack root is explicitly the repository so unrelated parent lockfiles are ignored. Generated next-env.d.ts is excluded from Git.

Local TypeScript/lint/unit/production-build and Chromium/Firefox/WebKit verification passed; details are in PROGRESS. This is not deployment approval or proof of production performance/security.

## Phase 03 implemented architecture

The earlier all-server foundation description is historical. Root HomePage now composes server GlobalHeader, HeroOpening and OpeningContact with two small client boundaries: MobileMenu and SectionNavigation. GlobalLinks is server-rendered and passed into the native disclosure. SectionNavigation accepts typed per-page definitions and observes real target geometry, with cleanup/hash/resize handling; no continuous animation loop. `src/lib/section-navigation.ts` isolates tested selection logic. The desktop rail has a continuous forest lane through the compact contact endpoint.

`navigationHref` in central routes returns local rebuilt home or the exact verified live URL for unrebuilt routes. It rejects unapproved locales independently of publication metadata; no placeholder pages are added. All six typed homepage sections remain available for future real sections, while opening.ts selects only two implemented targets. CSS animations use existing tokens without new dependencies or inline style attributes. `src/features/brand-presentation/BrandPresentation.tsx` is a stable server/static original-symbol boundary for a future lazy canvas; essential HTML remains outside. No WebGL, model, API or new runtime package was added.

## Phase 04 implemented boundary

Owner accepted Phase 03 and authorized original-symbol WebGL. `BrandPresentation` remains server-rendered with the original SVG and reserved stage. `BrandEnhancement` is a tiny client gate; a runtime import alone brings Three/Fiber/geometry/studio code after visibility/load/idle/capacity checks. No whole-hero SSR disabling, Drei/GSAP or shared global scene store. Quality and bounded pose functions are pure/tested. Scene controls stay outside React state per frame; R3F demand rendering interpolates refs and pauses when hidden/offscreen. Runtime preference changes replace/dispose canvases.

Direct R3F createRoot renders into a CSS-sized canvas; Three's instance setSize wraps updateStyle=false for existing CSP. Reviewed original SVG → ShapePath shapes → nonindexed extrusion; reflection winding, degenerate removal, normalized UVs and planar-cap/smoothed-wall normals are explicit. Resources and observers/listeners are owned by the mount lifecycle. Context/shader/render/import failure preserves the SSR alternative. Development-only material/light/camera/geometry/fidelity workbench is production-404 guarded. No sections, secondary pages, content/routing publication or advanced choreography beyond Phase 04 were added. See PHASE_04_REVIEW.md for decisions/validation.

## Phase 05 implemented evidence — 11 December 2026

Complete homepage composition is server-first: six section components and SiteFooter consume central sourced records; PageSection supports forest/paper/sand. No new client island or dependency. Existing SectionNavigation caches document coordinates and remeasures section/header/disclosure changes via ResizeObserver/fonts/resize; passive rAF scroll chooses the active group without repeated layout reads. Native mobile disclosure/anchors retain no-JS functionality. Existing single graphics boundary skips scroll work when inactive and refreshes on resume. No scene/material/camera/geometry or routing/security architecture change.

## Phase 06 implemented evidence — 11 December 2026

HomeExperience is a reusable server composition shared with the guarded development-only motion comparison route. HomeMotion is the only added client boundary; all essential copy remains server HTML. Native Web Animations/IntersectionObserver plus the shared event-driven scroll sampler replace the earlier proposed GSAP ownership; no library is installed. DOM accents are one-shot; navigation/process progress and one scene pose are reversible. Geometry is cached until ResizeObserver/fonts/resize changes. Focus/preference/hidden-document cleanup cancels appropriate effects; disposed guards reject late queued callbacks, verified by a component regression. The single stationary canvas uses a 180px desktop drawing extension with off-axis framing preserving the approved resting projection; mobile has no extension. Scene geometry/material/lights and deferred demand rendering remain. See [PHASE_06_REVIEW.md](PHASE_06_REVIEW.md).

## Phase 07 implemented complete-site architecture

Supersedes the earlier homepage-only scope. Six Arabic routes share server-first header/footer and typed per-page sections from `src/content/ar/pages.ts`. Distinct sections live in `src/sections/pages`; the ASCII dynamic legal handler validates once-decoded NFC slugs and returns real 404s for other paths. NextLink internal navigation (prefetch disabled), route-keyed observation/motion and non-fragment route focus preserve history and accessible reading. Only the homepage imports the deferred scene. Arabic source JSON/legal provenance stay separate from unapproved English JSON. `implementedLocales` and content/publication/indexing guards prevent flag-only English exposure. Full translations are an offline review document; no English application renderer is claimed. See [Phase 07 report](PHASE_07_REVIEW.md).

## Phase 07B persistent homepage scene

`HomeExperience` owns one `journey-layer`, one `BrandPresentation` and one lazy WebGL canvas. Six server-rendered `SculptureSlot` regions reserve real space alongside the six section compositions. `SculptureJourney` measures these anchors on ResizeObserver/font/viewport changes, then consumes the existing shared passive scroll scheduler. Native paused animation effects move the drawing layer without style attributes. Scene rotation, subtle scale and pointer pose remain in the demand-rendered Three/Fiber scene. One context, geometry/material/environment and renderer are reused throughout the homepage; no scene is mounted on secondary pages.

Desktop movement holds each physical side through its content chapter, interpolates between sides through empty thresholds, reduces scale during crossings and clamps the final arrival before the footer. Compact mobile/short-height layouts use real inline frames: the same canvas moves to the nearest frame while offscreen between chapters, with alternating small offsets and a lower scale. This is deliberately simpler than continuous desktop travel. Reduced motion keeps ordinary static SVGs in those frames without a graphics import; unavailable WebGL/chunks/context loss retains a moving SVG or static server fallback. Essential text is never owned by the canvas.

GSAP/ScrollTrigger was compared with the existing native architecture. A timeline library would add lifecycle/payload cost without replacing the necessary measured layout regions, responsive paths or demand-rendered Three poses. Native Web Animations supports the needed transforms under the enforced `style-src-attr 'none'` policy; GSAP's usual inline-style writes would require a separate integration strategy. No dependency was added and no CSP exception was accepted. This selection is specific to this measured six-anchor scene, not a claim that GSAP is generally unsuitable.

Layout changes, including native practice disclosure expansion, remeasure the anchors. Direct fragments and restored scroll positions use current scroll coordinates; route unmount cancels effects, disconnects observers/listeners and disposes graphics. Mobile rendering pauses between offscreen frames and all rendering stops when document-hidden or settled. No wheel/touch interception or scroll speed control is used in product code. Native details/summary implements the service explorer, including no-JavaScript and keyboard operation; every description/link remains in server HTML.

## Phase 07C refinement and independent ambient layer

The owner accepts the continuous scene direction and authorizes a persistent ambient animation with user pause. The previous “settled means stopped” default is superseded **only while autonomous motion is enabled and visible**. `autonomousPose` supplies small deterministic offsets; the scroll controller no longer writes pointer inputs. A nominal 24Hz desktop/18Hz low-tier timer invalidates the demand renderer; sustained slow samples lower cadence and DPR once. Actual cadence/cost are measured, not assumed.

`SceneMotionControl` is a small client action passed through the server GlobalHeader. A session-scoped preference shared with the lazy scene pauses float and studio light phase together. No-JS hides the inactive control; reduced motion disables it and retains the static SVG path. Hidden/offscreen/context-loss/unmount stop the timer and elapsed phase. Resource/listener ownership remains local to scene mounting. Native scroll/layout effects retain strict CSP compatibility; no extra canvas or package. The three process concepts and two lighting/motion comparisons use browser evidence and the existing production-404 development review route, not public product configuration. Read [Phase 07C review](PHASE_07C_REVIEW.md) for selected layouts and actual measurements.

## Phase 07D implementation

`BrandPresentation` shares a deferred renderer with typed home/about/services/contact/legal profiles. One active context lease and idempotent cleanup prevent route overlap and delayed disposal warnings. The homepage retains document-reserved continuous choreography; secondary frames have no homepage overscan or SVG hero scrub. Legal uses low geometry, DPR 1, demand rendering and no ambient motion. Native server-rendered practice radios precede a separate detail group; CSS selection works without JavaScript, while the enhanced Services scene listens to the same native selection. Footer session preferences stop ambient/light progression. Floating return caches reading/action bounds on layout changes and suppresses obstruction; ordinary scroll avoids layout reads for this control. No dependency/CSP/content/publication policy change.

## Phase 08 production contracts and reliability

A single verified origin and publication policy now feed metadata, header noindex, robots and sitemap behavior. Authorization requires code review, exact production origin/environment and separate implemented/published/indexable/content-approved route state; preview platform mismatches fail. All actual release flags remain false. The isolated loopback publication fixture is a test utility, excluded from the application graph; it changes only SEO publication directives/canonicals and does not authorize a release.

One server `PageStructuredData` component emits an escaped nonce-authorized graph per route, including source-backed entity references and service definitions. Native content stays server-first. Segment/global Arabic error recovery uses the installed stable Next `retry` API, full document anchors and generic messages. No backend, form or tracking system was added.

Removed unreferenced FoundationPreview, old rail/navigation helper and unused wordmark component; retained original history and useful source/navigation tests. Layered CSS still contains historical selectors and is a documented maintenance risk; broad recascade was deliberately excluded to preserve 07D design during engineering work. Runtime frames/counters and measured preparation remain in the deferred scene, without exposing client implementation details in product flows. Explicit shader precompilation was evaluated and rejected for measured blocking-time cost. Forced-colors graphics use narrowly scoped system ink; normal brand tokens/composition are untouched.

## Final bilingual review implementation — current

All twelve review routes use shared server-first sections and a server-only localized content adapter. The proxy overwrites the locale header from the URL; root layout/metadata read it with the installed framework's async headers API. Native equivalent-page AR/EN links reload the document to guarantee correct root language/direction. English uses six explicit page entries with a shared server-only review renderer and actual-production approval guards. Unknown single Arabic segments and unavailable production English are rewritten internally to a genuinely unmatched path, so Next emits its routing-level recovery HTML without the page-thrown 404 hydration fallback. Existing Unicode Arabic legal dispatch and all external URLs remain intact. The cached request locale also respects locale availability for safe production 404 recovery.

Review availability is distinct from content approval, per-route English translation approval, publicability and indexing authorization. Canonical/hreflang/sitemap only enumerate implemented approved routes. No environment switch alone can authorize indexing. Source-backed legal/body content stays on the server; interaction, fallback, persistent WebGL and motion controls remain isolated client boundaries. Font and hero delivery preserve the strict no-inline-style CSP. Motion uses a paused WAAPI effect with batched layout measurements and exact damped interpolation, not React state updates on every frame. No dependency or lockfile change accompanies this refinement.
