# Repository rules

- Package manager is pnpm (see `packageManager`). Versions live in `pnpm-workspace.yaml` catalogs, pinned exactly.
- `minimumReleaseAge` is 7 days (10080 min). Never install or pin a release younger than that.
- Overrides are only for transitive security fixes. Each one needs a row in `docs/dependency-overrides.md`.
- Record dependency decisions and holds in `docs/dependency-compatibility.md`. Update docs that name old versions.
- Keep GitHub Actions pinned to full commit SHAs with a version comment.
- Keep `ignore = "false"` in `packages/frontend/netlify.toml`.
- Never add a `preinstall` script. Never log `PRIVATE_KEY` or any raw secret value.
- `EFrogsPortal` `replace` must keep reverting with `NotImplemented`.
- Before finishing run `pnpm format && pnpm lint && pnpm typecheck && pnpm test`.
