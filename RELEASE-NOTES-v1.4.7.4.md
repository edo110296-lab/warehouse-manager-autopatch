# Warehouse Manager v1.4.7.4 — Preview Candidate

Status: PREVIEW CANDIDATE — NOT DEPLOYED

## Changes
- Admin detection now accepts Firebase Authentication Custom Claim `wmAdmin=true`.
- The original initial Admin UID remains a temporary compatibility fallback, so the existing Admin account is not cut over abruptly.
- Login version label and sidebar version label are set from one version constant (`1.4.7.4`).
- Service Worker cache name is bumped to `warehouse-manager-shell-v1.4.7.4` so clients can fetch the new app shell.

## Intentionally not changed
- Firestore Rules are unchanged.
- Firestore documents and Authentication users are unchanged.
- Firebase project configuration and GitHub workflows are unchanged.
- No Custom Claims are assigned by this patch.
- No custom group/permission management or Audit Log is implemented yet.

## Security and deployment notes
This is a frontend compatibility step, not the completed Admin Utama security migration. Since Firestore Rules still use the existing UID-based Admin check, setting `wmAdmin=true` for another user alone will NOT grant that user Firestore access. Do not grant the claim to other accounts until backend Rules and the full permission model are implemented and reviewed.

Preview Hosting shares the same Firebase project as Production. Use read-only smoke tests initially. Do not perform write operations against Production data during Preview testing.

Production deployment remains manual and requires separate explicit approval.
