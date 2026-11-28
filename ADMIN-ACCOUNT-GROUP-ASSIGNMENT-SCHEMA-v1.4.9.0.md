# Account Group Assignment Schema — v1.4.9.0

## Existing group collection
`adminGroups/{groupId}` (unchanged from v1.4.8.0)

## Employee profile extension
`users/{uid}` retains all existing fields and gains the following optional fields when an Admin Utama assigns a group:

- `adminGroupId` — string; document ID from `adminGroups/{groupId}`.
- `adminGroupName` — string snapshot for display.
- `adminGroupAssignedAt` — Firestore server timestamp.
- `adminGroupAssignedBy` — Firebase Auth UID of the acting Admin Utama.

One primary group per employee is supported in this patch. Only groups with `status: ACTIVE` may be newly assigned. Existing assignments to groups later marked inactive remain stored and visible.

## Compatibility and security boundary
- No existing profile fields are renamed or removed.
- The patch reads employee profiles from `users` and updates only the four optional assignment fields.
- Existing Firestore Rules are not modified. The feature relies on the current designated Admin Utama access path and must be tested against the deployed Rules before any write operation.
- Group assignment is metadata only. It does not enforce permissions in UI routes, Firestore operations, or backend services.
- No Custom Claims, account role, approval status, or department membership is changed.
- Preview and Production share project `warehouse-manager-d5ed7`; assignment writes affect the shared Firestore project.
