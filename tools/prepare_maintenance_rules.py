from pathlib import Path
import re
import sys

source, destination = map(Path, sys.argv[1:])
rules = source.read_text(encoding="utf-8-sig")
root = "match /databases/{database}/documents {"
if rules.count(root) != 1 or "match /appSettings/maintenance" in rules:
    raise SystemExit("Unexpected baseline or maintenance already configured.")
pattern = re.compile(r"(?m)^([ \t]*allow\s+)([a-z, \t]+)(:\s*if\s*)([^;]+);")
writes = {"write", "create", "update", "delete"}

def guard(match):
    operations = [op.strip() for op in match[2].split(",")]
    write = [op for op in operations if op in writes]
    if not write or match[4].strip() == "false":
        return match[0]
    read = [op for op in operations if op not in writes]
    original = match[1] + ", ".join(read) + match[3] + match[4] + ";" if read else ""
    return original + match[1] + ", ".join(write) + match[3] + "wmMaintenanceOpen() && (" + match[4] + ");"

rules = pattern.sub(guard, rules)
policy = """
    function wmMaintenanceOpen() {
      let path = /databases/$(database)/documents/appSettings/maintenance;
      let minute = (request.time.hours() * 60 + request.time.minutes() + 420) % 1440;
      return !exists(path) || !get(path).data.enabled
        || (minute - get(path).data.startMinute + 1440) % 1440 >= get(path).data.duration;
    }
    match /appSettings/maintenance {
      allow get: if true;
      allow create, update: if isSuperAdmin()
        && request.resource.data.keys().hasOnly(["enabled", "startMinute", "duration", "updatedAt"])
        && request.resource.data.enabled is bool
        && request.resource.data.startMinute is int
        && request.resource.data.startMinute >= 0 && request.resource.data.startMinute < 1440
        && request.resource.data.duration is int
        && request.resource.data.duration >= 5 && request.resource.data.duration <= 180
        && request.resource.data.updatedAt == request.time;
    }
"""
destination.write_text(rules.replace(root, root+policy), encoding="utf-8")

