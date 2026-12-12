"""Curate owner review evidence; never include private discovery or working renders."""
from pathlib import Path
import hashlib
import html
import json
import re
import shutil
import zipfile

root = Path(__file__).resolve().parents[1]
base = root / 'artifacts/phase07d'
review = base / 'review'
if review.exists():
    shutil.rmtree(review)
review.mkdir()
register = (root / 'docs/PHASE_07D_VISUAL_REGISTER.md').read_text()
finals = set(re.findall(r'phase07d/final/([\w-]+\.png)', register))
for page in ['home', 'about', 'services', 'contact', 'terms', 'privacy']:
    for width in [1440, 390]:
        finals.add(f'{page}-{width}.png')
for section in ['about', 'approach', 'practice', 'process', 'contact']:
    for width in [1440, 390]:
        finals.add(f'home-{section}-{width}.png')
finals.update(['footer-390.png', 'about-founders-390.png', 'about-team-390.png',
               'about-alliances-390.png', 'contact-office-390.png',
               'services-choice-5-1440.png', 'services-choice-5-390.png',
               'fallback-no-javascript.png', 'fallback-no-webgl.png',
               'fallback-reduced-motion.png', 'menu-844-390.png', 'stress-1280-600.png'])
befores = set(re.findall(r'phase07d/before/([\w-]+\.png)', register))

def copy(source, target):
    dest = review / target
    dest.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(source, dest)

for name in sorted(finals):
    copy(base / 'final' / name, f'final/{name}')
for name in sorted(befores):
    copy(base / 'before' / name, f'before/{name}')
for name in ['practice-stacked.png', 'practice-compact-index.png']:
    copy(base / 'alternatives' / name, f'alternatives/{name}')
for name in ['statistics-200.png', 'statistics-400.png']:
    copy(base / 'zoom' / name, f'zoom/{name}')
for name in ['pages-performance.json', 'route-profiles.json', 'collisions.json', 'validation-summary.json', 'video-integrity.json']:
    copy(base / name, f'measurements/{name}')
copy(base / 'zoom/results.json', 'measurements/native-zoom.json')
for name in ['PHASE_07D_REVIEW.md', 'PHASE_07D_VISUAL_REGISTER.md']:
    body = (root / 'docs' / name).read_text().replace('../artifacts/phase07d/', '')
    (review / name).write_text(body)
tours = json.loads((base / 'tours/manifest.json').read_text())
for tour in tours['recordings']:
    assert 5 < tour['seconds'] < 180, tour
    copy(base / 'tours' / tour['name'], f'tours/{tour["name"]}')
copy(base / 'tours/manifest.json', 'tours/manifest.json')
parts = ['''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pionexs · Phase 07D visual review</title><style>body{font:17px/1.6 system-ui;margin:0;background:#fff9f7;color:#224d3d}main{max-width:1440px;margin:auto;padding:32px}a{color:inherit}img,video{max-width:100%;height:auto;border:1px solid #c9c9bc}figure{margin:24px 0 56px}figcaption{margin:8px 0}.pair{display:grid;grid-template-columns:1fr 1fr;gap:20px}.mobile img{width:390px}summary{cursor:pointer;padding:12px}h2{margin-top:64px}@media(max-width:700px){.pair{display:block}}</style><main><h1>Phase 07D · owner visual review</h1><p>12 December 2026. Local implementation; owner approval pending. Open images for original viewport pixels. No Phase 08 or publication approval.</p><p><a href="PHASE_07D_REVIEW.md">Report, validation and limits</a> · <a href="PHASE_07D_VISUAL_REGISTER.md">Visual defect register</a></p><h2>Start here: corrected statistics and process</h2>''']
for key in ['home-approach-1440.png', 'home-process-1440.png', 'home-about-1440.png', 'services-1440.png']:
    before = key if key in befores else 'services-1440.png'
    parts.append(f'<div class="pair"><figure><figcaption>Before · {before}</figcaption><a href="before/{before}"><img loading="lazy" src="before/{before}" alt="Before {before}"></a></figure><figure><figcaption>After · {key}</figcaption><a href="final/{key}"><img loading="lazy" src="final/{key}" alt="After {key}"></a></figure></div>')
parts.append('<h2>Walkthroughs · actual browser recordings</h2>')
for tour in tours['recordings']:
    name = html.escape(tour['name'])
    parts.append(f'<figure><figcaption>{html.escape(tour["label"])} · {tour["seconds"]:.1f}s</figcaption><video controls preload="metadata" src="tours/{name}"></video></figure>')
parts.append('<h2>All six pages · desktop and mobile</h2>')
for page in ['home', 'about', 'services', 'contact', 'terms', 'privacy']:
    parts.append(f'<h3>{page.title()}</h3><div class="pair">')
    for width in [1440, 390]:
        name = f'{page}-{width}.png'
        parts.append(f'<figure><a href="final/{name}"><img loading="lazy" src="final/{name}" alt="{page} {width}px"></a><figcaption>{width}px</figcaption></figure>')
    parts.append('</div>')
parts.append('<h2>Sections, interaction, focus and fallback</h2>')
for name in sorted(finals):
    if re.fullmatch(r'(home|about|services|contact|terms|privacy)-(1440|390)\.png', name):
        continue
    parts.append(f'<details><summary>{html.escape(name)}</summary><figure><a href="final/{name}"><img loading="lazy" src="final/{name}" alt="{html.escape(name)}"></a></figure></details>')
parts.append('<h2>Native browser zoom · statistics</h2>')
for level in [200, 400]:
    parts.append(f'<figure><figcaption>{level}% · tabs.setZoom verified</figcaption><img loading="lazy" src="zoom/statistics-{level}.png" alt="Statistics {level}% native browser zoom"></figure>')
parts.append('<h2>Rendered alternatives · exploration before final type corrections</h2>')
for name in ['practice-stacked.png', 'practice-compact-index.png']:
    parts.append(f'<details><summary>{name}</summary><img loading="lazy" src="alternatives/{name}" alt="Exploratory composition"></details>')
parts.append('<p>Automated checks and this inspection do not constitute owner visual approval. Physical phones, VoiceOver/NVDA, field CWV and full WCAG conformance are unverified. Exact measurement methods and retained production gates are in the report.</p></main></html>')
(review / 'index.html').write_text(''.join(parts))
manifest = {str(p.relative_to(review)): hashlib.sha256(p.read_bytes()).hexdigest()
            for p in sorted(review.rglob('*')) if p.is_file()}
(review / 'SHA256.json').write_text(json.dumps(manifest, indent=2))
archive = base / 'pionexs-phase07d-visual-review.zip'
with zipfile.ZipFile(archive, 'w', zipfile.ZIP_DEFLATED) as z:
    for p in sorted(review.rglob('*')):
        if p.is_file():
            z.write(p, Path('pionexs-phase07d-review') / p.relative_to(review))
with zipfile.ZipFile(archive) as z:
    assert z.testzip() is None
print(json.dumps({'finalPNGs': len(finals), 'beforePNGs': len(befores), 'videos': len(tours['recordings']), 'files': len(manifest) + 1, 'zipBytes': archive.stat().st_size}))
