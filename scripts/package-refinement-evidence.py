"""Package original local Phase 07C renders, comparisons and validation records."""
from pathlib import Path
import html
import json
import shutil
import zipfile
root=Path('artifacts/phase07c')
review=root/'review'
review.mkdir(exist_ok=True)
manifest=json.loads((root/'final/manifest.json').read_text())
entries=[]
for group in ['before','exploration']:
    for source in sorted((root/group).glob('*.png')):
        target=review/group/source.name
        target.parent.mkdir(exist_ok=True)
        shutil.copy2(source,target)
        entries.append((group,f'{group}/{source.name}',source.stem))
for item in manifest['files']:
    target=review/'final'/item['name']
    target.parent.mkdir(exist_ok=True)
    shutil.copy2(root/'final'/item['name'],target)
    entries.append(('final',f'final/{item["name"]}',item['label']))
recordings=[]
for item in manifest['recordings']:
    shutil.copy2(root/'final'/item['name'],review/'final'/item['name'])
    recordings.append((f'final/{item["name"]}',item['label']))
for stem in ['light-studio-motion-suspended','light-silk-motion-suspended','light-studio-motion-drift']:
    shutil.copy2(root/'exploration'/f'{stem}.webm',review/'exploration'/f'{stem}.webm')
    recordings.append((f'exploration/{stem}.webm',f'Alternative studio/motion comparison: {stem}'))
shutil.copy2(root/'final/manifest.json',review/'final/manifest.json')
for name in ['performance.json','pages-performance.json','refinement-profile.json','collisions.json','collision-final.log','e2e-final-confirmed.log','development-tests.log','check.log','build-final.log','audit.log','install.log']:
    source=root/name
    if source.exists():
        target=review/'validation'/name
        target.parent.mkdir(exist_ok=True)
        shutil.copy2(source,target)
for name in ['PHASE_07C_REVIEW.md','DESIGN_REFERENCE.md','ARCHITECTURE.md','PRODUCTION_APPROVAL_REGISTER.md']:
    target=review/'documents'/name
    target.parent.mkdir(exist_ok=True)
    shutil.copy2(Path('docs')/name,target)
esc=html.escape
sections=[]
for group in ['before','exploration','final']:
    items=[x for x in entries if x[0]==group]
    sections.append(f'<section id="{group}"><h2>{group}</h2><div class="grid">'+''.join(f'<figure><a href="{esc(path)}"><img loading="lazy" src="{esc(path)}" alt="{esc(label)}"></a><figcaption>{esc(label)}</figcaption></figure>' for _,path,label in items)+'</div></section>')
video=''.join(f'<figure><video controls preload="metadata" src="{esc(path)}"></video><figcaption>{esc(label)}</figcaption></figure>' for path,label in recordings)
(review/'index.html').write_text(f'''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PIONEXS Phase 07C visual review</title><style>body{{margin:0;background:#fff9f7;color:#224d3d;font:16px/1.65 system-ui}}main{{max-width:1440px;margin:auto;padding:40px 24px}}h1{{font-size:40px;font-weight:400}}h2{{margin-top:64px}}a{{color:inherit}}nav{{display:flex;flex-wrap:wrap;gap:20px}}.grid{{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:24px}}figure{{margin:0 0 32px}}img{{width:100%;height:360px;object-fit:contain;background:#f0eae1}}video{{width:100%;max-height:800px;background:#142f27}}</style><main><h1>PIONEXS · Phase 07C</h1><p>Local owner review · 12 December 2026. Calmer color/typography, invisible sculpture reservations, a compact four-stage overview and independently controlled scroll, autonomous and pointer motion.</p><p><a href="documents/PHASE_07C_REVIEW.md">Read the complete decisions, implementation, performance and validation report</a></p><p>Two full palette distributions; three process concepts; two lighting and two idle configurations; final normal-scale viewport evidence. Desktop/mobile tours scroll both directions. The dedicated autonomous recording includes 18 seconds with no pointer movement or scrolling. Pointer recording includes pause/resume. No reference/private captures, restricted source fonts or client documents are included. Software-browser measurements are not physical-device FPS or complete accessibility conformance.</p><section id="comparison"><h2>Before / after at normal browsing scale</h2><div class="grid"><figure><img src="before/1440-process.png" alt="Before: monumental process numbers"><figcaption>Before · process</figcaption></figure><figure><img src="final/copy-1440-process.png" alt="After: four-step process overview"><figcaption>After · complete four-stage overview</figcaption></figure><figure><img src="before/390-about.png" alt="Before: oversized mobile values"><figcaption>Before · mobile About</figcaption></figure><figure><img src="final/copy-390-about.png" alt="After: balanced mobile introduction"><figcaption>After · mobile reading hierarchy</figcaption></figure></div></section><nav><a href="#recordings">Recordings and alternatives</a><a href="#before">Before</a><a href="#exploration">Exploration</a><a href="#final">Final</a></nav><h2 id="recordings">Motion, pointer and scrolling</h2>{video}{''.join(sections)}<p>Phase 08, deployment, English and indexing remain gated. Owner visual approval pending.</p></main></html>''')
(review/'README.txt').write_text(f'PHASE 07C — LOCAL VISUAL REVIEW\nOpen index.html. {len(entries)} original browser screenshots and {len(recordings)} recordings.\nSee documents/PHASE_07C_REVIEW.md and validation/ for actual results and limits.\nNo deployment, Phase 08 or publication approval is implied.\nChrome capture version: {manifest["browser"]}.\n')
archive=root/'pionexs-phase07c-visual-review.zip'
with zipfile.ZipFile(archive,'w',zipfile.ZIP_DEFLATED) as z:
    for path in sorted(review.rglob('*')):
        if path.is_file():z.write(path,path.relative_to(review))
with zipfile.ZipFile(archive) as z:
    assert z.testzip() is None
    assert len([n for n in z.namelist() if n.endswith('.webm')])==7
    assert not any(n.endswith(('.ai','.pdf','.ttf','.woff','.woff2','.otf')) for n in z.namelist())
    print(json.dumps({'screenshots':len(entries),'recordings':len(recordings),'entries':len(z.namelist()),'bytes':archive.stat().st_size,'archive':str(archive)},indent=2))
