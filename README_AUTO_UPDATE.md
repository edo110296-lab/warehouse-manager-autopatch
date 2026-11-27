# Warehouse Manager v1.4.7.3 — Automatic Patch Deployment (Release Candidate)

Status: **NOT DEPLOYED**. This package is prepared from the retained v1.4.7.2 source.

## What changed
- `public/index.html`: Admin Utama gets a direct **Kelola Departemen & Hak Admin** entry and a return button.
- `public/sw.js`: app-shell cache name changes to `warehouse-manager-shell-v1.4.7.3`.
- No Firebase project config, manifest, icons, Firestore rules, or database content was changed.

## Why upload alone cannot deploy a ZIP to Firebase Hosting
Firebase Hosting serves static files; it does not execute an uploaded ZIP or install a patch by itself. To make deployment automatic after an upload, use the included GitHub Actions workflow: upload/commit the project to a GitHub repository, then a push to branch `preview/v1.4.7.3` automatically deploys a preview channel. Live production remains protected by a separate manual workflow and GitHub Environment approval.

## One-time GitHub setup
1. Create a **private** GitHub repository for this app.
2. Upload the contents of this package to the repository root (the root must contain `firebase.json`, `.firebaserc`, and `public/`).
3. In Google Cloud Console for project `warehouse-manager-d5ed7`, create a dedicated service account for deployment and grant the minimum Firebase Hosting deployment permissions required. Create a JSON key only if your organization's security policy permits it. Never place the key in this ZIP or commit it to Git.
4. In GitHub repository Settings → Secrets and variables → Actions, add secret `FIREBASE_SERVICE_ACCOUNT_WAREHOUSE_MANAGER_D5ED7` containing the full service-account JSON.
5. In GitHub Settings → Environments, create environment `production` and configure required reviewers/approval.
6. Push the project to branch `preview/v1.4.7.3`. The preview workflow deploys channel `wm1473-test` for 7 days.
7. Test the preview URL. The preview uses the **same Firebase project/database** as production. For initial verification, test login, role routing, and read-only page rendering; do not add/edit/delete departments or write stock/transactions.
8. Only after explicit approval, run Actions → `Deploy Warehouse Manager to Production` → Run workflow and approve the `production` environment.

## Local Termux deployment (alternative)
From the extracted project root:
- `bash tools/verify_release.sh`
- `bash tools/deploy_preview.sh`
- After preview approval only: `bash tools/deploy_production.sh`

Firebase CLI must already be installed and authenticated with an account authorized for `warehouse-manager-d5ed7`. These scripts ask for confirmation.

## Rollback
The original v1.4.7.2 ZIP is retained at `backups/Warehouse_Manager_v1.4.7.2_PWA_Firebase_Hosting.zip`. Run `bash tools/rollback_v1472.sh` from this package root. It restores the v1.4.7.2 site files into a separate directory and deploys only after typed confirmation. It does not delete or modify Firestore data.

## Verification boundary
- Static JavaScript syntax checks are run by `tools/verify_release.sh`.
- A successful local check does not prove Firebase Authentication/Firestore role behavior. That requires the preview URL and authorized test login.
- No live deployment has been performed by creating this package.
