# Working on Looper

Start with [CONTRIBUTING.md](CONTRIBUTING.md) for setup and checks. Check the working tree before editing. Keep one logical change per commit, with a short subject and no body.

## Code map

- `src/lib.rs` dispatches commands. `src/agent_cli.rs` (`errors.rs`, `events.rs`) implements the noninteractive agent CLI (`status`, `start`, `pause`, `stop`, `results`, `events`). `src/ui.rs` and `src/web.rs` expose terminal and local web interfaces.
- `src/engine.rs` controls iteration and acceptance. `src/evaluation.rs` runs checks, metrics, and read-only qualitative rubrics. `src/model.rs` defines plans and persisted state.
- `src/agents.rs` and `src/process.rs` handle provider calls and execution boundaries. `src/store.rs` and `src/history.rs` manage worktrees, locks, and read-only experiment history (`history.jsonl`).
- `web/` contains the Solid dashboard. `landing/` contains the website and docs sources (`landing/guides.ts`, `landing/resources.ts`). Rebuild generated `web/` files with Bun before compiling Rust. Preserve third-party notices.
- `src/config.rs` resolves external settings and instructions. Exercise inheritance and repository isolation in `tests/config.rs`.

## Invariants

Keep one active objective per repository and run experiments sequentially. Protect the reviewed evaluation method. A revised plan needs fresh approval, and `start`/`run` must never approve implicitly. Only Looper's independent evaluation (checks, metrics, and/or read-only rubric verification) can promote a candidate. Preserve `journal.md`, `scratchpad.md`, `history.jsonl`, and `events.jsonl` when cleaning worktrees, and keep `$LOOPER_RUN` read-only to agent processes. Never apply an experiment to the user's checkout without an explicit request.

Exercise lifecycle, agent CLI, and evaluation changes in `tests/lifecycle.rs`, `tests/agent_cli.rs`, and `tests/evaluation.rs` with fake providers, including failure and resume paths. Run the checks in the contributing guide. Avoid live provider calls during routine tests. Keep credentials, private repositories and run histories out of fixtures and logs.

Release only on explicit instruction after a meaningful batch of changes. Follow the 0.x version policy in the contributing guide.
