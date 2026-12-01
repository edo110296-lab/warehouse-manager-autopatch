#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
command -v node >/dev/null || { echo "Node.js tidak ditemukan."; exit 1; }
python3 - <<'PY'
from pathlib import Path
import hashlib, json, re, subprocess, tempfile
r=Path('.')
m=json.loads((r/'PATCH-MANIFEST.json').read_text())
for name, expected in m['release_sha256'].items():
    raw=(r/name).read_bytes()
    canonical=raw.replace(b'\r\n', b'\n').replace(b'\r', b'\n')
    got=hashlib.sha256(canonical).hexdigest()
    if got != expected: raise SystemExit(f'HASH GAGAL: {name}')
json.loads((r/'firebase.json').read_text())
json.loads((r/'.firebaserc').read_text())
s=(r/'public/index.html').read_text(errors='replace')
tags=list(re.finditer(r'<script\b([^>]*)>(.*?)</script\s*>',s,re.I|re.S))
checked=0
for i, match in enumerate(tags):
    attrs, body=match.group(1), match.group(2)
    if not body.strip(): continue
    suffix='.mjs' if 'module' in attrs.lower() else '.js'
    with tempfile.NamedTemporaryFile('w',suffix=suffix,delete=False) as f: f.write(body); name=f.name
    p=subprocess.run(['node','--check',name],capture_output=True,text=True)
    Path(name).unlink(missing_ok=True)
    if p.returncode: raise SystemExit(f'Syntax error pada inline script #{i}:\n{p.stderr}')
    checked+=1
print(f'OK: checksum {len(m["release_sha256"])} file, konfigurasi JSON, dan {checked} inline script.')
print('Status: pemeriksaan statis saja; belum membuktikan login/Firestore live.')
PY
