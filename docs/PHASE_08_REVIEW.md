# Phase 08 — production engineering review

**Local engineering complete; owner technical and visual review pending. Phase 09 is not authorized.** Review date: 12 December 2026. Preview: <http://127.0.0.1:3100/>. Phase 07D and its visual package were completed before Phase 08; its visual acceptance remains unresolved.

Implemented a shared fail-closed publication policy, explicit route/content approvals, source-backed linked schema, Twitter metadata, generic Arabic recovery, tighter CSP/base/opener/optimizer controls, brand caching, CI checks and measured graphics preparation. Removed unused foundation/rail modules. Actual forced-colors inspection exposed invisible header graphics; system-ink styling corrects them without changing the normal palette or composition. No application dependency, verified copy, original geometry/material/font or live infrastructure changed.

An explicit parallel shader-precompile candidate passed functional tests but increased repeated mobile blocking time. It was rejected; candidate data is retained separately. The final renderer keeps the original demand-draw path, a task opportunity between preparation stages and resource/timing instrumentation. No audit-only graphics switch or user-agent detection was introduced.

## Lighthouse — actual results

Three independent local runs per page/mode before and after; Lighthouse 13.8.0, installed Chrome 159.0.8154.58 on this Mac. Default simulated mobile/desktop presets and fresh browser profiles; full settings, reports and warnings are saved. Driver caches and host scheduling remain sources of variability. Medians and ranges below are lab observations, not field or Saudi-network measurements.

| Page / mode        | Baseline P | Final P (range) |   A |  BP | Preview SEO | Isolated release SEO |
| ------------------ | ---------: | --------------: | --: | --: | ----------: | -------------------: |
| home / mobile      |         98 |      96 (96–97) | 100 | 100 |          66 |                  100 |
| home / desktop     |        100 |   100 (100–100) | 100 | 100 |          66 |                  100 |
| about / mobile     |         98 |      98 (97–98) | 100 | 100 |          66 |                  100 |
| about / desktop    |        100 |   100 (100–100) | 100 | 100 |          66 |                  100 |
| services / mobile  |         99 |      98 (95–98) | 100 | 100 |          66 |                  100 |
| services / desktop |        100 |   100 (100–100) | 100 | 100 |          66 |                  100 |
| contact / mobile   |         98 |      98 (98–98) | 100 | 100 |          66 |                  100 |
| contact / desktop  |        100 |   100 (100–100) | 100 | 100 |          66 |                  100 |
| terms / mobile     |         99 |      98 (98–98) | 100 | 100 |          66 |                  100 |
| terms / desktop    |        100 |   100 (100–100) | 100 | 100 |          66 |                  100 |
| privacy / mobile   |         99 |      98 (97–98) | 100 | 100 |          66 |                  100 |
| privacy / desktop  |        100 |   100 (100–100) | 100 | 100 |          66 |                  100 |

Mobile performance medians change from 98–99 to 96–98; desktop stays 100. Home TBT rises from 136.5ms to 197ms in these samples. The added reliability/SEO work has a measurable cost, and host variability prevents attributing every difference to one change. These results meet the requested local target but do not establish an overall speedup.

P = performance, A = automated accessibility, BP = best practices. The main preview remains intentionally noindex/nofollow with robots disallow and an empty sitemap. Its SEO score is reported unchanged, not “fixed” by weakening protection. The isolated loopback-only :3201 fixture proxies unchanged content/assets and replaces only publication directives/canonicals for the intended release contract; six SEO-only audits score 100. It is an unapproved fixture, not an indexable production build, release approval or performance score. Unit fixtures separately exercise positive/negative release gating.

The separate first cold baseline homepage mobile run scored 73 with ~1,806ms TBT; later repeated baseline median was 98. This driver/cache-sensitive cost is retained and must not be represented as an optimization win. One invalid NO_NAVSTART trace attempt produced no score; it was excluded and rerun with the same explicit Chrome executable as baseline. Valid results are not silently discarded.

## Timing, variability and payload

| Page / mode        | FCP ms |   LCP ms (range) | TBT before → after ms | Speed Index ms |     CLS | TTFB ms |
| ------------------ | -----: | ---------------: | --------------------: | -------------: | ------: | ------: |
| home / mobile      |    906 | 1998 (1993–2001) |         136.5 → 197.0 |           1307 | 0.00000 |       6 |
| home / desktop     |    248 |    442 (440–443) |            0.0 → 12.0 |            398 | 0.00000 |       5 |
| about / mobile     |    908 |    985 (982–989) |         141.5 → 170.0 |           1495 | 0.00000 |       5 |
| about / desktop    |    249 |    249 (248–249) |            3.0 → 12.5 |            449 | 0.00000 |       5 |
| services / mobile  |    906 |    983 (982–984) |         137.0 → 175.0 |           1276 | 0.00000 |       5 |
| services / desktop |    247 |    269 (268–276) |            1.0 → 12.0 |            408 | 0.00000 |       6 |
| contact / mobile   |    907 |    984 (983–986) |         152.5 → 157.5 |           1298 | 0.00000 |       5 |
| contact / desktop  |    248 |    270 (269–271) |            1.0 → 12.0 |            379 | 0.00000 |       4 |
| terms / mobile     |    905 |    905 (904–908) |         148.5 → 167.0 |           1592 | 0.00000 |       5 |
| terms / desktop    |    246 |    246 (246–247) |             0.0 → 0.0 |            470 | 0.00000 |       5 |
| privacy / mobile   |    906 |    906 (906–907) |         136.0 → 172.5 |           1620 | 0.00000 |       5 |
| privacy / desktop  |    248 |    248 (246–248) |             0.0 → 0.0 |            535 | 0.00000 |       5 |

LCP ≤2.5s, CLS ≤0.1 and field INP ≤200ms remain targets. LCP/CLS are navigation-window laboratory values; TBT is a laboratory responsiveness proxy, not measured field INP. Synthetic input event records use a 16ms observation threshold/browser quantization and are not a field INP distribution. No observed entry is not a zero-latency claim. Local loopback TTFB excludes internet/TLS/production geography. [Web Vitals measurement guidance](https://web.dev/articles/vitals-measurement-getting-started).

| Route    | Initial JS gzip-equivalent B | Deferred graphics B |  CSS B | Fonts decoded B | Image bodies B | Observed requests |
| -------- | ---------------------------: | ------------------: | -----: | --------------: | -------------: | ----------------: |
| home     |                      146,481 |             209,406 | 17,858 |          95,544 |         82,428 |                21 |
| about    |                      145,717 |             209,406 | 15,352 |          95,544 |         82,428 |                22 |
| services |                      145,717 |             209,406 | 15,352 |          95,544 |         82,428 |                22 |
| contact  |                      145,717 |             209,406 | 15,352 |          95,544 |         82,428 |                22 |
| terms    |                      145,717 |             209,406 | 15,352 |          95,544 |         82,428 |                22 |
| privacy  |                      145,717 |             209,406 | 15,352 |          95,544 |         82,428 |                22 |

Payload equivalents are gzip computations over decoded production response bodies, not field wire-byte or cache-miss guarantees. Lighthouse raw transfer totals and request records are available separately. Source-backed schema/recovery and safety controls have a real byte cost; there is no zero-cost SEO/security or blanket speedup claim. Fonts/images/original source assets remain unchanged.

## Graphics and interaction observations

One shared deferred renderer, one active context lease, adaptive DPR caps 1.5 desktop / 1.15 mobile (legal 1), same procedural geometry/champagne material and approved motion/light profiles. Profiles request desktop DPR 2 / mobile DPR 3 and record actual buffer sizes, triangles/calls, geometry/environment timings, shader-extension support, resource counts and approximate Chromium JS heap. Geometry/texture/program counts are not GPU VRAM bytes. A 390px touch profile is an emulation, not a physical phone.

| Route / width   | Frames / ~1,200ms | Task ms | Paused frames | Fully outside | Outside-sample frames |
| --------------- | ----------------: | ------: | ------------: | ------------- | --------------------: |
| home / 1440     |                28 |   60.19 |             0 | False         |                    37 |
| about / 1440    |                28 |   39.56 |             0 | True          |                     0 |
| services / 1440 |                29 |   55.74 |             0 | True          |                     0 |
| contact / 1440  |                29 |   50.98 |             0 | False         |                    26 |
| terms / 1440    |                 0 |   13.16 |             0 | True          |                     0 |
| privacy / 1440  |                 0 |   13.16 |             0 | True          |                     0 |
| home / 390      |                22 |   35.52 |             0 | True          |                     0 |
| about / 390     |                22 |   42.04 |             0 | True          |                     0 |
| services / 390  |                22 |   45.61 |             0 | True          |                     0 |
| contact / 390   |                22 |   43.86 |             0 | True          |                     0 |
| terms / 390     |                 0 |   13.42 |             0 | True          |                     0 |
| privacy / 390   |                 0 |   13.73 |             0 | True          |                     0 |

Every immediate pause and verified fully-outside window adds zero frames. Partly visible desktop Home/Contact footer samples are not offscreen claims. Legal demand-only scenes settle without ambient frames. Main-thread task time is not GPU time or a stable-FPS claim. Pending initialization/navigation, context loss, hidden/reduced-motion/save-data and cleanup checks pass independently. No physical-device FPS, battery, thermal or GPU-power result is claimed.

## SEO, security, migration and local search

Actual live inspection confirms six content pages, legacy sitemap aliases, source metadata/headings/schema defects and 301 canonical host redirects. Local implementation preserves exact routes/wording with one Arabic H1, unique metadata and nonce-authorized Organization/WebSite/page/breadcrumb/service graphs. No ratings, credentials, prices, registered entity form, office coordinates/hours or unapproved translations were invented. LegalService/location expansion remains gated. Local validation checks schema types, unique IDs, references, exact source services and safe serialization; external Google rich-result eligibility is not certified.

Qualitative Arabic research maps general Taif discovery to Home, identity to About, six specialist families to Services anchors and contact intent to Contact. No reliable volume/difficulty/rank/traffic data was obtained. Candidate content improvements require owner/legal review and were not published. A linked Google Maps place was discoverable; its NAP panel and GBP ownership were not verified. Contact/address/identity confirmation remains a release gate.

The 17-row URL mapping preserves six exact content paths, three sitemap aliases, three host variants, three slash variants and two control endpoints. Live sitemap aliases are 302; local existing compatibility redirects are one-hop 308. The media register lists 23 observed variants, not a complete licensed/historical inventory. Full backup/account export and rights/hosting disposition remain prerequisites; no arbitrary uploads or unknown paths were redirected to Home.

Actual six response-header records are in production-pages.json: nonce-based enforced CSP with base-uri none, strict-dynamic, no unsafe-inline/eval, style-src-attr none, frame/object restrictions, no-store, noindex, nosniff, DENY, strict-origin referrer, restricted permissions, COOP same-origin and DNS prefetch off. HSTS remains a verified-HTTPS/domain release gate. No authentication/form/database/remote server fetch was added. The old WordPress enquiry form is not migrated; owner acceptance of telephone/email replacement, or separate authorization for secure delivery, remains a release decision. Dependency audit reports zero known findings in the unchanged exact app lockfile; this is not a complete security guarantee.

## QA, visual findings and reliability

An intermediate Services audit scored 98 for accessibility because the shared selector jumped from H1 to H3. It now uses H2 on Services and H3 below Home’s H2, with class-based styling preserving appearance. Visible heading-sequence regressions cover all six pages; intermediate diagnostic reports remain distinct from the final results.

Final strict TypeScript, ESLint, formatting, 40 unit/component tests, reviewed asset/font hashes, production build, **330 production browser checks** and **six development checks** pass. Chromium, Firefox and WebKit cover actual six-page navigation/history, source/metadata/headers, encoded legal URLs, genuine 404s, all nine widths, zoom/reflow, contact actions, native service/menu controls, focus, motion/fallback, context lifecycle and new failure controls. Hosted CI has not run.

Normal viewport captures cover all six pages at the nine approved widths, plus short/intermediate/menu/selection/footer/focus/fallback states. Native browser 200%/400% zoom retains all six routes without horizontal overflow. Actual screenshots were opened for visual inspection; numeric suffixes remain grouped, header pause and pre-footer identity remain absent, and the 07D composition is preserved. Forced-colors inspection found and corrected invisible header graphics; Chromium/Firefox exercise the mode while WebKit records its capability limitation and native fallback. Automated results are not owner design approval.

No major creative redesign was undertaken. Long verified biographies/legal wording still require natural scrolling; subjective scale/direction remains for owner review. Manual VoiceOver/NVDA, representative physical devices, native-Arabic legal/editorial review and full WCAG conformance are not claimed. Generic Arabic error recovery is unit tested; no artificial production root exception or real client enquiry was sent.

## Delivery, approvals and phase boundary

The local CI workflow uses verified immutable official action SHAs, read-only permissions, exact installation/runtime, strict/build/audit/asset checks and all three production/development browser projects. YAML and pin/permission contracts were validated locally; no successful GitHub Actions run is claimed. No deployment job/secret, analytics or external profile integration was activated.

Production deployment/rollback is prepared as a runbook, not executed: verify owner acceptance, content/identity/contact/legal/rights/media approvals, complete historical URL/media mapping and backups, hosting/domain/TLS/cache behavior, physical/manual QA and an authorized staging rollback before any cutover. English activation requires actual localized routes/layout/metadata, translation approval and reciprocal published alternates; flipping a locale flag is insufficient.

All 41 pre-08 commits are preserved. Coherent local Phase 08 commits and the final count are recorded in Git history and the evidence index. No Phase 09, push, public/preview deployment, WordPress/DNS change, public indexing, tracking, English publication, purchase or external account modification occurred.

Curated archive: `artifacts/phase08/pionexs-phase08-engineering-review.zip`; offline index: `artifacts/phase08/review/index.html`. It includes this report, supporting audits, mappings, full repeated baseline/final Lighthouse reports, isolated SEO reports, selected original screenshots, sanitized test summaries, raw measurements and file hashes. Private discovery captures, original restricted assets and confidential/local paths are excluded.

Supporting documents: [audit](PHASE_08_AUDIT.md), [SEO](SEO_STRATEGY.md), [Arabic research/local SEO](ARABIC_SEARCH_RESEARCH.md), [security](SECURITY.md), [performance](PERFORMANCE.md), [accessibility](ACCESSIBILITY.md), [migration](URL_MIGRATION.md), [deployment/rollback](DEPLOYMENT_RUNBOOK.md), [portfolio draft](PORTFOLIO_CASE_STUDY.md), [owner approvals](PRODUCTION_APPROVAL_REGISTER.md).
