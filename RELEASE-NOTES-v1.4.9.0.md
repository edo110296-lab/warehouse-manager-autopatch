# Warehouse Manager v1.4.9.0 — Account Group Assignment

Status: PREVIEW CANDIDATE — NOT DEPLOYED

## Added
- Admin Utama can load employee account profiles from the existing `users` collection.
- Admin Utama can search employee profiles by name, email, NIK, or department.
- Admin Utama can assign one active `adminGroups` group to an employee profile.
- Assignment metadata is stored on `users/{uid}` as `adminGroupId`, `adminGroupName`, `adminGroupAssignedAt`, and `adminGroupAssignedBy`.
- Existing assigned inactive groups remain visible but cannot be newly selected.

## Boundaries
- This patch does not change Firestore Rules, Firebase Auth Custom Claims, backend authorization, operational permissions, or Audit Log.
- Group assignment is metadata only; it does not grant or restrict operational access.
- Only the existing designated Admin Utama UI gate is used. Existing Firestore Rules remain unchanged.
- Preview and Production share Firebase project `warehouse-manager-d5ed7`; saving an assignment writes to shared Firestore data. Do not perform assignment writes during Preview smoke testing without explicit data-change approval.
- Production deployment remains separately gated and requires explicit approval.

## Validation
- Validate JavaScript module syntax and manifest hashes before publishing.
- Verify read-only account list and search in Preview first.
