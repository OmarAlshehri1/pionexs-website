# Quality engineering plan

Status: future validation plan; no application exists and no project tests/build/lint/Lighthouse checks have passed yet. Discovery did execute real Chrome browsing, source-asset metadata/PDF inspection, content/sitemap extraction and documentation checks. Cross-browser engines were not run.

## Test responsibilities

| Layer | Meaningful checks | When |
| --- | --- | --- |
| Static | strict TypeScript, ESLint, production build, dependency/engine compatibility | Foundation onward |
| Unit | route/locale availability, canonical/hreflang mapping, section definition validation, content status rules, quality-tier decisions; later contact validator | Only where logic exists |
| Components | menu focus/escape/restore and section disclosure semantics, form errors; avoid snapshotting static prose as a proxy for correctness | Interactive components introduced |
| E2E | Global/section navigation, deep links, active section after scroll, CTA destinations, no JS critical content, back/forward, locale parity only when translations approved | Relevant phase onward |
| Responsive | All nine target widths, short landscape, RTL/LTR, overflow, title/CTA visibility, canvas boundary and touch | Every visual phase |
| Accessibility | axe plus keyboard, focus order/visibility, contrast, zoom, VoiceOver and later NVDA | Every interaction/visual phase |
| Visual regression | Reviewed stable desktop/mobile baselines in Arabic and published English; fonts loaded, deterministic scene/static capture | After art-direction approval |
| SEO | Raw server HTML, headings, canonical, robots/noindex env, sitemap membership, hreflang reciprocity when published, JSON-LD and links | Every routing/content change |
| Security | Headers/CSP on production build, sanitized assets, dependency/secrets review; mocked server-input/Origin/limiter/provider failures | Every security boundary change |
| Performance | Build sizes/network budgets, Lighthouse defined profiles, frame/memory profiles; later field CWV | First rendered shell, each graphics/motion milestone |

Use Vitest for pure modules and Testing Library where interactive semantics need isolated tests. Playwright Chromium/Firefox/WebKit cover browser behavior on the actual production build. The local environment has working Chrome automation; future CI must install the exact browser revisions matching the pinned Playwright version. An installed Firefox/Safari app does not establish Playwright support. Real iOS/Android touch and GPU behavior require device checks in addition to emulation.

## Critical scenarios

1. Visit every real route directly and through global links; compare Arabic content meaning/source, phone/email/map/social destinations and footer/legal availability. Do not submit live forms in automated discovery. Future preview sends use mocks/test recipients only.
2. Rail links move to the right section with header offset; passive scrolling updates current state; direct hashes/back navigation work; mobile disclosure does not obstruct content. With reduced motion, navigation stays functional without animation.
3. Menu opens/closes by keyboard and touch, Escape restores focus, background/modal state is correct, resize/navigation cleans up listeners and scroll locks.
4. Disable JavaScript or block WebGL chunks: title, service text, contact links and navigation remain useful. Simulate WebGL creation failure, context loss, network failure, reduced motion and low-quality tiers; canvas failure must not produce a blank hero or page error.
5. Repeated navigation, viewport changes, background/foreground and scene mounts do not leak WebGL contexts, memory, event listeners or ScrollTriggers. Inspect browser console and unexpected failed requests; record allowlisted external noise explicitly rather than ignoring all errors.
6. All routes have one useful H1, exact approved metadata/canonical, valid schema and no invented properties; preview is noindex/protected; production is indexable. Test all URL_MIGRATION rows including encoded Arabic slugs and sitemap aliases, 404 behavior and absence of redirect chains.
7. If form implemented: server rejects invalid/oversized/cross-origin/rate-limited inputs, optional email works, Arabic survives, header injection fails, provider timeouts remain safe, responses/logs do not disclose confidential data. Tests use local or explicitly authorized preview only.

## Visual and performance method

Use fixed viewport/device scale, pinned browsers, deterministic date/data, loaded licensed fonts and a settled animation/static scene hook. Capture motion separately with short recordings/pose checks; do not use flaky moving pixels as screenshot baselines or disable motion in every behavior test. Review diffs manually before updating baselines; never bulk-accept unexplained changes. Restricted reference screenshots never become committed baselines; project-owned rendered screenshots may be committed after asset review.

Lighthouse: production build, fixed tool version, cold cache and documented throttling, median of three runs per mobile/desktop profile. Keep JSON/HTML reports as CI artifacts, not claims without measurements. Field p75 CWV is a separate post-release evidence source. Validate JSON-LD with parsers/schema tooling and appropriate Google validators without assuming rich-result eligibility. Broken-link crawler checks internal URLs locally/preview and throttles public external checks.

## Proposed GitHub Actions pipeline (later phase)

On PR: least-privilege checkout with pinned actions, supported LTS, `npm ci`, typecheck, lint, meaningful unit/component tests, production build. Start built application with preview/noindex env; run Playwright browser matrix, axe/SEO/header/link checks and reviewed visual baselines; upload failures/traces with short retention and no PII. Run production-bundle/secret checks and dependency advisory/licence review. Lighthouse may run on a stable runner as a dedicated job with budgets, with variance triaged rather than concealed.

Required checks gate merge; no deployment or push is authorized by this document. Scheduled dependency maintenance can be configured only after repository workflow approval; no automation was created. CI configuration should distinguish PR build verification from owner-approved preview and production releases; do not expose secrets to forked code. Phase 09 additionally requires rollback and production smoke checks.

## Evidence/reporting rules

Record build commit, commands, tool/browser versions, date, environment, actual results and unresolved failures in PROGRESS. Fix a failing relevant check and rerun affected scope; do not claim the full suite from a partial run. Low-impact documentation changes need link/structure/whitespace/sensitive-file checks, not invented application unit tests. Document manual-only and unavailable tests. Security, SEO, responsive design and accessibility apply throughout; Phase 08 is integrated verification, not their first implementation.
