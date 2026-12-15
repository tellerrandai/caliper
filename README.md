# Looper

Looper runs one optimization experiment at a time in a Git repository. Give it a measurable goal, review the proposed benchmark, and let it try changes in disposable worktrees. Looper reruns the checks and measurements itself. You decide whether to apply the best verified diff.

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

Use `looper stop` and `looper resume --background` to interrupt and continue. A run can finish on a target, a limit, or lack of progress. Inspect a completed iteration with `looper experiment show 1`.

```sh
looper diff
looper benchmark best
```

If you want the change, run `looper apply`. The checkout must be clean and still at the baseline commit. Review and commit the resulting working tree changes yourself. Run `looper archive` to keep the history and free the repository for another objective.

## How Looper decides

1. The verifier proposes an evaluation. You can also supply a numeric shell command with `--metric`, repeat `--check` for correctness, and identify benchmark files with `--protect`.
2. The orchestrator reads previous results and chooses a hypothesis. A fresh agent implements it and records exploratory measurements.
3. Looper checks out the candidate again, validates protected inputs, runs the checks, and samples the metric. A gain must exceed the combined uncertainty margin and meet the minimum gain. An inconclusive result can trigger more samples.
4. The engine saves the decision, updates the best revision when warranted, and removes the worktree. Limited follow-up iterations can explore a weaker candidate without displacing the best result.

## Limits and storage

- One objective is active per Git repository, including linked worktrees. Defaults are 20 iterations and 3,600 seconds. See `looper init --help` for model, sampling, disk, and cost options.
- Provider calls use your existing account. A cost limit depends on provider reporting and is checked between calls. A single call can exceed the remaining amount.
- State lives under `~/.looper/projects/`. Looper still reads existing project directories and the home override from v0.1.0. Set `LOOPER_HOME` to a directory outside the target repository to relocate it. `looper status --json` shows the active directory. It can contain private code, provider output, and patches.
- Use trusted repositories and inspect all commands. Looper limits writes with macOS sandbox-exec or Linux Landlock ABI 3. Linux checks protected inputs around evaluation. The sandbox does not isolate network access or hide readable files from providers.

See [Contributing](CONTRIBUTING.md) for development and tests. Looper uses the [MIT license](LICENSE). Adapted terminal code has separate [Apache 2.0 terms](src/codex/LICENSE) and [notices](src/codex/NOTICE).
