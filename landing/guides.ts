interface Section {
  screenshot?: { file: string; alt: string; height: number };
  title: string;
  body: string;
  command?: string;
  note?: string;
}
interface Guide {
  slug: string;
  title: string;
  group: string;
  summary: string;
  sections: Section[];
}
export const installCommand =
  "curl -fsSL https://raw.githubusercontent.com/tellerrandai/looper/main/install.sh | sh";
export const guides: Guide[] = [
  {
    slug: "quickstart",
    group: "Getting started",
    title: "Quickstart",
    summary:
      "Use Codex to reduce the size of a Rust CLI without changing its output. This example allows five iterations and 30 minutes.",
    sections: [
      {
        title: "1. Check prerequisites",
        body: "Install Git, Looper and Codex. Sign in to Codex, then open a trusted Rust repository. Looper starts from HEAD, so commit any changes you want it to test.",
        command: "git status --short\nlooper --version\ncodex --version",
        note: "In the desktop app, select Open repository, choose a model, enter the goal below and click Draft plan.",
      },
      {
        title: "2. Create a plan",
        body: "Run looper init to ask Codex for a benchmark and tests. This uses your provider account and may incur charges. Run looper plan to see the proposed commands.",
        command:
          'looper init "Reduce release binary size without changing CLI output" \\\n  --provider codex --experiments 5 --seconds 1800\nlooper plan',
      },
      {
        title: "3. Review the benchmark",
        body: "Check that the commands build the release binary, measure its size in bytes and test the CLI output. If the plan omits a check, request a revision.",
        command:
          'looper revise "Check exit codes and stdout against the existing CLI fixtures"\nlooper plan',
        note: "Skip the revision if the plan already covers these checks.",
      },
      {
        title: "4. Approve and start the run",
        body: "Looper measures the baseline before testing changes. The background worker keeps running when you close the dashboard.",
        command: "looper approve\nlooper run --background\nlooper status",
      },
      {
        title: "5. Review the changes",
        body: "The journal lists each attempt and its result. The diff shows all changes from HEAD to the best verified version. If nothing improved, the diff is empty.",
        command: "looper journal\nlooper diff",
        note: "To keep a verified improvement, run looper apply from a clean checkout at the original commit. Review and commit the changes yourself.",
      },
    ],
  },
  {
    slug: "install",
    group: "Getting started",
    title: "Installation",
    summary:
      "Install the CLI for terminal and browser access, or download the desktop app. Both require Git and a signed-in coding agent.",
    sections: [
      {
        title: "Install the CLI",
        body: "On macOS or glibc Linux, the installer selects the binary for your architecture, checks its SHA-256 digest and runs its version command before replacing the existing binary.",
        command:
          installCommand +
          '\nexport PATH="$HOME/.local/bin:$PATH"\nlooper --version',
        note: "Add the export line to your shell profile to keep it across sessions. The CLI installer includes the terminal and web interfaces. Download the desktop app separately.",
      },
      {
        title: "Install the desktop app",
        body: "Use Download Looper on the home page. On macOS 14 or later, unzip the matching Apple silicon or Intel build and move Looper.app to Applications. The macOS builds are unsigned and not notarized. On Debian-based Linux, choose the package for your CPU and use a system with WebKitGTK 4.1.",
      },
      {
        title: "Open a project",
        body: "In the desktop app, use Command+O on macOS or Ctrl+O on Linux. For the terminal UI, run looper inside the repository. To use the browser, start the local dashboard and open http://127.0.0.1:4173.",
        command: "looper web --port 4173",
      },
      {
        title: "Build the CLI from source",
        body: "Install Git and rustup first. The checkout pins the Rust toolchain and includes the built dashboard. Run the resulting binary from the project you want to optimize.",
        command:
          "git clone https://github.com/tellerrandai/looper.git\ncd looper\ncargo build --release --locked\n./target/release/looper --version",
      },
    ],
  },
  {
    slug: "desktop",
    group: "Getting started",
    title: "Desktop app",
    summary:
      "Open a Git repository, choose a coding agent and review changes in the macOS or Linux app. The desktop app runs locally without a separate Looper CLI or web server.",
    sections: [
      {
        title: "Install Looper",
        body: "Select Download Looper on the home page. On macOS 14 or later, choose Apple silicon or Intel, unzip the download and move Looper.app to Applications. On Debian-based Linux, install the package for your CPU. Linux requires WebKitGTK 4.1.",
        note: "The macOS builds are unsigned and not notarized. Check the release checksum before opening the app. You also need Git and a signed-in coding agent CLI.",
      },
      {
        title: "Open a repository",
        body: "Click Open repository and choose a trusted Git project with at least one commit. Looper remembers your selection. To switch projects, click the repository name in the header or press Command+O on macOS or Ctrl+O on Linux.",
        note: "Looper starts from the current commit. Commit any changes you want it to evaluate. If a run already exists, Looper opens its dashboard.",
      },
      {
        title: "Configure providers and iterations",
        body: "Open Settings from the header or press Command+, on macOS or Ctrl+, on Linux. In General, choose Global for defaults across repositories or Project for the selected repository. Set the default provider, model and iteration limit. Changes apply to future plans.",
      },
      {
        title: "Choose a model",
        screenshot: {
          file: "providers.png",
          alt: "Provider settings with the default model and enable switch for each coding agent",
          height: 1400,
        },
        body: "In Settings → Providers, enable the providers you use. To change the model for one run, select it in the composer. This overrides all three roles for that run. Reset the override to use your configured roles again.",
        note: "If a model is missing, check that the provider CLI is installed, signed in and available to the app. Reopen Looper after installing a provider.",
      },
      {
        title: "Assign models to roles",
        body: "Open Settings → Roles. Choose a provider and model for the orchestrator, experiment agent and verifier. For example, choose a stronger model to plan experiments and a cheaper one to implement them. Reset a project override to inherit the global choice.",
        note: "The composer shows Configured roles when the agents differ. Review the three assignments before approving the plan.",
      },
      {
        title: "Add instructions",
        body: "In Settings → Instructions, select Global, Project or Loop and save your guidance. Loop is available during an active run. Use it to answer an orchestrator question before resuming. Looper stores these instructions outside the checkout.",
      },
      {
        title: "Draft a plan",
        screenshot: {
          file: "objective.png",
          alt: "The CSV import objective in the desktop composer with Codex selected",
          height: 1400,
        },
        body: "Describe the metric and what must keep working. For example, “Reduce peak memory during CSV imports. Keep the output identical and pass the existing import tests.” Click Draft plan or press Command+Enter on macOS or Ctrl+Enter on Linux. The run view shows progress while the agent drafts the plan. Drafting can use provider credits.",
      },
      {
        title: "Review the commands",
        screenshot: {
          file: "plan.png",
          alt: "Evaluation plan showing the memory benchmark, test commands and protected paths",
          height: 1400,
        },
        body: "The plan opens in the run view. Check the models, setup commands, tests and protected files. For the CSV example, each attempt should read the same input and compare its output with a protected fixture. Edit fields directly and click Save plan. To request changes instead, expand Ask the verifier to revise, describe the change and click Revise. Review the saved plan before clicking Approve plan.",
      },
      {
        title: "Start and monitor a run",
        screenshot: {
          file: "results.png",
          alt: "Six iterations reducing peak memory from 860 MB to 312 MB in the sample project",
          height: 1860,
        },
        body: "Click Start run. Baseline shows the measurement for the original commit. Best shows the best verified score, and Gain compares the two. Click an iteration to inspect its hypothesis, outcome and measurement. Open Journal for the full history or Scratchpad for findings the next agent can use.",
        note: "Click Stop to pause a run. Wait for the worker to stop before clicking Resume. Closing the window leaves a background worker running.",
      },
      {
        title: "Apply or discard changes",
        screenshot: {
          file: "diff.png",
          alt: "Review changes dialog showing a patch that streams CSV records and the Apply changes button",
          height: 1400,
        },
        body: "Open Diff to review the patch against the original commit. If you want to keep it, stop the run, confirm the checkout is clean and still at the baseline, then click Apply changes. Run your own tests and commit the changes in Git.",
        note: "To finish without changing the checkout, click Archive after the worker stops. This keeps the history and lets you start a new objective.",
      },
      {
        title: "Adjust the display",
        body: "In Settings → Appearance, turn off Animate logo to disable the animation above the prompt. Turn on Wrap long lines in previews to read long commands or patches without scrolling sideways.",
      },
    ],
  },
  {
    slug: "interfaces",
    group: "Getting started",
    title: "Terminal and web",
    summary:
      "All three interfaces share the same run history. You can start a run in the desktop app and check its progress from the terminal.",
    sections: [
      {
        title: "Terminal shortcuts",
        body: "Run looper in the repository. Press Enter for the action shown, j for the journal or d for the diff. Use the arrow keys to scroll. Press the colon key to enter a command, Escape to cancel or q to quit.",
        command: "looper tui",
      },
      {
        title: "Local dashboard",
        body: "Run looper web in the repository and open the URL it prints. The default port is 4173. To use a different port, pass --port as shown below. Stopping the server leaves background runs active.",
        command: "looper web --port 4174",
      },
    ],
  },
  {
    slug: "providers",
    group: "Getting started",
    title: "Providers and models",
    summary:
      "Looper uses the coding agent CLIs installed on your machine. Sign in to the CLI you want to use before starting a run.",
    sections: [
      {
        title: "Provider and model flags",
        body: "Use --provider to select codex (default), claude, grok, agy (Antigravity), t3 or opencode. Pass the model ID your provider accepts to --model.",
        command:
          'looper init "Reduce peak memory during CSV import" --provider claude --model sonnet',
      },
      {
        title: "OpenCode",
        body: "OpenCode support is available on main. Build Looper from source if your installed version does not list opencode in looper init --help. Install OpenCode, connect a provider and use opencode models to find its provider/model IDs. Omit --model to use the OpenCode default.",
        command:
          'opencode models\nlooper init "Reduce build time" --provider opencode',
        note: "Use an OpenCode version with run --auto support. Looper requests automatic permission approval inside its native sandbox. OpenCode still enforces explicit denials.",
      },
      {
        title: "T3 Code",
        body: "Use a provider/model ID with codex, claudeAgent, cursor or antigravity. Each call starts a temporary local T3 host. Your desktop threads and custom settings stay separate. Without --model the CLI uses the fresh project’s default. T3 does not report costs, so set time and iteration limits.",
      },
      {
        title: "Set defaults outside your repository",
        body: "Run looper config --json in your checkout to see the resolved roles, budget and file paths. Use ~/.looper/config.toml for global defaults and paths.project_config for overrides specific to this repository. For example, use Opus to choose experiments, Sonnet to implement them and Codex to verify results.",
        command: `[roles.orchestrator]
provider = "claude"
model = "opus"

[roles.experiment]
provider = "claude"
model = "sonnet"

[roles.verification]
provider = "codex"`,
        note: "Switching providers clears the inherited model and effort. New defaults apply to future plans. Existing plans keep their recorded roles and budget.",
      },
      {
        title: "Give agents persistent instructions",
        body: "Place instructions.md beside config.toml. Looper reads global, project and loop instructions in that order on each agent call. Use paths.loop_instructions for guidance that should expire when you archive this run.",
      },
      {
        title: "Override roles for a single plan",
        body: "The verifier defines the benchmark, the orchestrator decides what to try next, and the experiment agent edits the code. To assign a provider to each role, save this JSON outside the repository and pass its path to looper init --agents.",
        command: JSON.stringify(
          {
            orchestrator: { provider: "codex" },
            experiment: { provider: "claude", model: "sonnet" },
            verification: { provider: "codex" },
          },
          null,
          2,
        ),
      },
    ],
  },
  {
    slug: "benchmarks",
    group: "Experiments",
    title: "Benchmarks",
    summary:
      "Evaluate experiments with a numeric metric, deterministic checks, a qualitative rubric, or a combination of all three. Looper runs every evaluation independently in a fresh checkout.",
    sections: [
      {
        title: "Define a metric and checks",
        body: "This example minimizes the size of bundle.js in bytes. The test script must exit successfully, and the agent cannot edit it. Replace both paths with files committed to your repository.",
        command: `looper init "Shrink the bundle without changing behavior" \\
  --metric 'wc -c < bundle.js' --unit bytes --direction minimize \\
  --check 'sh test.sh' --protect test.sh \\
  --samples 1 --warmups 0 --experiments 3
looper plan`,
        note: "The metric must print exactly one finite number. Send logs to stderr. Repeat --check for additional checks and --protect for other repository-relative fixtures or benchmark files.",
      },
      {
        title: "Sampling and minimum gain",
        body: "One sample is enough for file size. For latency, use a fixed workload and repeat the measurement. Looper defaults to one warmup and three samples. An improvement must exceed the combined uncertainty of both measurements and meet --min-gain. If the metric is in milliseconds, --min-gain 5 requires a reduction of at least 5 ms when minimizing latency.",
        note: "Numeric --target and --min-gain options require --metric. An inconclusive metric reading can trigger extra samples up to twice the sample count.",
      },
      {
        title: "Checks-only runs",
        body: "Use --checks-only when passing deterministic commands is the goal and a numeric score would be artificial. Repeat --check for each command that must exit 0, or pass --checks-only without --check to let the verification agent draft checks for your review.",
        command: `looper init "Fix failing integration tests" \\
  --checks-only \\
  --check 'cargo test --test api' \\
  --check 'cargo test --test auth' \\
  --protect tests/api.rs --protect tests/auth.rs
looper plan`,
        note: "Checks-only runs allow a failing baseline and promote partial progress as additional checks pass without breaking already-passing ones. The run succeeds once all checks pass. --checks-only cannot be combined with --metric, --rubric, --target or --min-gain.",
      },
      {
        title: "Qualitative rubrics",
        body: "Use repeatable --rubric criteria when quality cannot be reduced to a number. Add --rubric-instructions for extra review guidance. After each candidate is committed, Looper runs its verification agent read-only against the fresh checkout, the diff from best, and any check or metric outputs.",
        command: `looper init "Improve CLI error messages" \\
  --check 'cargo test' \\
  --rubric 'Errors explain what failed and how to fix it' \\
  --rubric 'No unwrap or panic in CLI argument handling' \\
  --rubric-instructions 'Verify directly against src/ and test output' \\
  --protect tests/cli.rs
looper plan`,
        note: "The verifier must assess every reviewed criterion with concrete repository evidence and never invents numeric scores. Missing evidence, verifier failures or regressing a previously met criterion block promotion.",
      },
      {
        title: "Combining evaluation signals",
        body: "Looper runs setup, validates protected paths against the baseline, runs checks, samples the metric when configured, and runs rubric verification when configured. Promotion requires improvement in at least one active dimension with no failure or regression in any other. Only Looper’s independent evaluation can update the best revision.",
        note: "When a numeric metric is present, baseline checks must pass before optimization starts. A run stops with status success once all active checks pass, any metric target is reached with its confidence interval, and all rubric criteria are satisfied.",
      },
      {
        title: "Measure the baseline",
        body: "After reviewing the plan, approve it and benchmark the original commit. Replace baseline with best or an iteration number to remeasure a revision without changing which one Looper keeps.",
        command: "looper approve\nlooper benchmark baseline",
        note: "Protect the benchmark inputs as well as the script. For metric-only plans, benchmark prints the metric reading; for checks-only or rubric plans, it prints the full evaluation object.",
      },
    ],
  },
  {
    slug: "monitor",
    group: "Experiments",
    title: "Managing runs",
    summary:
      "Looper runs one objective at a time per Git repository and records read-only experiment history for review and reuse.",
    sections: [
      {
        title: "Time, iteration and cost limits",
        body: "By default, Looper stops after 20 iterations or one hour. Set --experiments and --seconds when you run looper init. Use --cost-usd only if the provider reports costs. Looper checks spending between calls, so the final call can exceed the limit.",
        command: "looper init --help",
      },
      {
        title: "Orchestrator decisions",
        body: "The orchestrator can test a new idea from the best revision, revisit a previous iteration, request an independent recheck, pause for input or finish. It cannot promote a revision directly. Looper saves each recheck separately and keeps the original result.",
        note: "Use --explore 0 to restrict new experiments to the best revision. If the orchestrator pauses, read the status message, add guidance to the loop instructions and run looper resume.",
      },
      {
        title: "Status and iteration history",
        body: "Use status for the current run, results for structured metrics and evaluations, journal for chronological logs and scratchpad for consolidated notes. Pass search text to journal to filter entries, or inspect an iteration and its patch by ID.",
        command:
          'looper status --json\nlooper results --limit 5 --json\nlooper journal search "Improved"\nlooper scratchpad\nlooper experiment show 1\nlooper experiment diff 1',
        note: "An inconclusive result did not clear the improvement threshold. Looper may explore a weaker candidate without replacing the best verified revision.",
      },
      {
        title: "Read-only experiment history",
        body: "Each run directory stores plan.json, run.json, journal.md, scratchpad.md, events.jsonl, history.jsonl, baseline-evaluation-<version>.json and per-experiment directories under experiments/NNNNNN/ (idea.json, report.md, changes.patch, evaluation.json and result.json). history.jsonl indexes one compact JSON record per completed experiment with its method_version, hypothesis, parent, revision, outcome, score and reason.",
        note: "Looper passes the run directory in $LOOPER_RUN and its executable in $LOOPER_BIN to agent processes. $LOOPER_RUN stays read-only inside the sandbox so agents can search history.jsonl, inspect reevaluated-evaluation-<version>.json after plan revisions, and run experiment show or experiment diff without mutating run state.",
      },
      {
        title: "Pause, stop and resume",
        body: "Use pause --wait to stop cleanly at the next checkpoint and leave the run paused, or stop --wait to stop an active worker or transition a paused run to stopped. Closing the terminal UI with q leaves background runs active.",
        command: "looper pause --wait\nlooper stop --wait\nlooper status",
        note: "Continue a paused, stopped, interrupted or blocked run with looper resume --background. A target, a budget limit or a lack of progress can also end a run.",
      },
    ],
  },
  {
    slug: "review",
    group: "Experiments",
    title: "Applying changes",
    summary:
      "Review the best patch before applying it. Looper never edits your working tree during a run and leaves applied changes uncommitted so you can test them locally.",
    sections: [
      {
        title: "Review the diff and results",
        body: "Compare the best revision with the baseline using diff or results --include-diff. For timing benchmarks, repeat the measurement under the same conditions. Remeasuring does not change the selected revision.",
        command:
          "looper diff\nlooper results --include-diff --json\nlooper benchmark best",
        note: "When can_apply is true, looper results includes the exact apply_command pinned to the best revision.",
      },
      {
        title: "Apply the patch",
        body: "Finish or stop the run first. Confirm the working tree is clean and HEAD still matches the baseline. Apply the patch, inspect the files and run your own tests before committing.",
        command: "git status --short\nlooper apply\ngit status --short",
        note: "For automation, pass --expected with the reviewed best revision to looper apply. The command refuses a different winner.",
      },
      {
        title: "Archive a run",
        body: "Archive the objective when you finish reviewing it, even if you decide to discard the patch. Looper keeps the history and lets you start a new objective.",
        command: "looper archive",
      },
    ],
  },
  {
    slug: "agents",
    group: "Reference",
    title: "Agent CLI",
    summary:
      "Drive approved Looper runs noninteractively from coding agents or scripts with JSON output, structured lifecycle events, read-only results and typed error codes.",
    sections: [
      {
        title: "Manual approval and noninteractive start",
        body: "Pass --json to any noninteractive command. Running looper --json with no subcommand returns status; interactive tui and web commands fail with interactive_unsupported. After init drafts or records a plan, inspect looper plan --json and have a human explicitly approve the reviewed digest before calling looper start.",
        command: `looper init "Lower search latency" \\
  --metric 'sh bench.sh' --unit ms --direction minimize \\
  --check 'sh test.sh' --protect bench.sh --protect test.sh --json
looper plan --json
# Set DIGEST to the reviewed plan digest.
looper approve "$DIGEST" --json
looper start --background --digest "$DIGEST" --json`,
        note: "looper start requires an approved plan in ready state and never approves implicitly, even when --digest matches. Revising or editing plan.json changes the digest and invalidates approval for start, run, resume, benchmark and apply.",
      },
      {
        title: "Check status and stream events",
        body: "Use looper status --json for current state, approval flags, can_start, can_resume, can_apply, next_action and the latest event_seq. Use looper events to read or follow events.jsonl with --since, --limit, --kind prefix filtering, --ndjson, --follow and --timeout-ms.",
        command:
          "looper status --json\nlooper events --since 0 --kind experiment. --json\nlooper events --since 0 --follow --timeout-ms 60000",
        note: "With --follow, Looper streams NDJSON events until the active worker settles, --limit is reached or --timeout-ms expires (0 waits indefinitely). Event types cover plan.initialized, plan.revised, plan.approved, run.started, run.resumed, baseline.measured, experiment.started, experiment.committed, experiment.completed, run.pause_requested, run.paused, run.stop_requested, run.stopped, run.blocked, run.finished, run.applied and run.archived.",
      },
      {
        title: "Pause, stop and resume",
        body: "Use pause --wait to pause cleanly at the next checkpoint and wait for the worker to persist paused state. Use stop --wait to stop an active worker or transition a paused run to stopped. Continue any paused, stopped, interrupted or blocked run with resume --background.",
        command:
          "looper pause --wait --timeout-ms 10000 --json\nlooper stop --wait --json\nlooper resume --background --json",
        note: "Without --wait, pause and stop return immediately with settled: false and status pausing or stopping. --timeout-ms defaults to 10000.",
      },
      {
        title: "Inspect results and apply explicitly",
        body: "looper results returns baseline and best readings or evaluations, method metadata, outcome counts, experiments and whether the winner can be applied. Pass --include-diff for the cumulative unified diff, --include-reports for per-experiment Markdown reports and --limit to bound returned experiments.",
        command:
          "looper results --include-diff --include-reports --limit 5 --json",
        note: "Looper never modifies the working tree during a run (start reports applied: false). After review, use looper apply --expected with the reviewed revision on a clean checkout still at the baseline commit.",
      },
      {
        title: "Structured errors and exit codes",
        body: "When --json or --ndjson is passed, argument and runtime errors print a single JSON object on stdout and exit with a typed status code.",
        command: JSON.stringify(
          {
            error: "Review plan.json with looper plan, then run looper approve",
            code: "approval_required",
            retryable: false,
            hint: "Review with `looper plan --json`, then explicitly approve with `looper approve <digest>`.",
            exit_code: 3,
          },
          null,
          2,
        ),
        note: "Exit codes: 1 provider or runtime error (provider_error is retryable), 2 invalid arguments, plan, budget, non-Git repo or interactive_unsupported, 3 approval_required or plan_digest_mismatch, 4 lifecycle state error (not_initialized, already_initialized, already_running, not_running, invalid_state, pending_experiment), 5 busy lock (retryable), 6 apply precondition (no_improvement, dirty_working_tree, head_moved, best_revision_changed), 7 wait_timeout (retryable).",
      },
    ],
  },
  {
    slug: "cli",
    group: "Reference",
    title: "CLI reference",
    summary:
      "Run looper from the repository root. Add --help for command options or --json for machine-readable output.",
    sections: [
      {
        title: "Create and approve a plan",
        body: "Use init to set the objective with --metric, --checks-only, --check, --rubric, --rubric-instructions and --protect, then plan to print the evaluation and its digest. Pass that digest to approve to pin your review. After revise changes the plan, review and approve it again.",
        command: "looper init --help\nlooper plan\nlooper approve --help",
      },
      {
        title: "Start, control and stream runs",
        body: "Use start (--background, --digest) or run (--background) to begin an approved objective, pause (--wait, --timeout-ms) to pause at a checkpoint, stop (--wait, --timeout-ms) to stop an active or paused run and resume (--background) to continue. Use status and events (--since, --limit, --kind, --ndjson, --follow, --timeout-ms) to track progress.",
        command:
          "looper start --help\nlooper pause --help\nlooper status --json\nlooper events --help",
      },
      {
        title: "Inspect results and history",
        body: "Use results (--include-diff, --include-reports, --limit) for structured summaries, experiments and experiment show/diff for individual iterations, journal (or journal search) for logs and scratchpad (--set) for notes. A failed iteration may have no patch.",
        command:
          "looper results --help\nlooper experiments\nlooper experiment show 1\nlooper experiment diff 1",
      },
      {
        title: "Benchmark and apply revisions",
        body: "Pass baseline, best or an iteration ID to benchmark. The default is best. Use diff to review the patch, then apply --expected with the revision you reviewed. Run archive to close the objective and keep its history.",
        command: "looper benchmark --help\nlooper diff\nlooper apply --help",
      },
    ],
  },
  {
    slug: "troubleshooting",
    group: "Reference",
    title: "Troubleshooting",
    summary:
      "Run looper status --json in the affected repository to check the run status and find its state directory.",
    sections: [
      {
        title: "Provider command not found",
        body: "Check the provider executable in the same environment that launches Looper. Confirm the tool is signed in and the chosen model is available. If you changed PATH, restart the app or shell.",
        command: "command -v looper\ncommand -v codex",
      },
      {
        title: "The score is missing or invalid",
        body: "Run the metric command manually in a fresh checkout of the baseline. Verify its dependencies, exit code and stdout. Move setup into the plan, redirect diagnostic logs to stderr and request a revision if the command is wrong. Review and approve the new plan.",
      },
      {
        title: "An objective is already active",
        body: "Linked worktrees share an objective. Inspect the existing run before resuming or archiving it. Do not delete the state directory to clear a lock.",
      },
      {
        title: "Cannot apply the patch",
        body: "Check for uncommitted changes and compare HEAD with the baseline. Preserve your edits before returning to the original commit. If the branch has moved, inspect looper diff and reconcile the change manually.",
      },
      {
        title: "Storage and sandbox limits",
        body: "State under ~/.looper/projects/ can include source, patches and provider output. To move new runs, set LOOPER_HOME outside the repository. Looper restricts writes with macOS sandbox-exec or Linux Landlock ABI 3. Providers may still read accessible files and reach the network. Only run plans and repositories you trust.",
      },
    ],
  },
];
