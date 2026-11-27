#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
BACKUP="$ROOT/backups/Warehouse_Manager_v1.4.7.2_PWA_Firebase_Hosting.zip"
DEST="$ROOT/rollback_v1.4.7.2"
command -v unzip >/dev/null || { echo "unzip tidak ditemukan."; exit 1; }
command -v firebase >/dev/null || { echo "Firebase CLI belum terpasang."; exit 1; }
[[ -f "$BACKUP" ]] || { echo "ZIP backup tidak ditemukan: $BACKUP"; exit 1; }
rm -rf "$DEST"; mkdir -p "$DEST"; unzip -q "$BACKUP" -d "$DEST"
cd "$DEST"
echo "Akan deploy rollback v1.4.7.2 ke Firebase Hosting LIVE."
read -r -p "Ketik ROLLBACK-LIVE-v1.4.7.2 untuk melanjutkan: " CONFIRM
[[ "$CONFIRM" == "ROLLBACK-LIVE-v1.4.7.2" ]] || { echo "Dibatalkan."; exit 1; }
firebase deploy --only hosting --project warehouse-manager-d5ed7
