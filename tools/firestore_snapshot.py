"""Export typed Firestore documents and verify a restore in an empty emulator."""
from datetime import datetime, timezone
from pathlib import Path
import json
import os
import subprocess
import sys
from urllib.parse import quote, urlencode
from urllib.request import Request, urlopen

DOMAIN = "https://firestore.googleapis.com"


def request(host, path, token, payload=None, params=None):
    url = host + "/v1/" + quote(path, safe="/:()")
    if params:
        url += "?" + urlencode(params)
    data = None if payload is None else json.dumps(payload).encode()
    req = Request(url, data, {"Authorization": "Bearer " + token, "Content-Type": "application/json"})
    with urlopen(req, timeout=90) as response:
        return json.load(response)


def export(project, filename):
    token = subprocess.check_output(["gcloud", "auth", "print-access-token"], text=True).strip()
    root = f"projects/{project}/databases/(default)/documents"
    stamp = datetime.now(timezone.utc).isoformat(timespec="microseconds").replace("+00:00", "Z")
    rows = []

    def walk(parent):
        page = None
        while True:
            body = {"readTime": stamp, "pageSize": 100}
            if page:
                body["pageToken"] = page
            groups = request(DOMAIN, parent + ":listCollectionIds", token, body)
            for name in groups.get("collectionIds", []):
                walk_collection(parent + "/" + name)
            page = groups.get("nextPageToken")
            if not page:
                return

    def walk_collection(collection):
        page = None
        while True:
            args = {"readTime": stamp, "pageSize": 100, "showMissing": "true"}
            if page:
                args["pageToken"] = page
            docs = request(DOMAIN, collection, token, params=args)
            for doc in docs.get("documents", []):
                if "createTime" in doc:
                    rows.append({"path": doc["name"][len(root)+1:], "fields": doc.get("fields", {})})
                walk(doc["name"])
            page = docs.get("nextPageToken")
            if not page:
                return

    walk(root)
    if not rows:
        raise ValueError("The production snapshot is empty; refusing to replace good backups.")
    Path(filename).write_text(json.dumps({"project": project, "readTime": stamp, "documents": rows}, ensure_ascii=False), encoding="utf-8")
    print(f"Exported {len(rows)} documents")


def verify(filename):
    # Only a local emulator is accepted as a restore target.
    port = int(os.environ.get("WM_RESTORE_EMULATOR_PORT", "8080"))
    host = f"http://127.0.0.1:{port}"
    root = "projects/demo-wm-restore/databases/(default)/documents"
    rows = json.loads(Path(filename).read_text(encoding="utf-8"))["documents"]
    paths = [item["path"] for item in rows]
    if not rows or len(set(paths)) != len(rows):
        raise ValueError("Empty snapshot or duplicate document paths.")
    for start in range(0, len(rows), 25):
        slice_rows = rows[start:start+25]
        writes = [{"update": {"name": root + "/" + row["path"], "fields": row["fields"]},
                   "currentDocument": {"exists": False}} for row in slice_rows]
        request(host, root + ":commit", "owner", {"writes": writes})
    for row in rows:
        restored = request(host, root + "/" + row["path"], "owner")
        if restored.get("fields", {}) != row["fields"]:
            raise ValueError("Restore does not match backup at " + row["path"])
    print(f"Verified {len(rows)} restored documents in local emulator")


if __name__ == "__main__":
    mode, filename = sys.argv[1:]
    if mode == "export":
        export(os.environ["WM_FIREBASE_PROJECT"], filename)
    elif mode == "verify":
        verify(filename)
    else:
        raise SystemExit("Expected export or verify")

