# Proposed application security architecture

No live security testing beyond ordinary public responses was performed. Phase 02 implemented/validated controls are recorded at the end; remaining controls below are future proposals requiring scope/hosting validation; no claim of complete security or legal compliance is made.

## Public response observations

Ordinary Chrome responses for about/services/contact/legal pages did not expose CSP, HSTS, X-Frame-Options, X-Content-Type-Options or Referrer-Policy in the captured headers. A Cloudflare private-state-token Permissions-Policy was present. A direct robots response had same-origin referrer policy and SAMEORIGIN framing. This variation is a limited endpoint/request snapshot, not proof of every production response or a vulnerability finding. Validate intentional headers on the rebuilt site rather than copying this baseline.

## Threat model and trust boundaries

Public read-mostly corporate pages expose browser rendering, shipped assets/dependencies, build pipeline, hosting and any future enquiry endpoint. Key risks: malicious third-party assets/SVG or content injection, dependency/build compromise, secret leakage, preview indexing, clickjacking, form spam/email injection and disclosure of sensitive legal/medical enquiries. Browser input, third-party responses and deployment configuration are separate trust boundaries. Avoid authentication, uploads, databases, external scripts and remote content fetching unless approved requirements justify them.

## Headers and CSP

| Control     | Proposed policy and validation                                                                                                                       |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| MIME        | `X-Content-Type-Options: nosniff`; verify correct CSS/JS/font/image MIME values                                                                      |
| Referrer    | `strict-origin-when-cross-origin`; consider stricter contact-page policy after external-link needs review                                            |
| Permissions | Disable camera, microphone, geolocation, payment by default; allow nothing not used. Test actual browser support and mapping needs                   |
| Framing     | CSP `frame-ancestors 'none'` and compatible `X-Frame-Options: DENY` unless an approved embed use case exists                                         |
| HSTS        | Only after HTTPS/certificates and host/subdomain inventory are verified. Start conservative max-age; do not enable includeSubDomains/preload blindly |
| CSP         | Start report-only on realistic production preview; resolve expected violations, then enforce and retain monitoring                                   |

Candidate CSP baseline, **not a drop-in configuration**:

```text
default-src 'self'; base-uri 'self'; object-src 'none';
frame-ancestors 'none'; form-action 'self';
script-src 'self' <validated Next inline-script mechanism>;
style-src 'self' <validated style handling>;
img-src 'self' data:; font-src 'self'; connect-src 'self';
frame-src 'none'; worker-src 'self';
```

Next hydration/RSC inline scripts need validated authorization. Nonce-based CSP requires a fresh cryptographic nonce per request, passed through the framework correctly, and generally dynamic rendering; it must not be cached and reused as a site-wide static nonce. Prefer static server-rendered marketing output when a supported, validated hash/integrity solution is viable. Do not assume experimental integrity support solves all inline chunks. Foundation must run a small production-build CSP compatibility evaluation before selecting static/hash versus dynamic/nonce behavior. Record caching/performance tradeoff explicitly. Never deploy the placeholder policy text above.

GSAP/React may apply inline styles; validate `style-src`/`style-src-attr` separately. If narrowly allowing style attributes is required, document why without allowing arbitrary scripts. Production must not add script `unsafe-eval` merely for dev tooling. WebGL itself does not require remote scripts, eval or WebGPU permission. Permit `blob:` for workers/images only if the measured approved implementation actually needs it. Self-host licensed textures/fonts; a click-to-open map link avoids broad frame permissions. If a map iframe is retained, allow only the required map origin and privacy-review loading behavior. Avoid COEP/COOP unless an actual feature needs isolation; they can break external assets/windows.

Deliver CSP reports to an approved low-volume endpoint/service only if monitoring is needed; rate-limit, redact URLs/PII and set retention. Do not invent a backend just to collect reports. No reporting service is connected now.

## Injection, assets and external links

React escapes text; keep content typed and static. Avoid raw HTML/dangerouslySetInnerHTML. If future rich text is required, sanitize with a reviewed allowlist at ingestion and escape for the output context. Safely serialize JSON-LD, including `<` escaping. Only allow reviewed URL protocols/hosts; never interpolate user data into scripts/CSS/email headers. Use `rel="noopener noreferrer"` for new-tab external links as appropriate, and do not treat user-submitted URLs as trusted redirects.

Treat SVG as code: review/sanitize out scripts, event handlers, foreignObject, external references and embedded files; prefer safe static optimized symbol assets. Never serve untrusted uploads as SVG. Restrict Next image remote patterns to exact approved paths/hosts; no unrestricted image proxy or user-selected server fetch URLs. Inspect derivative assets and strip unnecessary metadata. No private source documents or original identity books in public assets.

## Verified need: contact form planning

The live contact page has an enquiry form; future preservation is justified, but implementation is outside Phase 01 and homepage-only work need not introduce an endpoint early. Proposed bounds: name 1–100 characters, phone 7–25 with international normalization and an explicit Saudi-friendly input, optional email ≤254, message 1–3000, total body ≤16KiB. Validate server-side regardless of client labels; support Arabic Unicode without destructive stripping. Reject unknown fields, invalid content types, oversized bodies and header/control-character injection.

Use same-origin submission. Framework server actions' Origin/Host checks must be understood and tested; for custom endpoints validate Origin against an exact allowlist, reject cross-site requests and use a CSRF token when cookie/session-based trust requires it. SameSite cookies alone are not a full CSRF strategy. No wildcard CORS. Use a honeypot/timing checks as supplementary signals, request-size limits and a bounded durable rate limiter at the edge/provider; do not rely on process-memory limits in serverless. Proposed starting policy: 5 attempts/15 min per privacy-preserving IP key plus a global circuit breaker, tuned for shared networks and abuse evidence.

Deliver through an approved transactional provider using a fixed verified From and recipient; validated email may become Reply-To, never arbitrary headers. Apply provider timeouts/retry limits and avoid duplicate sends. Return generic success/failure with accessible status, not delivery internals. A bot challenge is an escalation only if needed, with accessible alternative and privacy review. No actual messages sent during audit.

Collect only necessary enquiry data; discourage submitting detailed medical records or confidential case attachments. No uploads planned. Define recipient access, storage/retention/deletion, provider location/subprocessors and incident contact with owner before production. Do not log message bodies, raw medical details or contact values. Confirm applicable Saudi privacy obligations with qualified owner/legal review using current official sources before asserting compliance; discovery makes no legal conclusion.

## Supply chain, secrets and release

Commit exact lockfile, use `npm ci`, review new dependencies and scripts, maintain licence inventory and monitor advisories/Dependabot. Triage exploitability and patch supported releases rather than blindly applying breaking audit fixes. Never claim clean dependency results before installation/audit. Keep secret env vars server-only, never in `NEXT_PUBLIC_*`; `.env.example` has names and dummy values only. Inspect built bundles/maps/artifacts for accidental secrets; rotate any disclosed credential instead of merely deleting it.

CI uses least privileges, reviewed actions pinned to immutable SHAs, no production secrets for untrusted PR code, separate preview/production environments and protected release approval. Validate deployment env schema; fail production builds/releases when canonical origin/noindex settings are wrong. Use immutable artifacts and a rollback plan. Do not change DNS or enable HSTS preload during discovery.

## Verification plan

Inspect production-preview and final production response headers on HTML/assets/404s and HTTPS redirects, not just development responses. Browser-test hydration, WebGL, styles, fonts and form under enforced CSP; inspect console and report-only findings first. Test cross-origin form rejection, server validation/length/rate limits, email-header injection and safe provider failure against local/preview mocks only. Audit dependencies/lockfile, review secrets and sanitized SVGs, and check that preview is protected/noindex. Record residual risk and accepted exceptions; do not probe the live WordPress site.

Sources: [Next CSP guidance](https://nextjs.org/docs/app/guides/content-security-policy), [OWASP HTTP headers](https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html), [OWASP cheat sheets](https://owasp.org/projects/cheat-sheet-series).

## Phase 02 implemented and verified

- HTTP baseline in src/lib/security/headers.ts / next.config.ts: nosniff, DENY, strict-origin-when-cross-origin, disabled camera/microphone/geolocation/payment. No HSTS before HTTPS/domain verification; no powered-by header.
- Proxy generates a fresh 24-byte cryptographic random nonce on every matched document request, overwrites inbound nonce/CSP headers and passes CSP to Next for SSR/hydration. Dynamic connection() rendering plus no-store prevents reusing cached nonces. Enforced production CSP has neither script unsafe-inline nor unsafe-eval, no remote sources, no frames/objects, and no style attributes. Development uses the same narrow policy report-only; eval/overlay style reports are expected tooling observations, not a reason to broaden production policy. No report collection endpoint was added.
- Production browser tests verify fresh nonces/SSR script authorization and block a parser-inserted unnonced script in Chromium, Firefox and WebKit. A preliminary test used DevTools script evaluation, which is a trusted automation context and not a valid parser-injection test; it was corrected before acceptance. Root browser error checks pass independently. Future GSAP/WebGL styling/assets/workers must be revalidated against CSP; no speculative blob/eval exceptions are enabled.
- .env files, keys, local runtime and reports are excluded; .env.example contains no secrets. Validated origin/stage model rejects insecure deployment origins, credentials and accidental noncanonical production domain. No contact endpoint/provider/secrets were introduced.
- SVG/brand/font hashes checked against provenance, static vector construct allowlist checks, exact remote image restrictions (none currently), safe HTTPS external URL handling and safe JSON-LD serialization. Only explicit licensed font exceptions are tracked.
- Reproducible npm ci succeeded under pinned Node/npm. Final npm audit: zero info/low/moderate/high/critical findings in the resolved graph on 11 December 2026. The initial temporary SVGO selector-parser chain reported three moderate affected packages and was removed after use; no forced downgrade/upgrade or incompatible peer override was accepted. ESLint uses supported direct plugins instead of a deprecated major. npm warns that optional fsevents install scripts are not approved; they were not approved or needed for the successful build/test run.
- CI is least privilege, immutable action pins, no persistent checkout credentials and no deployment secrets; workflow syntax and local commands validated. GitHub-hosted execution has not occurred.

Controls and tests establish this foundation's observed behavior only, not complete security. Hosting headers/caching, HSTS, future form abuse/retention/provider controls and asset permissions remain release-stage checks.

## Phase 03 regression verification

Enforced production CSP, cryptographic request nonces, dynamic SSR/no-store, baseline headers and preview noindex are unchanged. CSS-only entrances, native disclosure and IntersectionObserver require no unsafe-inline/eval, style-attribute, remote-asset or worker exception. All three engines pass production error/header/nonce/parser-injection tests and no-JS opening access. Development stays report-only; typography specimen remains production 404. Dependency graph unchanged; audit zero findings. No HSTS/deploy/provider introduced. Phase 04 must separately verify canvas/assets/workers against the current policy rather than silently broadening it.

## Phase 04 enforced-policy validation

Production policy/header/proxy files are unchanged. All graphics/geometry/environment code and source SVG are locally controlled; no worker, blob, remote image/font/environment or eval permission added. Three's actual instance setSize is wrapped to avoid canvas style attributes; R3F uses direct createRoot rather than Canvas helper wrappers. Normal initialized scenes pass console/page-error and CSP-violation assertions in Chromium, Firefox and WebKit. Parser-inserted unnonced script blocking/fresh nonce/SSR/no-store/header regressions remain passing. Deferred-chunk failure is caught; context loss releases resources and restores SVG. Blocked-resource tests intentionally produce network failures and are distinguished from normal-console checks.

Final graph clean-installed from exact lockfile; npm ls resolves; audit zero findings. Three/Fiber MIT, type-only package and runtime/transitive notices recorded in licenses/webgl. Development comparison route is production 404. Preview noindex/robots/sitemap/metadata guards remain enforced. These tests are local observations, not a complete production security audit or hosting approval.

## Phase 05 implemented evidence — 11 December 2026

Production CSP/proxy/security headers remain unchanged. Final 129 production checks include fresh nonce/no-store/noindex and parser-inserted unnonced-script blocking; a separate full-page scroll smoke in Chromium/Firefox/WebKit reports no console errors or CSP violations. VelonWeb is an ordinary owner-authorized external anchor, target=_blank with rel=noopener noreferrer; it adds no network allowlist. Mailto formatting is corrected without changing the published address. No forms, analytics, new dependencies or remote assets. Evidence-only crop styles carry the existing request nonce; product policy is not weakened. npm audit reports zero vulnerabilities for the unchanged lockfile.

## Phase 06 implemented evidence — 11 December 2026

Policy/proxy/header code is unchanged. Native animation effects require no style attributes, unsafe script/style exception, worker/blob or new remote origin. Production tests verify nonce/no-store/parser injection/header/noindex regressions, normal console behavior, simulated animation failure and motion while scrolling. Profiling finds zero product-main style attributes. All graphics/echo assets remain existing same-origin reviewed files; no library/package change. Audit: zero vulnerabilities. Guarded motion comparisons return 404 in production; standalone ignored evidence gallery CSS/posters are unrelated to product CSP. See [PHASE_06_REVIEW.md](PHASE_06_REVIEW.md); no complete production security claim.

## Phase 07 complete-site regression

Production checks across all six pages verify nonce-authorized CSP, security headers, uncached/noindex preview documents, safe external links, no console/CSP errors in tested states, true 404s and enforced draft/publication boundaries. Existing parser-injection tests remain distinct from browser evaluation. No CSP exception, backend/API/form, remote embed/tracker, dependency or lockfile change. Audit reports zero vulnerabilities; brand/font integrity checks pass. Local offline translation HTML is escaped text/CSS outside public assets and is never an English application route. Full results and limits: [Phase 07 review](PHASE_07_REVIEW.md). No penetration test or release authorization is claimed.

## Phase 07C rendering/control regression

No proxy/header/publication-policy, dependency/lockfile, remote-origin or asset permission change. Autonomous motion uses functions/timers and native animation effects rather than string evaluation or inline style attributes. The pause preference is one optional sessionStorage boolean; no network, account or backend flow is added. Scene cleanup includes ambient timers and preference subscriptions. The existing guarded development review accepts only explicit known light/idle choices and remains a production 404. Production nonce/CSP/parser-injection/no-store/header/noindex/route guards are retained in the three-engine suite. Actual results and software/manual limits: [Phase 07C review](PHASE_07C_REVIEW.md). Local testing is not a production security audit or release authorization.

## Phase 08 scoped production audit — 12 December 2026

Scope: Arabic public information pages and decorative graphics; no authentication, database, enquiry endpoint, uploads, remote server fetch, payments or analytics. Contact is native telephone/email/external-map navigation. No real enquiry/client information was transmitted. Live WordPress inspection was read-only and is **not** a security test of WordPress.

| Threat/control        | Finding and action                                                                                                                                                                      | Evidence / limit                                                                                                                                     |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| XSS / script data     | Source text stays React-escaped; JSON-LD escapes `<` and Unicode separators and uses the request nonce. No user HTML parser or arbitrary script execution.                              | Unit payload round-trip and existing parser-inserted unnonced-script blocking, all engines. Trusted automation evaluation is not injection evidence. |
| Base URI / redirects  | Changed base-uri self→none; no product base element needed. External URLs reject executable protocols and credentials. Query `next=` has no redirect behavior.                          | Parser-inserted base test, HTTP query/header tests, URL unit tests.                                                                                  |
| CSRF / injections     | No state-changing application endpoint, server action, database query, form delivery or file upload.                                                                                    | No unnecessary auth/CSRF/database framework added. Reassess if such a feature is authorized.                                                         |
| SSRF                  | Only decorative same-origin browser SVG fetch. No application-controlled remote server fetch. Image remote patterns empty; local optimizer restricted to reviewed wordmark.             | Actual optimizer rejects external and draft-content URLs. Live inspection/audit tools are separate local utilities.                                  |
| Frames / cross-origin | DENY plus CSP frame-ancestors none; new COOP same-origin and DNS prefetch off.                                                                                                          | Actual six response headers recorded. No COEP/SharedArrayBuffer requirement; no broad isolation changes that would break external integrations.      |
| Cache / nonce         | Per-request nonce, dynamic SSR and document no-store retained. Framework hashed assets immutable; mutable brand filenames one-hour cache + stale revalidation.                          | Fresh nonce/cache tests and actual headers. Hosting/CDN must preserve document policy; brand updates need purge/version handling.                    |
| Secrets / errors      | No browser-exposed secret variables or backend credentials. Added generic segment/root recovery with native reload navigation and stable Next retry API.                                | Recovery unit test; exact exception messages/stacks never rendered by authored UI. No actual production root exception was injected.                 |
| Source maps / debug   | Explicit productionBrowserSourceMaps false; dev specimens unavailable in production.                                                                                                    | Browser requests confirm map 404 and dev-route 404. Server build files are not a public asset directory.                                             |
| Assets                | Original SVG/font provenance/hash checks retained; no remote scripts, stock, CDN, model/HDR or new CSP source.                                                                          | Existing asset scanner and browser CSP/no-error tests. Original copyrighted/private files remain excluded.                                           |
| Release safety        | Indexing requires reviewed code flag, exact production origin/stage and individual route/content approvals; Vercel preview mismatch fails.                                              | Unit positive/negative fixtures and actual noindex/robots/sitemap tests. robots.txt is crawler guidance, never an access-control mechanism.          |
| Supply chain / CI     | Exact npm ci with unchanged application lockfile; zero audit findings at inspection. Actions use verified immutable SHAs, read-only permissions and no persistent checkout credentials. | Local checks and official remote-tag verification. No hosted Actions execution claimed; audit is a time-specific known-advisory view.                |

Actual response records: `artifacts/phase08/production-pages.json`. CSP retains strict-dynamic/nonces, style-src-attr none, same-origin fonts/connect/workers and no frames/objects. No unsafe-inline/eval/blob/remote exception. HSTS remains absent on local HTTP and gated on verified production HTTPS, host variants and subdomain readiness. Do not preload/includeSubDomains blindly. No external CSP collector, logging service or tracking endpoint was connected. OWASP review references: [ASVS 5.0](https://asvs.owasp.org/), [CSP cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html).

This review is not a penetration test, ASVS certification, complete security guarantee or release approval. Rate/traffic controls, TLS/HSTS, CDN behavior, hosting access/log retention and future data-processing features remain deployment/operator concerns with an explicit release checklist.

## Final bilingual routing and asset boundary

The proxy derives and overwrites locale from the original URL. It preserves the nonce request header on internal recovery rewrites and keeps HTML private/no-store and noindex until the publication contract approves a path. Unavailable production English and unknown single Arabic slugs use a genuinely unmatched internal path to obtain native 404 status and server-rendered recovery, avoiding the installed framework's page-thrown hydration fallback. English entries retain independent server approval checks. System metadata and legacy sitemap redirects are preserved. No locale cookie, URL indexing toggle, tracking or new form is introduced.

Optimized hero media use the same public one-hour cache/stale revalidation policy as approved brand derivatives and bypass nonce HTML processing. Font files remain content-hashed Next static resources. All three hero derivatives and six official font binaries are hash-checked; original/private assets remain excluded. Native picture markup avoids forbidden generated inline styles, and WAAPI pose updates preserve the enforced CSP. Full security/browser checks and scoped repository/dependency evidence are recorded in the final review; no penetration-test guarantee is claimed.
