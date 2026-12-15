# React prereleases

## Start the next minor and publish it

Use this when starting a new development cycle, not for every prerelease.

1. Open the **Release** GitHub Actions workflow.
2. Select **Run workflow**, select the **main** branch, and choose
   **next-minor** for **release-type**.
3. Wait for CI, documentation, preparation, and npm publication to succeed.
4. Verify the nine React packages below have their new versions on npm's
   `prerelease` tag. The `latest` tag must remain unchanged.

The workflow advances only these packages, preserving their independent major
versions and resetting the patch and prerelease counters:

| Package                         | Current cycle transition                     |
| ------------------------------- | -------------------------------------------- |
| `@patternfly/react-charts`      | `8.7.1-prerelease.3` → `8.8.0-prerelease.0`  |
| `@patternfly/react-code-editor` | `6.7.1-prerelease.10` → `6.8.0-prerelease.0` |
| `@patternfly/react-core`        | `6.7.1-prerelease.10` → `6.8.0-prerelease.0` |
| `@patternfly/react-drag-drop`   | `6.7.1-prerelease.10` → `6.8.0-prerelease.0` |
| `@patternfly/react-icons`       | `6.7.1-prerelease.1` → `6.8.0-prerelease.0`  |
| `@patternfly/react-styles`      | `6.7.1-prerelease.1` → `6.8.0-prerelease.0`  |
| `@patternfly/react-table`       | `6.7.1-prerelease.10` → `6.8.0-prerelease.0` |
| `@patternfly/react-templates`   | `6.7.1-prerelease.10` → `6.8.0-prerelease.0` |
| `@patternfly/react-tokens`      | `6.7.1-prerelease.1` → `6.8.0-prerelease.0`  |

`@patternfly/patternfly` is released separately and is already on
`6.8.0-prerelease.1`; this workflow does not version or publish it. ESLint, docs,
and private tooling are not included in the next-minor operation. The allowlist
lives in `.github/next-prerelease.mjs`.

The preparation job commits and tags the nine new versions and atomically pushes
those refs. It requires a clean working tree at the current upstream main tip.
Active release runs are not cancelled by newer runs.
Packing and publication continue through the existing isolated publishing job;
no npm credentials or OIDC permissions are added to versioning or packing.

**Do not run next-minor twice for the same cycle.** It advances the minor each
time. If preparation succeeded but npm publication failed before publishing any
packages, rerun only the failed jobs in the original run, rather than dispatching
a new next-minor run. If some packages were already published, recover the
remaining archives explicitly: a blind retry will attempt those existing versions
again. If packing or artifact upload fails after the Git push, recovery is also
manual; do not dispatch another next-minor run to recover that cycle. A retry
of successful preparation at its original commit fails the branch-tip check
rather than advancing again.

## Continue the current prerelease cycle

Ordinary pushes to main retain the existing changed-package release behavior.
Manual Release runs default to **prerelease**. These increment the prerelease
counter rather than advancing the minor.

## Promotion is different

The **Promote** workflow is for the existing stable promotion process; stable
preparation remains disabled by default in `.github/promote.sh`. Its
`next-prerelease` step now uses the same scoped versioning helper, but is
version-only. Use **Release → next-minor** when you need the new cycle published
to npm as part of the same workflow. Do not also run Promote's next-cycle step
for that cycle.
