# Warehouse Manager v1.4.10.0 Partial Patch — review package

Baseline: v1.4.9.1.

Runtime patch files: `public/index.html`, `public/sw.js`.

This package was assembled from the uploaded v1.4.9.1 ZIP. The two runtime files in that ZIP already match the recorded candidate v1.4.10.0 hashes; this package is therefore a candidate release bundle, not a reconstructed byte-level diff from a pristine baseline.

Validation performed locally: 43/43 static assertions, six inline JavaScript syntax checks, service worker syntax check. Browser end-to-end and live Firebase tests were not performed.

No Firestore Rules, Firebase configuration, Firestore data, Git commit, push, or deployment changes were made.

**Security limitation:** permission checks in the app are client-side. This package does not implement Firestore Rules authorization or Custom Claims migration. The Rules file(s) in the source archive are legacy fragments/feature-specific documents, not a verified unified Rules file for this release. Do not publish a guessed merged Rules file. The backend authorization migration remains separately scoped for v1.5.0.0.

## Suggested Git staging
Only stage the files listed in `PATCH-MANIFEST.json`. Do not replace Firebase config or Rules.
