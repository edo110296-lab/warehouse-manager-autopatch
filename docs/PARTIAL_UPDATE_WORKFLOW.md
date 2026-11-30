# Partial updates for Warehouse Manager

Every patch starts on a new branch from the latest release head. Change only the required app files under public/ and add exactly one manifest under patches/partial-updates/ using patches/templates/PATCH-MANIFEST.template.json.

The manifest lists every changed app path. GitHub Actions compares the branch with its release base, rejects deletes and undeclared changes, then builds a ZIP artifact containing update.patch, the manifest with base commit and SHA-256, and apply instructions. The ZIP contains changed Git hunks only, not replacement copies of app files. It can be applied only to the exact base commit recorded in the manifest; run git apply --check before git apply --3way. If the check fails, stop rather than force-applying it.

Use a branch named patch/<target-version>-<short-description>. Actions builds the partial ZIP on branch push and again for a pull request into release/v1.4.10.0. The existing PR preview deploys the full proposed branch to a temporary Hosting channel for review. Merge the reviewed PR to integrate only its changed hunks into the current branch. Keep prior release branches and tags as rollback points; do not rewrite them.

This ZIP is a source patch, not a binary hot-update for an installed PWA. A normal Hosting release is still needed for browsers to receive changed assets. Firestore Rules, Firebase config, credentials, and deployment workflows are excluded from this Hosting patch package and must use their separate review and gated deployment workflow.

## Per-update steps

1. Create a new patch/<version>-<description> branch from the current release head.
2. Edit only the required public/ files; do not copy the whole app folder.
3. Add one versioned manifest with baseVersion, targetVersion, summary, and exact changed paths.
4. Push the branch and inspect the Action checks and partial-update ZIP artifact.
5. Open a PR into release/v1.4.10.0, review the diff and preview, then merge after approval.
6. Keep prior release branches/tags as immutable rollback points.
