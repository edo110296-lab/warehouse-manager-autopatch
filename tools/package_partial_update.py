#!/usr/bin/env python3
"""Validate and package only changed Git hunks for a Warehouse Manager patch."""
import argparse, hashlib, json, re, subprocess, zipfile
from pathlib import Path, PurePosixPath

PREFIX = "patches/partial-updates/"
VERSION = re.compile(r"^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$")

def git(*args, binary=False):
    p = subprocess.run(["git", *args], check=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    return p.stdout if binary else p.stdout.decode("utf-8")

def need(ok, message):
    if not ok: raise SystemExit("Partial update validation failed: " + message)

def version(value, label):
    need(isinstance(value, str) and VERSION.fullmatch(value), label + " must use four-part versioning")
    return tuple(int(x) for x in value.split("."))

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", required=True)
    ap.add_argument("--head", required=True)
    ap.add_argument("--output", required=True)
    a = ap.parse_args()
    raw = git("diff", "--name-status", "-z", "--no-renames", a.base + "..." + a.head, binary=True)
    items = raw.decode("utf-8").split("\0")
    changed, i = set(), 0
    while i < len(items) and items[i]:
        status = items[i]; i += 1
        need(status in {"A", "M", "T"}, "deletions, renames, and unresolved files are forbidden")
        need(i < len(items) and items[i], "malformed Git diff")
        changed.add(items[i]); i += 1
    manifests = sorted(p for p in changed if p.startswith(PREFIX) and p.endswith(".json"))
    need(len(manifests) == 1, "expected exactly one manifest under " + PREFIX)
    manifest_path = manifests[0]
    m = json.loads(Path(manifest_path).read_text(encoding="utf-8"))
    need(m.get("schemaVersion") == 1, "schemaVersion must be 1")
    pv, bv, tv = m.get("patchVersion"), m.get("baseVersion"), m.get("targetVersion")
    pt, bt, tt = version(pv, "patchVersion"), version(bv, "baseVersion"), version(tv, "targetVersion")
    need(pv == tv and pt > bt and tt > bt, "target version must be newer than baseVersion")
    need(isinstance(m.get("summary"), str) and m["summary"].strip(), "summary is required")
    files = m.get("files")
    need(isinstance(files, list) and files and all(isinstance(x, str) for x in files), "files must be a non-empty path list")
    need(len(files) == len(set(files)), "duplicate paths are forbidden")
    for name in files:
        p = PurePosixPath(name)
        need(not p.is_absolute() and ".." not in p.parts and "\\" not in name, "unsafe path: " + name)
        need(name.startswith("public/"), "only app Hosting files under public/ are allowed: " + name)
    auxiliary = {"tools/test_permission_v1.4.10.0.js"}
    need(set(files) <= changed - {manifest_path}, "manifest app files must be changed in the patch")
    need(changed - {manifest_path} - set(files) <= auxiliary, "unexpected non-app files changed")
    patch = git("diff", "--binary", "--ignore-space-at-eol", "--full-index", "--no-ext-diff", a.base + "..." + a.head, "--", *files, binary=True)
    need(bool(patch), "no changed app hunks found")
    out = Path(a.output); out.mkdir(parents=True, exist_ok=True)
    archive = out / ("partial-update-v" + pv + ".zip")
    stamped = dict(m, baseCommit=a.base, headCommit=a.head, patchSha256=hashlib.sha256(patch).hexdigest())
    guide = ("This archive contains changed Git hunks only, not replacement copies of application files.\n"
             "Use a clean checkout of baseCommit. First run: git apply --check update.patch\n"
             "If it passes, run: git apply --3way update.patch\n"
             "If the check fails, stop. Do not force-apply. Review before deployment.\n")
    with zipfile.ZipFile(archive, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("update.patch", patch)
        z.writestr("PATCH-MANIFEST.json", json.dumps(stamped, indent=2) + "\n")
        z.writestr("README-APPLY.txt", guide)
    print("Created " + str(archive) + "; base=" + a.base + "; files=" + ", ".join(files))

if __name__ == "__main__": main()
