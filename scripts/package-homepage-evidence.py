"""Package manifest-listed local homepage visual evidence using only Python's standard library."""

from hashlib import sha256
from html.parser import HTMLParser
import json
import os
import re
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

root = Path(__file__).resolve().parents[1]
phase = os.environ.get("EVIDENCE_PHASE", "phase05")
if not re.fullmatch(r"phase[0-9]{2}", phase):
    raise ValueError("Invalid local evidence phase.")
directory = root / "artifacts" / phase / "final"
manifest = json.loads((directory / "manifest.json").read_text())
images = [item["name"] for item in manifest["files"]]
recordings = [item["name"] for item in manifest["recordings"]]
documents = [item["name"] for item in manifest.get("documents", [])]
required = ["index.html", "README.txt", "manifest.json", *images, *recordings, *documents]
if len(required) != len(set(required)):
    raise ValueError("Visual evidence manifest contains duplicate paths.")
for name in required:
    path = directory / name
    if path.resolve().parent != directory.resolve() or not path.is_file() or not path.stat().st_size:
        raise ValueError(f"Missing, empty or unsafe evidence path: {name}")


class GalleryFiles(HTMLParser):
    def __init__(self):
        super().__init__()
        self.images = []
        self.videos = []

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        if tag == "img":
            self.images.append(attributes.get("src"))
        if tag == "video":
            self.videos.append(attributes.get("src"))
        for key in ("src", "href"):
            value = attributes.get(key, "")
            if value and not value.startswith("#") and value not in required:
                raise ValueError(f"Gallery reference missing from package: {value}")


gallery = GalleryFiles()
gallery.feed((directory / "index.html").read_text())
if sorted(gallery.images) != sorted(images) or sorted(gallery.videos) != sorted(recordings):
    raise ValueError("Gallery and manifest media do not match.")
for recording in manifest["recordings"]:
    if recording.get("errors"):
        raise ValueError("Walkthrough recorded runtime errors.")
    if recording.get("kind") == "concept":
        continue
    segments = recording.get("segments", [recording])
    if recording.get("kind") == "site-tour" and {segment["page"] for segment in segments} != {"home", "about", "services", "contact", "terms", "privacy"}:
        raise ValueError("Site tour does not cover all six pages.")
    for segment in segments:
        samples = segment["samples"]
        if samples[0] != 0 or any(b - a > segment["viewport"] + 1 or b < a for a, b in zip(samples, samples[1:])):
            raise ValueError("Walkthrough samples do not cover the page continuously.")
        if segment["endY"] + segment["viewport"] < segment["pageHeight"] - 2:
            raise ValueError("Walkthrough does not reach the complete footer.")

archive = directory.parent / f"pionexs-{phase}-visual-review.zip"
with ZipFile(archive, "w", compression=ZIP_DEFLATED, compresslevel=6) as bundle:
    for name in required:
        bundle.write(directory / name, arcname=str(Path(f"pionexs-{phase}-review") / name))
with ZipFile(archive) as bundle:
    if bundle.testzip() is not None or len(bundle.namelist()) != len(required):
        raise ValueError("ZIP integrity verification failed.")
    for name in required:
        if bundle.read(str(Path(f"pionexs-{phase}-review") / name)) != (directory / name).read_bytes():
            raise ValueError(f"Archived evidence differs from its source: {name}")
summary = {
    "archive": str(archive.relative_to(root)),
    "files": len(required),
    "screenshots": len(images),
    "recordings": len(recordings),
    "bytes": archive.stat().st_size,
    "sha256": sha256(archive.read_bytes()).hexdigest(),
    "integrity": "passed",
}
(directory.parent / "archive.json").write_text(json.dumps(summary, indent=2) + "\n")
print(json.dumps(summary, indent=2))
