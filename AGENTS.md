# Working on Caliper

Start with [CONTRIBUTING.md](CONTRIBUTING.md) for setup and checks. Check the working tree before editing. Keep one logical change per commit, with a short subject and no body.

## Code map

- `src/main.rs` dispatches commands. `src/ui.rs` and `src/web.rs` expose terminal and local web interfaces.
- `src/engine.rs` controls iteration and acceptance. `src/model.rs` defines plans and persisted state.
- `src/agents.rs` and `src/process.rs` handle provider calls and execution boundaries. `src/store.rs` manages history, locks and worktrees.
- `web/` contains the Solid dashboard. Rebuild generated files with Bun before compiling Rust. Preserve third-party notices.

## Invariants

Keep one active objective per repository and run experiments sequentially. Protect the reviewed measurement method. A revised plan needs fresh approval. Only Caliper's independent measurements can promote a candidate. Preserve the journal and scratchpad when cleaning worktrees. Never apply an experiment to the user's checkout without an explicit request.

Exercise lifecycle changes in `tests/lifecycle.rs` with fake providers, including failure and resume paths. Run the checks in the contributing guide. Avoid live provider calls during routine tests. Keep credentials, private repositories and run histories out of fixtures and logs.

Release only on explicit instruction after a meaningful batch of changes. Follow the 0.x version policy in the contributing guide.
