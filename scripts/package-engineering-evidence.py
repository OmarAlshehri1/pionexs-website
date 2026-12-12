"""Curated, portable engineering evidence. Excludes private discovery/source assets."""
from pathlib import Path
import hashlib
import html
import json
import re
import shutil
import subprocess
import zipfile

root = Path(__file__).resolve().parents[1]
base = root / 'artifacts/phase08'
review = base / 'review'
summary = json.loads((base / 'engineering-summary.json').read_text())
history = subprocess.check_output(['git', 'log', '-4', '--format=%h %s'], cwd=root, text=True)
count = subprocess.check_output(['git', 'rev-list', '--count', 'HEAD'], cwd=root, text=True).strip()
(base / 'git-history.txt').write_text(f'Total genuine commits: {count}\n\n{history}')
if review.exists():
    shutil.rmtree(review)
review.mkdir()
def safe_text(text):
    text = text.replace(str(root), '<project>').replace(str(root).replace(' ', '%20'), '<project>')
    return re.sub(r'/(?:Users|var/folders)/[^\s\"<>]+', '[local-path]', text)
def copy(source, destination):
    target = review / destination
    target.parent.mkdir(parents=True, exist_ok=True)
    if source.suffix in ['.json', '.html', '.md', '.csv', '.log', '.txt', '.yml']:
        target.write_text(safe_text(source.read_text()))
    else:
        shutil.copy2(source, target)

docs = ['PHASE_08_REVIEW.md','PHASE_08_AUDIT.md','ARABIC_SEARCH_RESEARCH.md','SECURITY.md','SEO_STRATEGY.md','PERFORMANCE.md','ACCESSIBILITY.md','URL_MIGRATION.md','DEPLOYMENT_RUNBOOK.md','PORTFOLIO_CASE_STUDY.md','PRODUCTION_APPROVAL_REGISTER.md','PHASE_08_MIGRATION.csv','PHASE_08_MEDIA_MIGRATION.csv']
for name in docs:
    copy(root / 'docs' / name, f'reports/{name}')
for stage in ['baseline', 'final', 'release-fixture']:
    for p in sorted((base / 'lighthouse' / stage).glob('*')):
        if p.suffix in ['.html','.json']:
            copy(p, f'lighthouse/{stage}/{p.name}')
for name in ['home-mobile-1.html','home-mobile-1.json','home-desktop-1.html','home-desktop-1.json']:
    copy(base / 'lighthouse/first-cold-pass' / name, f'lighthouse/first-cold-pass/{name}')
for name in ['summary.json','home-mobile-2.html','home-mobile-2.json']:
    copy(base / 'lighthouse/candidate-parallel-compile' / name, f'lighthouse/rejected-precompile/{name}')
for name in ['summary.json','services-mobile-1.html','services-mobile-1.json']:
    copy(base / 'lighthouse/heading-order-review' / name, f'lighthouse/heading-order-review/{name}')
copy(base / 'lighthouse/runtime-errors.json', 'lighthouse/runtime-errors.json')
for name in ['engineering-summary.json','dependency-audit.json','production-pages.json','seo-inventory.json','live-redirects.json','repository-inventory.json','action-pins.json','route-profiles.json','pages-performance.json','synthetic-interactions.json','offline-validation.json']:
    copy(base / name, f'measurements/{name}')
copy(base / 'zoom/results.json','measurements/native-zoom.json')
for name in ['check.log','build.log','browser-final.log','development.log','workflow-validation.log','git-history.txt']:
    copy(base / name, f'validation/{name}')
selected = [f'{page}-{width}.png' for page in ['home','about','services','contact','terms','privacy'] for width in [1440,390]]
selected += ['home-approach-1440.png','home-approach-390.png','home-process-390.png','about-values-390.png','services-choice-5-390.png','footer-1440.png','footer-390.png','preference-1440.png','keyboard-practice-390.png','keyboard-return-1440.png','fallback-no-javascript.png','fallback-no-webgl.png','fallback-reduced-motion.png','stress-1280-600.png','menu-844-390.png','contact-office-1440.png']
for name in selected:
    copy(base / 'final' / name, f'screenshots/{name}')
copy(base / 'forced-colors.png','screenshots/forced-colors.png')
for level in [200,400]:
    copy(base / 'zoom' / f'statistics-{level}.png',f'screenshots/native-statistics-{level}.png')
# Make source Markdown links portable; historical documents stay identified in the repository.
for p in (review / 'reports').glob('*.md'):
    def link(match):
        label,target=match.groups()
        if target.startswith(('http:','https:','#')):
            return match.group()
        candidate=(p.parent/target.split('#')[0]).resolve()
        if candidate.is_file() and candidate.is_relative_to(review.resolve()):
            return match.group()
        return f'{label} (project reference)'
    p.write_text(re.sub(r'\[([^\]]+)\]\(([^)]+)\)',link,p.read_text()))
parts=['''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pionexs · Phase 08 engineering review</title><style>body{font:16px/1.6 system-ui;margin:0;background:#fff9f7;color:#224d3d}main{max-width:1320px;margin:auto;padding:32px}a{color:inherit}table{border-collapse:collapse;width:100%;margin:24px 0}th,td{padding:10px;text-align:left;border-bottom:1px solid #a9b9af}figure{margin:20px 0 48px}img{max-width:100%;height:auto;border:1px solid #c8c8bc}.pair{display:grid;grid-template-columns:1fr 1fr;gap:20px}.overflow{overflow:auto}summary{padding:12px;cursor:pointer}h2{margin-top:56px}@media(max-width:700px){.pair{display:block}main{padding:20px}}</style><main><h1>Phase 08 · engineering review</h1><p>12 December 2026. Local implementation and engineering evidence. Phase 07D visual approval and Phase 08 owner acceptance remain pending. No Phase 09 or deployment/publication authorization.</p><p><strong>40 unit/component · 330 production browser · 6 development checks pass. Zero known dependency-audit findings.</strong> These are scoped observations, not complete security/WCAG or field-performance guarantees.</p><p><a href="reports/PHASE_08_REVIEW.md">Full engineering report</a> · <a href="reports/PHASE_08_AUDIT.md">Repository audit</a> · <a href="reports/DEPLOYMENT_RUNBOOK.md">Release and rollback gates</a></p><h2>Lighthouse · three-run medians and ranges</h2><p>Same installed Chrome 159 / Lighthouse 13.8.0. Main preview stays noindex (SEO 66). The isolated loopback fixture tests SEO publication directives only (100); it is not an approved release. Open each representative HTML report or the complete repeated report list below.</p><div class="overflow"><table><thead><tr><th>Page / mode</th><th>Baseline P</th><th>Final P (range)</th><th>A</th><th>BP</th><th>Preview SEO</th><th>Fixture SEO</th><th>Report</th></tr></thead><tbody>''']
for row in summary['lighthouse']:
    scores=row['scores'];perf=scores['performance'];stem=f"{row['page']}-{row['mode']}-{row['representativeReport']}"
    parts.append(f"<tr><td>{row['page']} / {row['mode']}</td><td>{row['beforePerformanceMedian']}</td><td>{perf['median']} ({perf['min']}–{perf['max']})</td><td>{scores['accessibility']['median']}</td><td>{scores['best-practices']['median']}</td><td>{scores['seo']['median']}</td><td>{row['isolatedReleaseSeo']}</td><td><a href='lighthouse/final/{stem}.html'>HTML</a></td></tr>")
parts.append('''</tbody></table></div><p>The first cold homepage mobile score was 73 / ~1,806ms TBT, unlike later warm-driver runs. It remains included. Explicit shader precompilation was rejected after blocking-time regressions. No audit-specific scene disabling, hidden content or user-agent behavior.</p><h2>Complete Lighthouse records</h2>''')
for stage in ['final','baseline','release-fixture','first-cold-pass','rejected-precompile','heading-order-review']:
    parts.append(f'<details><summary>{stage}</summary><ul>')
    for p in sorted((review/'lighthouse'/stage).glob('*.html')):
        target=p.relative_to(review).as_posix();parts.append(f'<li><a href="{target}">{html.escape(p.stem)}</a> · <a href="{target[:-5]}.json">JSON</a></li>')
    parts.append('</ul></details>')
parts.append('<h2>Audits, mappings, readiness and limitations</h2><ul>')
for name in docs:
    parts.append(f'<li><a href="reports/{name}">{html.escape(name)}</a></li>')
parts.append('</ul><h2>Six pages · preserved 07D compositions</h2>')
for page in ['home','about','services','contact','terms','privacy']:
    parts.append(f'<h3>{page.title()}</h3><div class="pair">')
    for width in [1440,390]:
        name=f'{page}-{width}.png';parts.append(f'<figure><figcaption>{width}px · click for original viewport pixels</figcaption><a href="screenshots/{name}"><img loading="lazy" src="screenshots/{name}" alt="{page} {width}px"></a></figure>')
    parts.append('</div>')
parts.append('<h2>Statistics, focus, fallback and high contrast</h2>')
for p in sorted((review/'screenshots').glob('*.png')):
    if re.fullmatch(r'(home|about|services|contact|terms|privacy)-(1440|390)\.png',p.name):
        continue
    parts.append(f'<details><summary>{html.escape(p.name)}</summary><figure><a href="screenshots/{p.name}"><img loading="lazy" src="screenshots/{p.name}" alt="{html.escape(p.stem)}"></a></figure></details>')
parts.append('<h2>Raw measurements and sanitized validation</h2><ul>')
for folder in ['measurements','validation']:
    for p in sorted((review/folder).glob('*')):
        parts.append(f'<li><a href="{p.relative_to(review).as_posix()}">{folder}/{p.name}</a></li>')
parts.append('</ul><p>Physical phones, manual VoiceOver/NVDA, field INP/CWV, complete WCAG/security certification and hosted CI/deployment/rollback are unverified. Business/legal/content/contact/rights/media and release approvals remain pending. Original restricted assets, private discovery and local paths are excluded.</p></main></html>')
(review/'index.html').write_text(''.join(parts))
for p in review.rglob('*'):
    if p.is_file() and p.suffix in ['.html','.json','.md','.csv','.log','.txt']:
        assert '/Users/' not in p.read_text(),p
manifest={str(p.relative_to(review)):hashlib.sha256(p.read_bytes()).hexdigest() for p in sorted(review.rglob('*')) if p.is_file()}
(review/'SHA256.json').write_text(json.dumps(manifest,indent=2))
archive=base/'pionexs-phase08-engineering-review.zip'
with zipfile.ZipFile(archive,'w',zipfile.ZIP_DEFLATED) as z:
    for p in sorted(review.rglob('*')):
        if p.is_file():z.write(p,Path('pionexs-phase08-review')/p.relative_to(review))
with zipfile.ZipFile(archive) as z:
    assert z.testzip() is None
(base/f'{archive.name}.sha256').write_text(f'{hashlib.sha256(archive.read_bytes()).hexdigest()}  {archive.name}\n')
print(json.dumps({'files':len(manifest)+1,'screenshots':len(list((review/'screenshots').glob('*.png'))),'zipBytes':archive.stat().st_size}))
