# Contributing to Caliper

Start with a small, reproducible case. Include the operating system, Caliper version, provider CLI version and expected result. Remove prompts, credentials, private paths and repository contents from reports. Report security issues privately to the maintainers.

## Set up

On macOS or Linux, install Git, rustup, Bun, Node.js 24 and Python 3.10 or newer. Rustup reads the pinned toolchain from the checkout. Run these commands from the repository root.

```sh
(cd web && bun install --frozen-lockfile)
cargo test --locked
cargo run --locked -- --help
```

Bun installs Lefthook locally. To repair missing hooks, run `web/node_modules/.bin/lefthook install`. The commit hook formats staged content with Python's git-format-staged and runs relevant linters. The push hook checks formatting and linting across the project.

## Test a change

Add a regression test for behavior changes. The lifecycle tests use temporary repositories and fake provider commands. No account is needed. The optional `scripts/smoke-grok.sh` uses your signed-in account and can incur charges.

```sh
cargo fmt --all --check
cargo clippy --locked --all-targets -- -D warnings
cargo test --locked
shellcheck install.sh scripts/*.sh
(cd web && bun run check)
```

For dashboard changes, rebuild the embedded assets before compiling the binary. Commit changes to `web/dist` alongside their sources.

```sh
(cd web && bun run build && bunx playwright install chromium)
cargo build --release --locked
(cd web && bun run test)
```

Keep each commit focused on one change. Use a short subject and leave the body empty. Describe the behavior and test results in your pull request. CI selects checks by changed path. Run the CI workflow manually for full Linux and macOS coverage.

## Releases

Accumulate a meaningful batch of fixes or improvements before cutting a release. During prerelease, use a patch bump for fixes and a minor bump for features or breaking changes. Document any migration steps. Keep the major version at zero.

Update Cargo.toml, Cargo.lock, install.sh and the README installation URL together. After validation on main, a maintainer pushes the matching `v0.x.y` tag. The release workflow uploads four archives and SHA256SUMS to a GitHub prerelease. Verify the tagged installer in a temporary directory.
