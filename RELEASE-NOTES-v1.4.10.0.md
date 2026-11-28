# Warehouse Manager v1.4.10.0 — Patch Copy

Status: patched local copy for review; not deployed.

## Included
- Permission context resolution from approved profile, active department, `departments/{departmentId}.adminGroupId`, and an ACTIVE permission group.
- Support for `ADMIN_GUDANG` in the login role gate and Master Barang profile checks.
- Fail-closed client-side permission helpers and listeners that invalidate access when the department/group becomes unavailable or inactive.
- Handler guards for stock in, stock out, transactions, item creation/editing, location creation/editing/deletion, interwarehouse cloud actions, CSV report export, and JSON backup.
- New Master Barang records from Employee/Admin Gudang are marked `PENDING` and are not added to local stock until approved.
- Admin Utama now has a pending Master Barang queue in Pusat Kendali, with explicit approve/delete actions. Approval changes the central master status only; it does not create stock automatically.
- App and service-worker cache version updated to 1.4.10.0.

## Not included / known gaps
- No transaction-export handler existed in the inspected baseline; no new export workflow was invented.
- No server-side authorization changes. Firestore Rules and Custom Claims migration remain for v1.5.0.0.
- No browser end-to-end tests or live Firebase tests were performed.

## Safety
- No Firestore reads/writes were executed during patch preparation.
- Firestore Rules, Firebase configuration, deployment scripts, and rollback scripts were not changed.
- No commit, push, or deployment was performed.
- `public/index.html.v1.4.10.0-prepatch` was preserved.
