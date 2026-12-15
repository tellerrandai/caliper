interface Section {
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
    group: "Start here",
    title: "Your first run",
    summary:
      "Give Looper one measurable goal. Review the benchmark, let a coding agent try a few changes, then decide which changes belong in your checkout.",
    sections: [
      {
        title: "1. Choose a repository",
        body: "Start in a trusted Git repository with at least one commit. Looper uses the current commit as its baseline. Commit any work you want the agent to see. You’ll need Git, Looper and a signed-in provider CLI.",
        command: "git status --short\nlooper --version\ncodex --version",
        note: "Prefer the desktop app? Choose Open repository, select a model, enter your goal and click Draft plan. The same approval and review steps apply.",
      },
      {
        title: "2. Draft a plan",
        body: "For a Rust CLI, try reducing binary size while keeping the output identical. This example gives Codex five attempts and a 30-minute run budget. Drafting the plan calls your provider and may use credits.",
        command:
          'looper init "Reduce release binary size without changing CLI output" \\\n  --provider codex --experiments 5 --seconds 1800\nlooper plan',
      },
      {
        title: "3. Inspect the benchmark",
        body: "Read every shell command before you approve it. Does it build the right binary, count bytes and run the tests? Could an agent improve the score by deleting a feature? If a check is missing, revise the plan and inspect it again.",
        command:
          'looper revise "Check exit codes and stdout against the existing CLI fixtures"\nlooper plan',
        note: "Skip the revision if the plan already covers these checks.",
      },
      {
        title: "4. Start and monitor",
        body: "Approval authorizes the plan. Starting the run measures the baseline and begins the first iteration. The background worker continues after you close the dashboard.",
        command: "looper approve\nlooper run --background\nlooper status",
      },
      {
        title: "5. Review the result",
        body: "Once the worker finishes, inspect the journal and the cumulative diff. If no candidate cleared the benchmark, there may be nothing to apply.",
        command: "looper journal\nlooper diff",
        note: "To keep a verified improvement, run looper apply from a clean checkout at the original commit. Review and commit the changes yourself.",
      },
    ],
  },
  {
    slug: "install",
    group: "Start here",
    title: "Installation",
    summary:
      "Use the desktop app, terminal UI or local web dashboard. They share the same run history for each repository.",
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
    slug: "interfaces",
    group: "Start here",
    title: "Desktop and terminal",
    summary:
      "Choose an interface for the task at hand. You can draft a plan on the desktop, check status in the terminal and review the same diff in the browser.",
    sections: [
      {
        title: "Set your defaults",
        body: "In the desktop app, open Settings with Command and comma on macOS or Ctrl and comma on Linux. General sets the default provider and number of iterations for new objectives. Changing the default leaves the current budget intact.",
      },
      {
        title: "Choose a model",
        body: "Under Providers, enable the tools you use and choose a default model for each. Back in the composer, open the model picker, choose a provider icon and search by name or model ID. Check the selection before drafting the plan.",
        note: "The model picker uses local CLI discovery. If you have just installed a provider, confirm it runs in your shell and reopen Looper.",
      },
      {
        title: "Use the terminal UI",
        body: "Run looper from the repository. Enter takes the action shown on screen. Press j for the journal, d for the diff or the arrow keys to scroll. Press the colon key to enter a command, Escape to cancel or q to leave the interface.",
        command: "looper tui",
      },
      {
        title: "Use the browser",
        body: "Start the server from the target repository. Open the address it prints on this device. Choose another port if 4173 is busy. Stopping the web server leaves a background run active.",
        command: "looper web --port 4174",
      },
    ],
  },
  {
    slug: "providers",
    group: "Start here",
    title: "Providers and models",
    summary:
      "Looper invokes the coding agent installed on your machine. Sign in with that tool and verify it works in the terminal before starting a run.",
    sections: [
      {
        title: "Choose a provider",
        body: "Pass the provider name to --provider. The default is codex. For Claude Code use claude, for Grok Build use grok, for Antigravity use agy, and for T3 Code use t3. Use --model to pin a model ID understood by the selected CLI.",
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
        title: "Assign roles",
        body: "The verifier designs the evaluation, the orchestrator picks a hypothesis and a fresh experiment agent implements it. To use different providers, save this JSON outside the target repository and pass its path to looper init with --agents.",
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
    group: "Run experiments",
    title: "Design a benchmark",
    summary:
      "A useful benchmark makes the desired change measurable and makes shortcuts fail. Separate the score from the conditions every candidate must satisfy.",
    sections: [
      {
        title: "Use a repeatable metric",
        body: "Suppose a repository contains a committed bundle.js and a test.sh script that checks its behavior. Count bytes on stdout, require a successful test exit and protect the test from edits. Adapt these paths before running this example.",
        command: `looper init "Shrink the bundle without changing behavior" \\
  --metric 'wc -c < bundle.js' --unit bytes --direction minimize \\
  --check 'sh test.sh' --protect test.sh \\
  --samples 1 --warmups 0 --experiments 3
looper plan`,
        note: "The metric must print exactly one finite number. Send logs to stderr. Repeat --check for additional checks and --protect for other repository-relative fixtures or benchmark files.",
      },
      {
        title: "Account for noise",
        body: "One sample is enough for a deterministic file size. For latency, use a fixed workload, warm up the process and sample repeatedly. By default Looper takes three samples after one warmup. A candidate must beat the combined uncertainty margin and meet --min-gain in metric units. A 5 ms threshold on a 100 ms baseline means five milliseconds, even if the best time later falls to 70 ms.",
      },
      {
        title: "Verify independently",
        body: "After approval, measure the baseline yourself before spending iterations. Looper checks a fresh checkout. You can later repeat the measurement on best or an iteration number without promoting that revision.",
        command: "looper approve\nlooper benchmark baseline",
        note: "Protect the benchmark inputs as well as the script. A test that reads an editable expected-output file can still reward the wrong change.",
      },
    ],
  },
  {
    slug: "monitor",
    group: "Run experiments",
    title: "Monitor and control",
    summary:
      "One objective runs at a time per Git repository, including its linked worktrees. Each iteration builds on a recorded revision.",
    sections: [
      {
        title: "Set limits before starting",
        body: "The defaults are 20 iterations and 3,600 seconds. Override them with --experiments and --seconds during initialization. Add --cost-usd only for a provider that reports spending. Looper checks between calls, so one call can exceed the remaining amount.",
        command: "looper init --help",
      },
      {
        title: "Understand a decision",
        body: "The journal records the history. The scratchpad consolidates findings for future attempts. Inspect an individual iteration to connect its hypothesis to the result and patch.",
        command:
          "looper status --json\nlooper journal\nlooper scratchpad\nlooper experiment show 1\nlooper experiment diff 1",
        note: "An inconclusive result did not clear the improvement threshold. Looper may explore a weaker candidate without replacing the best verified revision.",
      },
      {
        title: "Pause and continue",
        body: "Request a stop and wait for status to show the worker has stopped. Resume the same objective when you are ready. Closing the terminal UI with q leaves a background worker running.",
        command: "looper stop\nlooper status",
        note: "Continue with looper resume --background. A target, a budget limit or a lack of progress can also end a run.",
      },
    ],
  },
  {
    slug: "review",
    group: "Run experiments",
    title: "Review and apply",
    summary:
      "Looper keeps the best verified revision separate from your checkout. Applying a result is an explicit decision.",
    sections: [
      {
        title: "Inspect the cumulative patch",
        body: "Review the changes against the original baseline. Recheck the score under comparable conditions, especially for timings. A new measurement leaves the recorded winner unchanged.",
        command: "looper diff\nlooper benchmark best",
      },
      {
        title: "Apply to the original commit",
        body: "Finish or stop the run first. Confirm the working tree is clean and HEAD still matches the baseline. Apply the patch, inspect the files and run your own tests before committing.",
        command: "git status --short\nlooper apply\ngit status --short",
        note: "For automation, pass --expected with the reviewed best revision to looper apply. The command refuses a different winner.",
      },
      {
        title: "Start another objective",
        body: "Once you have committed the changes you want, archive the objective. You can also archive without applying anything. Looper retains the run history and frees the repository for a new goal.",
        command: "looper archive",
      },
    ],
  },
  {
    slug: "cli",
    group: "Reference",
    title: "CLI reference",
    summary:
      "Run these commands inside your repository. Add --help to inspect a command before using it. Use --json to read results from a script.",
    sections: [
      {
        title: "Plan and approve",
        body: "init creates the objective. Set --provider and --model for all roles, or use --agents for per-role settings. plan prints the method and its digest. revise replaces the evaluation and requires approval again. Pass the reviewed digest to approve to reject a plan that changed since review.",
        command: "looper init --help\nlooper plan\nlooper approve --help",
      },
      {
        title: "Control the worker",
        body: "run starts an approved objective. stop requests a pause and resume continues. Both run and resume accept --background. Check status before starting another worker.",
        command: "looper status --json",
      },
      {
        title: "Inspect an iteration",
        body: "experiments lists the attempts. Use the numeric ID with experiment show to read a record or experiment diff to see the patch. A failed attempt may have no revision. The example uses iteration 1.",
        command:
          "looper experiments\nlooper experiment show 1\nlooper experiment diff 1",
      },
      {
        title: "Measure and apply",
        body: "benchmark accepts baseline, best or an iteration ID. It defaults to best. diff shows the cumulative patch. apply accepts --expected to guard against a change to the best revision. archive closes the objective without deleting its history.",
        command: "looper benchmark --help\nlooper diff\nlooper apply --help",
      },
    ],
  },
  {
    slug: "troubleshooting",
    group: "Reference",
    title: "Troubleshooting",
    summary:
      "Start with looper status --json in the affected repository. It identifies the active state directory and gives you a snapshot without starting another run.",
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
        title: "Apply refuses my checkout",
        body: "Check for uncommitted changes and compare HEAD with the baseline. Preserve your edits before returning to the original commit. If the branch has moved, inspect looper diff and reconcile the change manually.",
      },
      {
        title: "Storage and sandbox limits",
        body: "State under ~/.looper/projects/ can include source, patches and provider output. To move new runs, set LOOPER_HOME outside the repository. Looper restricts writes with macOS sandbox-exec or Linux Landlock ABI 3. Providers may still read accessible files and reach the network. Only run plans and repositories you trust.",
      },
    ],
  },
];
