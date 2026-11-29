# Warehouse Manager v1.4.10.0 — Permission Management

Status: patched local review copy; not committed, pushed, or deployed.

## Permission assignment model
- One primary permission group per operational account, stored in `users/{uid}.adminGroupId`.
- `EMPLOYEE` and `ADMIN_GUDANG` accounts with `status: APPROVED` can be assigned a group by Admin Utama.
- Effective permissions are copied into the account profile as `adminPermissions`, with `adminGroupStatus: ACTIVE`; operational users read only their own `users/{uid}` profile and do not read `adminGroups`.
- `departments/{departmentId}.adminGroupId` is no longer used as the source of operational permissions. The obsolete department-level selector is removed from Kelola Departemen; existing legacy department metadata is left untouched.
- Account profile and department listeners invalidate access when approval, role, department, group assignment, permission snapshot, or department status changes during a session.
- Admin Utama cannot edit or deactivate a group while any account remains assigned to it. To change permissions, create a replacement group, reassign every account, then edit/deactivate the old group once no accounts remain.

## Operational guards
- Existing client-side guards remain on inventory, stock-in/out, transactions, locations, shipping, receiving, CSV export, and JSON backup entry points.
- Master Barang Pusat approval and deletion now verify `PENDING` status inside Firestore transactions. The delete API can no longer delete an already approved master item through the pending queue path.
- Admin Utama retains the existing full-access path.

## Validation performed
- 43/43 static permission checks passed.
- 8/8 inline JavaScript blocks passed `node --check`.
- `public/sw.js` passed `node --check`.
- `tools/test_permission_v1.4.10.0.js` passed `node --check` and execution.
- Validation workflow PR target corrected from the nonexistent `preview/v1.4.7.3` branch to `release/v1.4.10.0`.
- Runtime Firebase/browser end-to-end tests were not run. No Firestore reads or writes were executed as part of this preparation.

## Not included / security boundary
- No Firestore Rules, Firebase configuration, PWA manifest, icons, deployment scripts, or rollback scripts changed.
- Client-side permission checks are not server-side authorization. Firestore Rules and Custom Claims enforcement remain in v1.5.0.0.
- Existing Admin UID compatibility path remains until the planned Custom Claims migration.
- Preview and Production share Firebase project `warehouse-manager-d5ed7`; avoid live data writes during testing unless explicitly approved.

## Release safety
- Runtime partial patch files: `public/index.html`, `public/sw.js`.
- Supporting files: manifests, tests, audit reports, workflow, and release notes.
- No Git commit, push, branch update, or deployment was performed.
