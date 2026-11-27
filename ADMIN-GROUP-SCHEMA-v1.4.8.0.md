# Admin Group Schema — v1.4.8.0

## Firestore collection

`adminGroups/{groupId}`

Fields written by the Admin Center:

- `name` — string, 2–50 characters, unique by application validation.
- `description` — string, optional, max 180 characters.
- `permissions` — array of module permission IDs from the catalog below.
- `status` — `ACTIVE` or `INACTIVE`.
- `createdAt`, `updatedAt` — Firestore server timestamps.
- `createdBy`, `updatedBy` — Firebase Auth UID of the acting Admin.

## Permission catalog

- `dashboard`
- `inventory`
- `crossStock`
- `scan`
- `locations`
- `transactions`
- `shipping`
- `receiving`
- `reports`
- `departments`
- `employeeApprovals`

## Security and implementation boundary

The existing Firestore Rules are unchanged. The current catch-all rule grants access to the initial Admin UID only. Ordinary employee accounts cannot read or write `adminGroups` under those rules.

This collection stores group definitions only. v1.4.8.0 does not assign a primary group to user accounts and does not enforce these permissions in operational screens or Firestore operations. Those features require a coordinated follow-up covering account assignment, server-enforced authorization, Custom Claims/Rules migration, and audit records.

Do not grant `wmAdmin=true` to additional accounts expecting Firestore access until the Firestore Rules migration has been reviewed and deployed deliberately. Preview and Production share the same Firebase project and Firestore data.
