# Looper

Looper runs one optimization experiment at a time in a Git repository. Give it a goal with a numeric metric, checks, or a qualitative rubric, review the proposed evaluation, and let it try changes in disposable worktrees. Looper runs the evaluation itself. You decide whether to apply the best verified diff.

**Status** · Alpha for macOS and Linux. Choose the native Tauri app, terminal UI or local Solid.js dashboard.

## Install

Download [v0.2.0](https://github.com/tellerrandai/looper/releases/tag/v0.2.0). Choose `aarch64` for Apple silicon or ARM64 and `x86_64` for Intel or AMD.

- **macOS desktop** · Extract the ZIP and move Looper.app to Applications. Requires macOS 14 or later. These builds are unsigned and not notarized.
- **Linux desktop** · Install the matching Debian package on a compatible system with WebKitGTK 4.1.
- **CLI** · Run the installer on macOS or glibc Linux. The CLI includes the terminal UI and local dashboard.

```sh
curl -fsSL https://raw.githubusercontent.com/tellerrandai/looper/main/install.sh | sh
```

The [installer](install.sh) checks SHA-256 and runs the binary's version command before replacing `~/.local/bin/looper`. Add that directory to your PATH or set `LOOPER_INSTALL_DIR` on the receiving shell. You also need Git and a signed-in provider CLI.

### Build from source

You need Git, a Rust toolchain installed through rustup, and a signed-in coding agent CLI. The checkout pins the Rust toolchain. The dashboard assets are included, so using Looper requires no JavaScript runtime.

```sh
git clone https://github.com/tellerrandai/looper.git
cd looper
cargo install --locked --path .
looper --version
```

Choose one provider. Check that its executable is on your PATH before starting.

| Provider           | Executable | CLI option                   |
| ------------------ | ---------- | ---------------------------- |
| OpenAI Codex       | `codex`    | `--provider codex` (default) |
| Claude Code        | `claude`   | `--provider claude`          |
| Grok Build         | `grok`     | `--provider grok`            |
| Google Antigravity | `agy`      | `--provider agy`             |
| OpenCode           | `opencode` | `--provider opencode`        |
| T3 Code            | `t3`       | `--provider t3`              |

### OpenCode

Install the [OpenCode CLI](https://opencode.ai/docs/cli/) and configure a model provider. Use `opencode models` to list model IDs. Omit `--model` to use OpenCode’s default.

```sh
looper init "Reduce build time" --provider opencode --model openai/gpt-5
```

Looper uses `opencode run --format json --auto` inside its native sandbox. Use a CLI version that supports `--auto`. OpenCode honors explicit permission denials. A role’s optional `effort` setting maps to `--variant`.

### T3 Code

Install the [T3 CLI](https://github.com/pingdotgg/t3code/blob/main/docs/user/cli.md) and sign in to the underlying coding agent. Looper finds `t3` on PATH or in `~/.t3/bin`. Check that `t3 thread start --help` supports `--wait` and `--json`.

```sh
looper init "Reduce build time" --provider t3 --model codex/gpt-6.3-astra
```

Use `provider/model` with a T3 provider ID (`codex`, `claudeAgent`, `cursor` or `antigravity`). Omitting the model on the CLI uses the fresh T3 project's default. The dashboard passes your configured T3 model when available. Each call starts a temporary loopback T3 host inside the same sandbox as its agent. This keeps experiments out of your desktop projects. The host does not inherit custom T3 settings or threads. A turn that needs user input fails instead of blocking. T3 replies lack cost information, so use time and iteration limits.

## Choose a model for each role

Run `looper config --json` inside a repository to see the settings paths, resolved roles and budget. Put defaults in `~/.looper/config.toml`, or use the reported `paths.project_config` for one repository. Neither file belongs in the checkout.

```toml
[roles.orchestrator]
provider = "claude"
model = "opus"

[roles.experiment]
provider = "claude"
model = "sonnet"

[roles.verification]
provider = "codex"
```

Project values override global defaults. Switching providers clears inherited model and effort settings. Omit a model to use the provider default. A plan records its roles and budget when drafted. Changing defaults does not redirect an approved run.

For additional guidance, edit `instructions.md` alongside the settings file. Each agent reads global, project and active loop instructions in that order. Loop instructions are archived with the run.

## Desktop app

Open Looper or [build the desktop app](CONTRIBUTING.md#desktop-development), then choose **Open repository**. Use Command+O on macOS or Ctrl+O on Linux to switch projects. Looper remembers your last selection. Desktop and CLI share the same history and background workers. The desktop app needs no localhost server.

## Run your first objective

Open a repository with at least one commit. Looper starts from committed HEAD. Commit any changes you want it to evaluate before you begin.

```sh
looper web
```

Open [localhost:4173](http://localhost:4173), choose a provider and model, and describe what to improve. For example, “Reduce the release binary size without changing CLI output or breaking tests.” Start with a small iteration limit. **Draft plan** calls the verifier and can consume provider credits.

Read the proposed setup, checks, metric, and protected paths. Request a revision if a shortcut could improve the score while breaking the program. Approve the plan, then start the run. Closing the page leaves the background worker running.

Run `looper` without arguments for the terminal UI. Use Enter for the current action, `j` for the journal, `d` for the diff, and `q` to leave.

## Use the CLI

The same workflow works from a shell. Run these commands in the repository you want to optimize.

```sh
looper init "Reduce release binary size while preserving CLI behavior" \
  --provider codex --experiments 5 --seconds 1800
looper plan
```

Review the commands before approving. To change the evaluation, run `looper revise "Check exit codes as well as stdout"`. Each revision needs approval. To pin approval to a particular review, pass the digest printed by `looper plan` to `looper approve`.

```sh
looper approve
looper run --background
looper status
looper journal
```

Use `looper pause --wait`, `looper stop --wait`, and `looper resume --background` to pause, stop, and continue. A run can finish on a target, a limit, or lack of progress. Inspect results with `looper results` or a completed iteration with `looper experiment show 1`.

```sh
looper diff
looper benchmark best
```

If you want the change, run `looper apply` (or `looper apply --expected <revision>` to pin the reviewed winner). The checkout must be clean and still at the baseline commit. Review and commit the resulting working tree changes yourself. Run `looper archive` to keep the history and free the repository for another objective.

## Agent CLI

Coding agents and scripts can drive approved runs noninteractively with `--json`. Running `looper --json` with no subcommand returns `status`; interactive commands (`tui`, `web`) are rejected under `--json`.

```sh
looper init "Reduce search latency" \
  --metric 'sh bench.sh' --unit ms --direction minimize \
  --check 'sh test.sh' --protect bench.sh --protect test.sh --json
looper plan --json
# After review, set DIGEST to the reviewed plan digest.
looper approve "${DIGEST:?}" --json
looper start --background --digest "${DIGEST:?}" --json
looper events --follow --since 0
looper results --include-diff --include-reports --json
```

- **Manual approval** · `looper start` requires an approved plan in `ready` state and never approves implicitly, even with `--digest`. Revising or editing `plan.json` changes the digest and invalidates approval.
- **Status, control, and events** · `looper status --json` reports `status`, `running`, `approved`, `can_start`, `can_resume`, `can_apply`, `next_action`, `event_seq`, and `plan_digest`. Use `looper events` (`--since`, `--limit`, `--kind`, `--ndjson`, `--follow`, `--timeout-ms`) to read or stream `plan.*`, `baseline.measured`, `experiment.*`, and `run.*` events. Use `looper pause --wait` to pause at the next checkpoint, `looper stop --wait` to stop an active or paused run, and `looper resume --background` to continue.
- **Explicit apply and errors** · `looper results` is read-only and includes `can_apply` and `apply_command`; runs never edit your checkout. With `--json` or `--ndjson`, failures print JSON (`error`, `code`, `retryable`, optional `hint`/`details`, `exit_code`) with typed exit codes: `1` provider/runtime, `2` invalid input/plan/repo or interactive command, `3` approval/digest mismatch, `4` lifecycle state, `5` busy lock, `6` apply precondition, `7` wait timeout.

## How Looper decides

1. The verifier proposes an evaluation, or you supply your own with any valid combination of `--metric` (numeric shell command), repeatable `--check` (exit 0 passes), `--checks-only` (no metric or rubric), repeatable `--rubric` criteria (with optional `--rubric-instructions`), and `--protect` paths. `--target` and `--min-gain` require `--metric`.
2. The orchestrator reads previous results and chooses a hypothesis. A fresh agent implements it in a disposable worktree and records exploratory notes. Looper maintains read-only run history in `$LOOPER_RUN` (`history.jsonl`, `journal.md`, `scratchpad.md`, `events.jsonl`, and `experiments/NNNNNN/` with `idea.json`, `report.md`, `changes.patch`, `evaluation.json`, `result.json`, plus `reevaluated-evaluation-<version>.json` after plan revisions) and exposes `$LOOPER_BIN` for `experiment show` and `experiment diff`.
3. Looper checks out the candidate again, validates protected paths against baseline, runs `setup` and `--check` commands, samples `--metric` when configured, and runs independent read-only `--rubric` verification when configured. Numeric gains must exceed the combined uncertainty margin and meet `--min-gain`; inconclusive results can trigger more samples. Checks-only runs allow failing baselines and partial progress across checks while blocking regressions. Rubric verification requires concrete evidence for every reviewed criterion and ignores untrusted claims in experiment reports. When combining dimensions, promotion requires improvement without regressing any active check, metric, or rubric criterion.
4. Only Looper's independent evaluation can update `best`. The engine saves the decision, appends `history.jsonl` and `events.jsonl`, and removes the worktree. Limited follow-up iterations can explore a weaker candidate without displacing the best result.

## Limits and storage

- One objective is active per Git repository, including linked worktrees. Defaults are 20 iterations and 3,600 seconds. See `looper init --help` for model, sampling, disk, and cost options.
- Provider calls use your existing account. A cost limit depends on provider reporting and is checked between calls. A single call can exceed the remaining amount.
- State lives under `~/.looper/projects/`. Looper still reads existing project directories and the home override from v0.1.0. Set `LOOPER_HOME` to a directory outside the target repository to relocate it. `looper status --json` shows the active directory. It can contain private code, provider output, and patches.
- Use trusted repositories and inspect all commands. Looper limits writes with macOS sandbox-exec or Linux Landlock ABI 3. Linux checks protected inputs around evaluation. The sandbox does not isolate network access or hide readable files from providers.

See [Contributing](CONTRIBUTING.md) for development and tests. Looper uses the [MIT license](LICENSE). Adapted terminal code has separate [Apache 2.0 terms](src/codex/LICENSE) and [notices](src/codex/NOTICE).
