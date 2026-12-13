"""Curate only project-owned final review evidence; never copy private originals/references."""
from pathlib import Path
import hashlib, html, json, shutil, zipfile
from html.parser import HTMLParser
from urllib.parse import unquote, urlsplit
root=Path('artifacts/final-bilingual')
package=root/'review'
if package.exists(): shutil.rmtree(package)
package.mkdir()
for folder in ['before','final','drafts','lighthouse']:
    shutil.copytree(root/folder,package/folder)
(package/'recordings').mkdir()
for p in (root/'recordings').glob('*'):
    if p.is_file() and p.suffix in ['.webm','.mp4','.json']: shutil.copy2(p,package/'recordings'/p.name)
for name in ['pages-performance.json','motion-profile.json','production-review-gate.json','browser-full-final.log','browser-development.log','browser-accessibility-final.log','browser-legal-final.log','assets-final.log','check-final.log','build-final.log','dependency-audit.log','repository-audit.log','delivery-summary.json','visual-inspection.json','offline-gallery-verification.json']:
    shutil.copy2(root/name,package/name)
shutil.copytree('docs',package/'docs')
shutil.copytree('licenses',package/'licenses')
shutil.copy2('public/media/provenance.json',package/'image-provenance.json')
shutil.copy2(root/'lighthouse-first-pass/summary.json',package/'lighthouse-first-pass-summary.json')
shutil.copy2(root/'lighthouse-first-pass.log',package/'lighthouse-first-pass.log')
shutil.copy2(root/'video-metadata.json',package/'video-metadata.json')
(package/'historical-phase08').mkdir()
shutil.copy2('artifacts/phase08/lighthouse/final/summary.json',package/'historical-phase08/lighthouse-summary.json')
shutil.copy2('artifacts/phase08/pages-performance.json',package/'historical-phase08/pages-performance.json')
manifest=json.loads((root/'final/manifest.json').read_text())['screenshots']
videos=json.loads((root/'recordings/manifest.json').read_text())
esc=html.escape
cards=''.join(f'''<figure data-locale="{m['locale']}" data-kind="{m['kind']}" data-width="{m['viewport']['width']}"><a href="final/{esc(m['name'])}"><img loading="lazy" src="final/{esc(m['name'])}" alt="{esc(m['name'])}"></a><figcaption>{esc(m['name'])}</figcaption></figure>''' for m in manifest)
video_cards=''.join(f'''<article><h3>{esc(v['name'])}</h3><video controls preload="metadata" src="recordings/{esc(v['name'])}"></video><p>{esc(v['method'])}</p></article>''' for v in videos)
before=''.join(f'<figure><a href="before/{p.name}"><img loading="lazy" src="before/{p.name}" alt="Baseline {p.stem}"></a><figcaption>46-commit baseline: {p.name}</figcaption></figure>' for p in sorted((package/'before').glob('*.png')))
performance=json.loads((root/'lighthouse/summary.json').read_text())
rows=''.join(f"<tr><td>{esc(r['id'])}</td><td>{r['mode']}</td><td>{r['run']}</td><td>{r['scores']['performance']}</td><td>{r['scores']['accessibility']}</td><td>{r['scores']['best-practices']}</td><td>{r['scores']['seo']}</td><td><a href='lighthouse/{r['id']}-{r['mode']}-{r['run']}.html'>Full report</a></td></tr>" for r in performance)
(package/'index.html').write_text('''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PIONEXS — final bilingual visual review</title><style>*{box-sizing:border-box}body{margin:0;background:#fff9f7;color:#224d3d;font:16px/1.7 system-ui}main{max-width:1600px;margin:auto;padding:32px}h1{font-size:clamp(24px,4vw,40px)}aside{padding:24px;background:#e3c7a7}a{color:inherit}nav{display:flex;gap:24px;flex-wrap:wrap;margin:24px 0}.gallery{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:24px}figure{margin:0}img{display:block;width:100%;height:340px;object-fit:contain;background:#eee}figcaption{font-size:13px;overflow-wrap:anywhere}video{width:100%;max-height:600px;background:#224d3d}article{margin:36px 0}select{font:inherit;padding:8px;margin:8px 16px 16px 0}table{border-collapse:collapse;min-width:700px}td,th{padding:10px;text-align:left;border-bottom:1px solid #ccc}.table{overflow:auto}[hidden]{display:none!important}.compare{display:grid;grid-template-columns:1fr 1fr;gap:20px}.compare img{height:auto}small{display:block}@media(max-width:600px){main{padding:20px}.compare{grid-template-columns:1fr}}</style><main><h1>PIONEXS — final corporate & bilingual review</h1><aside>Local production-build review only. Owner visual approval is pending. No push, redeployment or public indexing. English business/legal translations remain unapproved. The hero image is an owner-approved visual design asset, not verified authentic office photography. Publication rights remain unresolved.</aside><nav><a href="#comparison">Before / after</a><a href="#screenshots">Screenshots</a><a href="#recordings">Recordings</a><a href="#performance">Measurements</a><a href="drafts/index.html">206-pair content review</a><a href="docs/FINAL_BILINGUAL_REVIEW.md">Full written report</a><a href="delivery-summary.json">Delivery facts</a></nav><p>Open individual PNGs for original-resolution inspection. Mobile recordings use emulated viewport/touch capability and real wheel input, not physical phone swipes. No field CWV, physical-phone GPU, battery or complete assistive-technology claim.</p><h2 id="comparison">46-commit baseline / final</h2><div class="compare"><figure><img src="before/home-1440.png" alt="Before desktop"><figcaption>Before · desktop</figcaption></figure><figure><img src="final/ar-home-1440.png" alt="After desktop"><figcaption>After · desktop</figcaption></figure><figure><img src="before/home-390.png" alt="Before mobile"><figcaption>Before · mobile</figcaption></figure><figure><img src="final/ar-home-390.png" alt="After mobile"><figcaption>After · mobile</figcaption></figure></div><details><summary>All twelve baseline captures</summary><div class="gallery">'''+before+'''</div></details><h2 id="screenshots">Rendered page and section captures</h2><label>Language <select id="locale"><option value="">Both</option><option>ar</option><option>en</option></select></label><label>View <select id="kind"><option value="">All</option><option>opening</option><option>section</option><option>menu</option><option>fallback</option></select></label><label>Width <select id="width"><option value="">All</option>'''+''.join(f'<option>{w}</option>' for w in [320,390,430,768,844,1024,1440,1920])+'''</select></label><p id="count"></p><div class="gallery" id="captures">'''+cards+'''</div><h2 id="recordings">Actual browsing recordings</h2>'''+video_cards+'''<h2 id="performance">Actual local Lighthouse reports</h2><p>Repeated cold local audits; default simulated mobile and desktop profiles. Staging noindex intentionally reduces SEO score. Results are laboratory observations, not field measurements. Raw reports preserve warnings and failures.</p><div class="table"><table><thead><tr><th>Page</th><th>Mode</th><th>Run</th><th>Performance</th><th>Accessibility</th><th>Best practices</th><th>SEO</th><th>Report</th></tr></thead><tbody>'''+rows+'''</tbody></table></div><p><a href="pages-performance.json">Actual requested resources / gzip equivalents</a> · <a href="motion-profile.json">Motion lifecycle observations</a> · <a href="production-review-gate.json">Production English guard check</a> · <a href="visual-inspection.json">Inspection record</a> · <a href="manifest.json">SHA-256 file manifest</a></p></main><script>const selects=[...document.querySelectorAll('select')],cards=[...document.querySelectorAll('#captures figure')];function filter(){for(const card of cards)card.hidden=selects.some(s=>s.value&&card.dataset[s.id]!==s.value);document.querySelector('#count').textContent=cards.filter(c=>!c.hidden).length+' captures';}selects.forEach(s=>s.addEventListener('change',filter));filter();</script></html>''')
(package/'README.txt').write_text('Open index.html locally. Full-resolution PNGs, actual browser WebM recordings and original Lighthouse reports are included. See docs/FINAL_BILINGUAL_REVIEW.md for validation and limitations. Local diagnostic home/project paths are redacted; measurements and audit outcomes are unchanged. No source originals, private reference captures or restricted assets are included. All 46 baseline commits are preserved; new work remains local pending owner visual approval.\n')
# Redact local diagnostic paths only; preserve measurements and original audit outcomes.
for p in package.rglob('*'):
    if p.is_file() and p.suffix in ['.log','.json','.md','.txt','.html']:
        text=p.read_text()
        text=text.replace(str(Path.cwd()),'<project>').replace(str(Path.home()),'<home>')
        p.write_text(text)
# Verify the entry page has no broken local media/report links or leaked home paths.
class GalleryLinks(HTMLParser):
 def handle_starttag(self, tag, attrs):
  for key, value in attrs:
   if key in ['href', 'src'] and value and not urlsplit(value).scheme and not value.startswith('#'):
    assert (package/unquote(value.split('#')[0])).exists(), value
assert len(list((package/'final').glob('*.png'))) == 190
assert len(list((package/'recordings').glob('*.webm'))) == 8
for p in package.rglob('*'):
 if p.is_file() and p.suffix in ['.log','.json','.md','.txt','.html']:
  assert '/Users/' not in p.read_text(), str(p)
files=[p for p in package.rglob('*') if p.is_file()]
entries=[{'file':str(p.relative_to(package)),'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest()} for p in sorted(files)]
(package/'manifest.json').write_text(json.dumps(entries,indent=2))
GalleryLinks().feed((package/'index.html').read_text())
archive=root/'pionexs-final-bilingual-visual-review.zip'
with zipfile.ZipFile(archive,'w',zipfile.ZIP_DEFLATED,compresslevel=6) as z:
 for p in sorted(package.rglob('*')):
  if p.is_file():z.write(p,p.relative_to(package))
with zipfile.ZipFile(archive) as z:
 assert z.testzip() is None
 for e in entries:assert hashlib.sha256(z.read(e['file'])).hexdigest()==e['sha256']
print(json.dumps({'archive':str(archive),'files':len(entries)+1,'bytes':archive.stat().st_size,'sha256':hashlib.sha256(archive.read_bytes()).hexdigest()},indent=2))
