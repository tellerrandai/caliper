# Caliper

Caliper runs one optimization experiment at a time in a Git repository. Give it a measurable goal, review the proposed benchmark, and let it try changes in disposable worktrees. Caliper reruns the checks and measurements itself. You decide whether to apply the best verified diff.

**Status** · Alpha for macOS and Linux. The Rust binary includes the terminal UI and a local Solid.js dashboard.

## Install

For macOS or glibc Linux on x86-64 or ARM64, install the [0.1.0 prerelease](https://github.com/tellerrandai/caliper/releases/tag/v0.1.0).

```sh
curl -fsSL https://raw.githubusercontent.com/tellerrandai/caliper/v0.1.0/install.sh | sh
```

The [installer](install.sh) checks SHA-256 and runs the binary's version command before replacing `~/.local/bin/caliper`. Add that directory to your PATH or set `CALIPER_INSTALL_DIR` on the receiving shell. You also need Git and a signed-in provider CLI.

### Build from source

You need Git, a Rust toolchain installed through rustup, and a signed-in coding agent CLI. The checkout pins the Rust toolchain. The dashboard assets are included, so using Caliper requires no JavaScript runtime.

```sh
git clone https://github.com/tellerrandai/caliper.git
cd caliper
cargo install --locked --path .
caliper --version
```

Choose one provider. Check that its executable is on your PATH before starting.

| Provider           | Executable | CLI option                   |
| ------------------ | ---------- | ---------------------------- |
| OpenAI Codex       | `codex`    | `--provider codex` (default) |
| Claude Code        | `claude`   | `--provider claude`          |
| Grok Build         | `grok`     | `--provider grok`            |
| Google Antigravity | `agy`      | `--provider agy`             |

## Run your first objective

Open a repository with at least one commit. Caliper starts from committed HEAD. Commit any changes you want it to evaluate before you begin.

```sh
caliper web
```

Open [localhost:4173](http://localhost:4173), choose a provider and model, and describe what to improve. For example, “Reduce the release binary size without changing CLI output or breaking tests.” Start with a small iteration limit. **Draft plan** calls the verifier and can consume provider credits.

Read the proposed setup, checks, metric, and protected paths. Request a revision if a shortcut could improve the score while breaking the program. Approve the plan, then start the run. Closing the page leaves the background worker running.

Run `caliper` without arguments for the terminal UI. Use Enter for the current action, `j` for the journal, `d` for the diff, and `q` to leave.

## Use the CLI

The same workflow works from a shell. Run these commands in the repository you want to optimize.

```sh
caliper init "Reduce release binary size while preserving CLI behavior" \
  --provider codex --experiments 5 --seconds 1800
caliper plan
```

Review the commands before approving. To change the evaluation, run `caliper revise "Check exit codes as well as stdout"`. Each revision needs approval. To pin approval to a particular review, pass the digest printed by `caliper plan` to `caliper approve`.

```sh
caliper approve
caliper run --background
caliper status
caliper journal
```

Use `caliper stop` and `caliper resume --background` to interrupt and continue. A run can finish on a target, a limit, or lack of progress. Inspect a completed iteration with `caliper experiment show 1`.

```sh
caliper diff
caliper benchmark best
```

If you want the change, run `caliper apply`. The checkout must be clean and still at the baseline commit. Review and commit the resulting working tree changes yourself. Run `caliper archive` to keep the history and free the repository for another objective.

## How Caliper decides

1. The verifier proposes an evaluation. You can also supply a numeric shell command with `--metric`, repeat `--check` for correctness, and identify benchmark files with `--protect`.
2. The orchestrator reads previous results and chooses a hypothesis. A fresh agent implements it and records exploratory measurements.
3. Caliper checks out the candidate again, validates protected inputs, runs the checks, and samples the metric. A gain must exceed the combined uncertainty margin and meet the minimum gain. An inconclusive result can trigger more samples.
4. The engine saves the decision, updates the best revision when warranted, and removes the worktree. Limited follow-up iterations can explore a weaker candidate without displacing the best result.

## Limits and storage

- One objective is active per Git repository, including linked worktrees. Defaults are 20 iterations and 3,600 seconds. See `caliper init --help` for model, sampling, disk, and cost options.
- Provider calls use your existing account. A cost limit depends on provider reporting and is checked between calls. A single call can exceed the remaining amount.
- State lives under `~/.caliper/projects/`. Set `CALIPER_HOME` to a directory outside the target repository to relocate it. `caliper status --json` shows the active directory. It can contain private code, provider output, and patches.
- Use trusted repositories and inspect all commands. Caliper limits writes with macOS sandbox-exec or Linux Landlock ABI 3. Linux checks protected inputs around evaluation. The sandbox does not isolate network access or hide readable files from providers.

See [Contributing](CONTRIBUTING.md) for development and tests. Caliper uses the [MIT license](LICENSE). Adapted terminal code has separate [Apache 2.0 terms](src/codex/LICENSE) and [notices](src/codex/NOTICE).
