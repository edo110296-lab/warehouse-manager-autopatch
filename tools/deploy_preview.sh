#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
bash tools/verify_release.sh
command -v firebase >/dev/null || { echo "Firebase CLI belum terpasang. Pasang: npm install -g firebase-tools"; exit 1; }
echo "Project target: warehouse-manager-d5ed7"
echo "Channel preview: wm14100-preview (7 hari)"
read -r -p "Ketik DEPLOY-PREVIEW untuk melanjutkan: " CONFIRM
[[ "$CONFIRM" == "DEPLOY-PREVIEW" ]] || { echo "Dibatalkan."; exit 1; }
firebase hosting:channel:deploy wm14100-preview --project warehouse-manager-d5ed7 --expires 7d
