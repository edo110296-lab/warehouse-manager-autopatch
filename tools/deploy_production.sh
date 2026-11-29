#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
bash tools/verify_release.sh
command -v firebase >/dev/null || { echo "Firebase CLI belum terpasang."; exit 1; }
echo "PERINGATAN: ini akan memperbarui Firebase Hosting LIVE."
echo "Project: warehouse-manager-d5ed7 | Versi: v1.4.10.0"
read -r -p "Ketik DEPLOY-LIVE-v1.4.10.0 untuk melanjutkan: " CONFIRM
[[ "$CONFIRM" == "DEPLOY-LIVE-v1.4.10.0" ]] || { echo "Dibatalkan."; exit 1; }
firebase deploy --only hosting --project warehouse-manager-d5ed7
