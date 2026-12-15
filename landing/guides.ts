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
        body: "Open Settings from the header or press Command+, on macOS or Ctrl+, on Linux. In General, choose the default provider and set Iterations to the maximum number of changes to try. Start with three for a short run. Changing this value does not update an existing plan.",
      },
      {
        title: "Choose a model",
        screenshot: {
          file: "providers.png",
          alt: "Provider settings with the default model and enable switch for each coding agent",
          height: 1400,
        },
        body: "In Settings → Providers, enable the providers you use and select a default model for each. Press Escape to return. In the prompt, click the model name, choose a provider icon and search by name or model ID.",
        note: "If a model is missing, check that the provider CLI is installed, signed in and available to the app. Reopen Looper after installing a provider.",
      },
      {
        title: "Draft a plan",
        screenshot: {
          file: "objective.png",
          alt: "The CSV import objective in the desktop composer with Codex selected",
          height: 1400,
        },
        body: "Describe the metric and what must keep working. For example, “Reduce peak memory during CSV imports. Keep the output identical and pass the existing import tests.” Click Draft plan or press Command+Enter on macOS or Ctrl+Enter on Linux. Drafting a plan can use provider credits.",
      },
      {
        title: "Review the commands",
        screenshot: {
          file: "plan.png",
          alt: "Evaluation plan showing the memory benchmark, test commands and protected paths",
          height: 1400,
        },
        body: "Open Full plan to inspect the setup, tests, metric and protected files. For the CSV example, confirm that every attempt reads the same input, measures peak memory and compares output with a protected fixture. If a check is missing, click Revise and describe the change. Review the updated plan before clicking Approve plan.",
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
        title: "Configure agents by role",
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
      "The metric measures what you want to improve. Checks define what must still work. Looper rejects changes that fail a check, even if the score improves.",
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
      },
      {
        title: "Measure the baseline",
        body: "After reviewing the plan, approve it and benchmark the original commit. Replace baseline with best or an iteration number to remeasure a revision without changing which one Looper keeps.",
        command: "looper approve\nlooper benchmark baseline",
        note: "Protect the benchmark inputs as well as the script. A test that reads an editable expected-output file can still reward the wrong change.",
      },
    ],
  },
  {
    slug: "monitor",
    group: "Experiments",
    title: "Managing runs",
    summary:
      "Looper runs one objective at a time per Git repository. Linked worktrees share that limit.",
    sections: [
      {
        title: "Time, iteration and cost limits",
        body: "By default, Looper stops after 20 iterations or one hour. Set --experiments and --seconds when you run looper init. Use --cost-usd only if the provider reports costs. Looper checks spending between calls, so the final call can exceed the limit.",
        command: "looper init --help",
      },
      {
        title: "Status and iteration history",
        body: "Use status for the current run, journal for individual attempts and scratchpad for findings the agents reuse. To inspect the first attempt and its patch, use iteration ID 1.",
        command:
          "looper status --json\nlooper journal\nlooper scratchpad\nlooper experiment show 1\nlooper experiment diff 1",
        note: "An inconclusive result did not clear the improvement threshold. Looper may explore a weaker candidate without replacing the best verified revision.",
      },
      {
        title: "Stop and resume",
        body: "Run looper stop, then check the status before resuming. Closing the terminal UI with q leaves background runs active.",
        command: "looper stop\nlooper status",
        note: "Continue with looper resume --background. A target, a budget limit or a lack of progress can also end a run.",
      },
    ],
  },
  {
    slug: "review",
    group: "Experiments",
    title: "Applying changes",
    summary:
      "Review the best patch before applying it. Looper leaves the changes uncommitted so you can test them locally.",
    sections: [
      {
        title: "Review the diff",
        body: "Compare the best revision with the baseline. For timing benchmarks, repeat the measurement under the same conditions. Remeasuring does not change the selected revision.",
        command: "looper diff\nlooper benchmark best",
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
    slug: "cli",
    group: "Reference",
    title: "CLI reference",
    summary:
      "Run looper from the repository root. Add --help for command options or --json for machine-readable output.",
    sections: [
      {
        title: "Create and approve a plan",
        body: "Use init to set the objective and plan to print the benchmark and its digest. To approve only the version you reviewed, pass that digest to approve. After revise changes the plan, review and approve it again.",
        command: "looper init --help\nlooper plan\nlooper approve --help",
      },
      {
        title: "Start, stop and resume runs",
        body: "Use run to start an approved objective, stop to pause it and resume to continue. Add --background to run or resume to keep working in the same terminal.",
        command: "looper status --json",
      },
      {
        title: "List and inspect iterations",
        body: "Use the ID from looper experiments to inspect the result or diff. A failed iteration may have no patch.",
        command:
          "looper experiments\nlooper experiment show 1\nlooper experiment diff 1",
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
