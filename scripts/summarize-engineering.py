"""Build the review from recorded evidence; fail rather than invent missing results."""
import json
import re
import statistics
from pathlib import Path

root = Path(__file__).resolve().parents[1]
base = root / 'artifacts/phase08'
def read(path):
    return json.loads(path.read_text())
baseline = read(base / 'lighthouse/baseline/summary.json')
final = read(base / 'lighthouse/final/summary.json')
fixture = read(base / 'lighthouse/release-fixture/summary.json')
assert len(baseline) == len(final) == 36 and len(fixture) == 6
assert all(r['lighthouseVersion'] == '13.8.0' for r in baseline + final + fixture)
for rows in [baseline, final]:
    assert all('Chrome/159.0.0.0' in r['browser'] for r in rows)  # Reduced UA; full binary version is recorded in graphics profiles.
assert {r['browser'] for r in baseline} == {r['browser'] for r in final}
results = []
metric_keys = ['first-contentful-paint', 'largest-contentful-paint', 'speed-index', 'total-blocking-time', 'cumulative-layout-shift', 'server-response-time', 'total-byte-weight']
for page in ['home', 'about', 'services', 'contact', 'terms', 'privacy']:
    for mode in ['mobile', 'desktop']:
        before = [r for r in baseline if r['id'] == page and r['mode'] == mode]
        after = [r for r in final if r['id'] == page and r['mode'] == mode]
        assert len(before) == len(after) == 3
        results.append({'page': page, 'mode': mode,
            'beforePerformanceMedian': statistics.median(r['scores']['performance'] for r in before),
            'scores': {key: {'median': statistics.median(r['scores'][key] for r in after), 'min': min(r['scores'][key] for r in after), 'max': max(r['scores'][key] for r in after)} for key in after[0]['scores']},
            'metrics': {key: {'beforeMedian': statistics.median(r['metrics'][key] for r in before), 'median': statistics.median(r['metrics'][key] for r in after), 'min': min(r['metrics'][key] for r in after), 'max': max(r['metrics'][key] for r in after)} for key in metric_keys},
            'isolatedReleaseSeo': next(r['scores']['seo'] for r in fixture if r['id'] == page),
            'representativeReport': sorted(after, key=lambda r: r['scores']['performance'])[1]['run']})
profiles = read(base / 'route-profiles.json')
assert len(profiles['results']) == 12
assert all(r['paused']['frames'] == 0 for r in profiles['results'])
assert all(r['offscreen']['frames'] == 0 for r in profiles['results'] if r['offscreen']['fullyOutside'])
resources = read(base / 'pages-performance.json')
interactions = read(base / 'synthetic-interactions.json')
assert len(resources) == 6 and len(interactions['rows']) == 12
browser_log = (base / 'browser-final.log').read_text()
assert re.search(r'330 passed', browser_log), 'Final browser run is incomplete or failed'
assert '40 passed (40)' in (base / 'check.log').read_text()
assert '6 passed' in (base / 'development.log').read_text()
assert 'Finalizing page optimization' in (base / 'build.log').read_text()
zoom = read(base / 'zoom/results.json')['results']
assert len(zoom) == 12 and all(r['scrollWidth'] <= r['clientWidth'] for r in zoom)
assert read(base / 'dependency-audit.json')['metadata']['vulnerabilities']['total'] == 0
summary = {'date':'2026-12-12','lighthouse':results,'graphics':profiles,'resources':resources,'interactions':interactions,
 'validation':{'unitTests':40,'productionBrowserTests':330,'developmentBrowserTests':6,'strictChecks':True,'productionBuild':True,'dependencyVulnerabilities':0,'forcedColors':'Chromium/Firefox forced-colors; WebKit capability limitation and keyboard fallback recorded','nativeZoom':'200% and 400% across all six routes; zero horizontal overflows'},
 'limits':['Local lab, not field CWV/INP','No physical-phone or power/thermal/GPU-timing measurement','No manual VoiceOver/NVDA or full WCAG certification','No hosted CI/deployment/rollback execution','Owner content/business/visual/release approvals remain pending']}
(base / 'engineering-summary.json').write_text(json.dumps(summary,ensure_ascii=False,indent=2))
lines = ['# Phase 08 — production engineering review','',
'**Local engineering complete; owner technical and visual review pending. Phase 09 is not authorized.** Review date: 12 December 2026. Preview: <http://127.0.0.1:3100/>. Phase 07D and its visual package were completed before Phase 08; its visual acceptance remains unresolved.','',
'Implemented a shared fail-closed publication policy, explicit route/content approvals, source-backed linked schema, Twitter metadata, generic Arabic recovery, tighter CSP/base/opener/optimizer controls, brand caching, CI checks and measured graphics preparation. Removed unused foundation/rail modules. Actual forced-colors inspection exposed invisible header graphics; system-ink styling corrects them without changing the normal palette or composition. No application dependency, verified copy, original geometry/material/font or live infrastructure changed.','',
'An explicit parallel shader-precompile candidate passed functional tests but increased repeated mobile blocking time. It was rejected; candidate data is retained separately. The final renderer keeps the original demand-draw path, a task opportunity between preparation stages and resource/timing instrumentation. No audit-only graphics switch or user-agent detection was introduced.','',
'## Lighthouse — actual results','',
'Three independent local runs per page/mode before and after; Lighthouse 13.8.0, installed Chrome 159.0.8154.58 on this Mac. Default simulated mobile/desktop presets and fresh browser profiles; full settings, reports and warnings are saved. Driver caches and host scheduling remain sources of variability. Medians and ranges below are lab observations, not field or Saudi-network measurements.','',
'| Page / mode | Baseline P | Final P (range) | A | BP | Preview SEO | Isolated release SEO |',
'| --- | ---: | ---: | ---: | ---: | ---: | ---: |']
for r in results:
    s = r['scores']; p = s['performance']
    lines.append(f"| {r['page']} / {r['mode']} | {r['beforePerformanceMedian']} | {p['median']} ({p['min']}–{p['max']}) | {s['accessibility']['median']} | {s['best-practices']['median']} | {s['seo']['median']} | {r['isolatedReleaseSeo']} |")
lines += ['',
'Mobile performance medians change from 98–99 to 96–98; desktop stays 100. Home TBT rises from 136.5ms to 197ms in these samples. The added reliability/SEO work has a measurable cost, and host variability prevents attributing every difference to one change. These results meet the requested local target but do not establish an overall speedup.','',
'P = performance, A = automated accessibility, BP = best practices. The main preview remains intentionally noindex/nofollow with robots disallow and an empty sitemap. Its SEO score is reported unchanged, not “fixed” by weakening protection. The isolated loopback-only :3201 fixture proxies unchanged content/assets and replaces only publication directives/canonicals for the intended release contract; six SEO-only audits score 100. It is an unapproved fixture, not an indexable production build, release approval or performance score. Unit fixtures separately exercise positive/negative release gating.','',
'The separate first cold baseline homepage mobile run scored 73 with ~1,806ms TBT; later repeated baseline median was 98. This driver/cache-sensitive cost is retained and must not be represented as an optimization win. One invalid NO_NAVSTART trace attempt produced no score; it was excluded and rerun with the same explicit Chrome executable as baseline. Valid results are not silently discarded.','',
'## Timing, variability and payload','',
'| Page / mode | FCP ms | LCP ms (range) | TBT before → after ms | Speed Index ms | CLS | TTFB ms |',
'| --- | ---: | ---: | ---: | ---: | ---: | ---: |']
for r in results:
    m = r['metrics']; lcp = m['largest-contentful-paint']; tbt = m['total-blocking-time']
    lines.append(f"| {r['page']} / {r['mode']} | {m['first-contentful-paint']['median']:.0f} | {lcp['median']:.0f} ({lcp['min']:.0f}–{lcp['max']:.0f}) | {tbt['beforeMedian']:.1f} → {tbt['median']:.1f} | {m['speed-index']['median']:.0f} | {m['cumulative-layout-shift']['median']:.5f} | {m['server-response-time']['median']:.0f} |")
lines += ['',
'LCP ≤2.5s, CLS ≤0.1 and field INP ≤200ms remain targets. LCP/CLS are navigation-window laboratory values; TBT is a laboratory responsiveness proxy, not measured field INP. Synthetic input event records use a 16ms observation threshold/browser quantization and are not a field INP distribution. No observed entry is not a zero-latency claim. Local loopback TTFB excludes internet/TLS/production geography. [Web Vitals measurement guidance](https://web.dev/articles/vitals-measurement-getting-started).','',
'| Route | Initial JS gzip-equivalent B | Deferred graphics B | CSS B | Fonts decoded B | Image bodies B | Observed requests |',
'| --- | ---: | ---: | ---: | ---: | ---: | ---: |']
for r in resources:
    lines.append(f"| {r['page']} | {r['initialScriptGzip']:,} | {r['deferredScriptGzip']:,} | {r['cssGzip']:,} | {r['fontDecoded']:,} | {r['imagesDecoded']:,} | {r['requestCount']} |")
lines += ['',
'Payload equivalents are gzip computations over decoded production response bodies, not field wire-byte or cache-miss guarantees. Lighthouse raw transfer totals and request records are available separately. Source-backed schema/recovery and safety controls have a real byte cost; there is no zero-cost SEO/security or blanket speedup claim. Fonts/images/original source assets remain unchanged.','',
'## Graphics and interaction observations','',
'One shared deferred renderer, one active context lease, adaptive DPR caps 1.5 desktop / 1.15 mobile (legal 1), same procedural geometry/champagne material and approved motion/light profiles. Profiles request desktop DPR 2 / mobile DPR 3 and record actual buffer sizes, triangles/calls, geometry/environment timings, shader-extension support, resource counts and approximate Chromium JS heap. Geometry/texture/program counts are not GPU VRAM bytes. A 390px touch profile is an emulation, not a physical phone.','',
'| Route / width | Frames / ~1,200ms | Task ms | Paused frames | Fully outside | Outside-sample frames |',
'| --- | ---: | ---: | ---: | --- | ---: |']
for r in profiles['results']:
    lines.append(f"| {r['id']} / {r['viewport']['width']} | {r['active']['frames']} | {r['active']['taskMilliseconds']:.2f} | {r['paused']['frames']} | {r['offscreen']['fullyOutside']} | {r['offscreen']['frames']} |")
lines += ['',
'Every immediate pause and verified fully-outside window adds zero frames. Partly visible desktop Home/Contact footer samples are not offscreen claims. Legal demand-only scenes settle without ambient frames. Main-thread task time is not GPU time or a stable-FPS claim. Pending initialization/navigation, context loss, hidden/reduced-motion/save-data and cleanup checks pass independently. No physical-device FPS, battery, thermal or GPU-power result is claimed.','',
'## SEO, security, migration and local search','',
'Actual live inspection confirms six content pages, legacy sitemap aliases, source metadata/headings/schema defects and 301 canonical host redirects. Local implementation preserves exact routes/wording with one Arabic H1, unique metadata and nonce-authorized Organization/WebSite/page/breadcrumb/service graphs. No ratings, credentials, prices, registered entity form, office coordinates/hours or unapproved translations were invented. LegalService/location expansion remains gated. Local validation checks schema types, unique IDs, references, exact source services and safe serialization; external Google rich-result eligibility is not certified.','',
'Qualitative Arabic research maps general Taif discovery to Home, identity to About, six specialist families to Services anchors and contact intent to Contact. No reliable volume/difficulty/rank/traffic data was obtained. Candidate content improvements require owner/legal review and were not published. A linked Google Maps place was discoverable; its NAP panel and GBP ownership were not verified. Contact/address/identity confirmation remains a release gate.','',
'The 17-row URL mapping preserves six exact content paths, three sitemap aliases, three host variants, three slash variants and two control endpoints. Live sitemap aliases are 302; local existing compatibility redirects are one-hop 308. The media register lists 23 observed variants, not a complete licensed/historical inventory. Full backup/account export and rights/hosting disposition remain prerequisites; no arbitrary uploads or unknown paths were redirected to Home.','',
'Actual six response-header records are in production-pages.json: nonce-based enforced CSP with base-uri none, strict-dynamic, no unsafe-inline/eval, style-src-attr none, frame/object restrictions, no-store, noindex, nosniff, DENY, strict-origin referrer, restricted permissions, COOP same-origin and DNS prefetch off. HSTS remains a verified-HTTPS/domain release gate. No authentication/form/database/remote server fetch was added. The old WordPress enquiry form is not migrated; owner acceptance of telephone/email replacement, or separate authorization for secure delivery, remains a release decision. Dependency audit reports zero known findings in the unchanged exact app lockfile; this is not a complete security guarantee.','',
'## QA, visual findings and reliability','',
'An intermediate Services audit scored 98 for accessibility because the shared selector jumped from H1 to H3. It now uses H2 on Services and H3 below Home’s H2, with class-based styling preserving appearance. Visible heading-sequence regressions cover all six pages; intermediate diagnostic reports remain distinct from the final results.','',
'Final strict TypeScript, ESLint, formatting, 40 unit/component tests, reviewed asset/font hashes, production build, **330 production browser checks** and **six development checks** pass. Chromium, Firefox and WebKit cover actual six-page navigation/history, source/metadata/headers, encoded legal URLs, genuine 404s, all nine widths, zoom/reflow, contact actions, native service/menu controls, focus, motion/fallback, context lifecycle and new failure controls. Hosted CI has not run.','',
'Normal viewport captures cover all six pages at the nine approved widths, plus short/intermediate/menu/selection/footer/focus/fallback states. Native browser 200%/400% zoom retains all six routes without horizontal overflow. Actual screenshots were opened for visual inspection; numeric suffixes remain grouped, header pause and pre-footer identity remain absent, and the 07D composition is preserved. Forced-colors inspection found and corrected invisible header graphics; Chromium/Firefox exercise the mode while WebKit records its capability limitation and native fallback. Automated results are not owner design approval.','',
'No major creative redesign was undertaken. Long verified biographies/legal wording still require natural scrolling; subjective scale/direction remains for owner review. Manual VoiceOver/NVDA, representative physical devices, native-Arabic legal/editorial review and full WCAG conformance are not claimed. Generic Arabic error recovery is unit tested; no artificial production root exception or real client enquiry was sent.','',
'## Delivery, approvals and phase boundary','',
'The local CI workflow uses verified immutable official action SHAs, read-only permissions, exact installation/runtime, strict/build/audit/asset checks and all three production/development browser projects. YAML and pin/permission contracts were validated locally; no successful GitHub Actions run is claimed. No deployment job/secret, analytics or external profile integration was activated.','',
'Production deployment/rollback is prepared as a runbook, not executed: verify owner acceptance, content/identity/contact/legal/rights/media approvals, complete historical URL/media mapping and backups, hosting/domain/TLS/cache behavior, physical/manual QA and an authorized staging rollback before any cutover. English activation requires actual localized routes/layout/metadata, translation approval and reciprocal published alternates; flipping a locale flag is insufficient.','',
'All 41 pre-08 commits are preserved. Coherent local Phase 08 commits and the final count are recorded in Git history and the evidence index. No Phase 09, push, public/preview deployment, WordPress/DNS change, public indexing, tracking, English publication, purchase or external account modification occurred.','',
'Curated archive: `artifacts/phase08/pionexs-phase08-engineering-review.zip`; offline index: `artifacts/phase08/review/index.html`. It includes this report, supporting audits, mappings, full repeated baseline/final Lighthouse reports, isolated SEO reports, selected original screenshots, sanitized test summaries, raw measurements and file hashes. Private discovery captures, original restricted assets and confidential/local paths are excluded.','',
'Supporting documents: [audit](PHASE_08_AUDIT.md), [SEO](SEO_STRATEGY.md), [Arabic research/local SEO](ARABIC_SEARCH_RESEARCH.md), [security](SECURITY.md), [performance](PERFORMANCE.md), [accessibility](ACCESSIBILITY.md), [migration](URL_MIGRATION.md), [deployment/rollback](DEPLOYMENT_RUNBOOK.md), [portfolio draft](PORTFOLIO_CASE_STUDY.md), [owner approvals](PRODUCTION_APPROVAL_REGISTER.md).']
(root / 'docs/PHASE_08_REVIEW.md').write_text('\n'.join(lines)+'\n')
print('Generated final report from 36+36 repeated Lighthouse reports, six isolated SEO runs, 12 graphics profiles and verified test counts.')
