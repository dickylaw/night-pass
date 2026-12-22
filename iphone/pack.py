"""Prepare app-local R99 files from the published asset tree. Never edit the website."""
from pathlib import Path
import hashlib,json
root=Path(__file__).resolve().parent
origin=root.parent/'r99'
manifest=json.loads((root/'web.json').read_text())
assert len(manifest)==424
out=root/'web'
out.mkdir(exist_ok=True)
for rel,digest in manifest.items():
    src=root/'mobile'/rel
    if not src.is_file():
        src=origin/rel
        blob=src.read_bytes()
        if rel.endswith('.js'):
            blob=blob.replace(b'window.rc99local',b'localStorage').replace(b'window.rc99session',b'sessionStorage').replace(b'night-pass-music-99',b'night-pass-music-75')
    else:
        blob=src.read_bytes()
    if hashlib.sha256(blob).hexdigest()!=digest:
        raise SystemExit('R99 asset mismatch: '+rel)
    file=out/rel
    file.parent.mkdir(exist_ok=True,parents=True)
    file.write_bytes(blob)
assert {f.relative_to(out).as_posix() for f in out.rglob('*') if f.is_file()}==set(manifest)
print('Checked all',len(manifest),'R99 assets by SHA-256')
