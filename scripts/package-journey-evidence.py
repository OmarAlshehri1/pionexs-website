"""Package only original project captures and review documents, never reference captures."""
from pathlib import Path
import html
import json
import shutil
import zipfile

root = Path('artifacts/phase07b')
review = root / 'review'
review.mkdir(exist_ok=True)
manifest = json.loads((root / 'final/manifest.json').read_text())
entries = []
for group in ['before', 'concept-a', 'concept-b', 'pass-1', 'pass-2', 'pass-3', 'pass-4', 'pass-5']:
    for path in sorted((root / group).glob('*.png')):
        target = review / group / path.name
        target.parent.mkdir(exist_ok=True)
        shutil.copy2(path, target)
        entries.append((group, f'{group}/{path.name}', path.stem))
for item in manifest['files']:
    target = review / 'final' / item['name']
    target.parent.mkdir(exist_ok=True)
    shutil.copy2(root / 'final' / item['name'], target)
    entries.append(('final', f'final/{item["name"]}', item['label']))
for item in manifest['recordings']:
    shutil.copy2(root / 'final' / item['name'], review / 'final' / item['name'])
shutil.copy2(root / 'final/manifest.json', review / 'final/manifest.json')
for name in ['motion-profile.json','performance.json','pages-performance.json','collisions.json','collision-final.log','e2e-final-confirmed.log','development-tests-confirmed.log','check.log','build-final.log','audit.log']:
    if (root / name).exists():
        target=review/'validation'/name
        target.parent.mkdir(exist_ok=True)
        shutil.copy2(root/name,target)
for name in ['PHASE_07B_REVIEW.md','DESIGN_REFERENCE.md','ARCHITECTURE.md','PRODUCTION_APPROVAL_REGISTER.md']:
    source=Path('docs')/name
    if source.exists():
        target=review/'documents'/name
        target.parent.mkdir(exist_ok=True)
        shutil.copy2(source,target)
esc=html.escape
body=[]
for group in dict.fromkeys(item[0] for item in entries):
    body.append(f'<section id="{group}"><h2>{esc(group)}</h2><div class="grid">')
    for _,name,label in [item for item in entries if item[0]==group]:
        body.append(f'<figure><a href="{esc(name)}"><img loading="lazy" src="{esc(name)}" alt="{esc(label)}"></a><figcaption>{esc(label)}</figcaption></figure>')
    body.append('</div></section>')
recordings=''.join(f'<figure><video controls preload="metadata" src="final/{esc(item["name"])}"></video><figcaption>{esc(item["label"])}</figcaption></figure>' for item in manifest['recordings'])
(review/'index.html').write_text(f'''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PIONEXS Phase 07B visual review</title><style>body{{margin:0;background:#fff9f7;color:#224d3d;font:16px/1.6 system-ui}}main{{max-width:1400px;margin:auto;padding:40px 24px}}h1{{font-size:44px;font-weight:400}}h2{{margin-top:60px}}a{{color:inherit}}nav{{display:flex;flex-wrap:wrap;gap:16px}}.grid{{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:24px}}figure{{margin:0 0 32px}}img{{width:100%;height:360px;object-fit:contain;background:#224d3d}}video{{width:100%;max-height:780px;background:#224d3d}}figcaption{{padding:8px 0}}</style><main><h1>PIONEXS · Phase 07B</h1><p>Local owner visual review · 11 December 2026. Two rendered complete-home concepts; selected Forest atelier; five subsequent browser-reviewed refinement passes. Original geometry and champagne material. English, indexing, deployment and Phase 08 remain gated.</p><p><a href="documents/PHASE_07B_REVIEW.md">Detailed implementation, validation and limitations report</a></p><p>Full-page browser captures show the fixed scene at the capture scroll position. Section images, transition frames and recordings show its actual journey. Mobile uses simpler reserved document frames. This is software-browser evidence, not physical-device performance or complete WCAG conformance. No reference captures, private originals or source fonts are included.</p><nav><a href="#recordings">Slow forward/reverse tours</a>{''.join(f'<a href="#{esc(g)}">{esc(g)}</a>' for g in dict.fromkeys(item[0] for item in entries))}</nav><h2 id="recordings">Continuous sculpture journey</h2>{recordings}{''.join(body)}</main></html>''')
(review/'README.txt').write_text(f'PIONEXS PHASE 07B — LOCAL VISUAL REVIEW\nOpen index.html. {len(entries)} original browser screenshots and two slow forward/reverse homepage recordings.\nTwo alternative directions, five refinement passes, nine widths, individual sections, transitions, practice selections, process stages, secondary pages, reduced motion, no JavaScript, no WebGL and enlarged text.\nDetailed report and actual validation records in documents/ and validation/.\nNo owner visual approval, deployment or Phase 08 authorization is implied.\nBrowser: Chrome {manifest["browser"]}.\n')
archive = root / 'pionexs-phase07b-visual-review.zip'
with zipfile.ZipFile(archive,'w',zipfile.ZIP_DEFLATED) as zipped:
    for path in sorted(review.rglob('*')):
        if path.is_file():
            zipped.write(path,path.relative_to(review))
with zipfile.ZipFile(archive) as zipped:
    assert zipped.testzip() is None
    assert 'index.html' in zipped.namelist()
    assert len([n for n in zipped.namelist() if n.endswith('.webm')])==2
    assert not any('.discovery' in n or '/source/' in n for n in zipped.namelist())
print(json.dumps({'screenshots':len(entries),'recordings':len(manifest['recordings']),'files':len(zipped.namelist()),'archive':str(archive),'bytes':archive.stat().st_size},indent=2))
