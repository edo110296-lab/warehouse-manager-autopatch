# Firestore Rules patch notes — v1.4.10.0

## Findings

- The Firebase config had no Firestore Rules source configured, so the checked-in historical `.txt` fragments were not the deployable source.
- Master item creation from the app includes a `status` field, while the older rule whitelist omitted it and denied the write.
- The previous employee helper recognized only `EMPLOYEE`; the application also supports `ADMIN_GUDANG` accounts.
- Preview and production use the same Firebase project. Preview must remain Hosting-only to avoid changing shared production Rules automatically.

## Changes in this patch

- Added `firestore.rules` as the canonical Rules source and referenced it in `firebase.json`.
- Preserved the existing transfer, cross-stock, department, and user paths; tightened master item edit, approval, and deletion transitions.
- Added admin-only rules for `adminGroups` and `adminAuditLogs`.
- Added a separate production Rules workflow. It deploys only `firestore:rules`, is restricted to the release branch or manual dispatch, and uses the `production` environment gate.

## App module coverage found in `public/index.html`

| App area | Firestore path | Rules coverage |
| --- | --- | --- |
| Sign-up, profile, approval, admin account assignment | `users/{uid}` | Self-registration is limited to a pending employee profile; Admin Utama reads and manages profiles/approval and assigns permission snapshots. |
| Warehouse/departments | `departments/{id}` | Active departments can be listed/read; Admin Utama manages names and active status. |
| Admin groups | `adminGroups/{id}` | Admin Utama only. |
| Shared item catalog | `masterItems/{code}` | Approved warehouse accounts read/create pending items; Admin Utama edits/approves and may delete pending items. |
| Warehouse inventory, locations, balances, transactions, inbound/outbound and stock operations | `departments/{id}/cloudState/current` | Approved account can read/write the whole JSON payload for its department; Admin Utama can manage all. |
| Cross-warehouse stock display | `departments/{id}/stockView/current` | Approved accounts read; the owning warehouse account writes; Admin Utama can backfill/manage. |
| Inter-warehouse shipping, receipt, discrepancy and follow-up | `interwarehouseTransfers/{id}` plus the two state documents above | Rules restrict participant departments and supported status transitions. |
| Admin warehouse monitor | `departments/{id}/cloudState/current` | Admin Utama only for the full operational payload. |

The current app stores many modules together in one `cloudState/current.payload` string. Firestore Rules can authorize access to that document, but cannot parse its JSON and verify whether a particular user changed only inventory, locations, or transactions. Therefore this patch makes the existing cloud operations available and department-scoped, but does **not** provide backend enforcement of each module's `adminPermissions`. Achieving that requires changing the storage model to module documents or routing writes through validated server functions. Do not claim module-granular backend security until that migration is completed.

## Review notes

- No live Rules deployment was performed by preparing this patch.
- No tests or emulator checks were run.
- `cloudState` and `stockView` are opaque JSON strings, so Firestore Rules cannot enforce granular permissions inside those payloads. App-level permission checks are not equivalent to backend authorization.
- The approved warehouse-user helper requires an active department, `adminGroupStatus: "ACTIVE"`, and `adminPermissions` to be an array, in line with the app's fail-closed access checks. Accounts missing these fields will be denied until their profile is corrected.
- The previous rules helper's role and master-item field whitelist explain concrete Firestore denials; enabling the existing paths does not by itself make the monolithic JSON payload safe from a modified client.
- The super-admin UID remains hard-coded from the existing Rules fragment; confirm it belongs to the intended administrator before any live deployment.
