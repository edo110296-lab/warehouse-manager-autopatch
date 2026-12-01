# Warehouse Manager v1.4.10.6

## Patch scope

- Match the “Barang & Lokasi” and “Mutasi Barang” sidebar group labels to the other navigation labels on desktop and Android.
- Populate the Super Admin warehouse picker from active Firestore `departments` records after login.
- Save a Super Admin's quick-added department to Firestore using the existing department schema. Duplicate and inactive department names are rejected with a clear message.
- Keep the offline preview's local-only warehouse choices unchanged.
- No Firestore Rules or existing Firestore data are modified by this patch.

## Validation

- Pending patch review and automated checks.
- Production deployment is not part of this patch preparation.
