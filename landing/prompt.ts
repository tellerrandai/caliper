import { installCommand } from "./guides.ts";

export const setupPrompt = `Install the Looper CLI and help me set up this Git repository for a first optimization run.

1. Check for Git and an existing Looper installation. If Looper is missing, confirm this is macOS or glibc Linux on x86_64 or ARM64, then run the official installer:

${installCommand}

2. Add the install directory (default ~/.local/bin) to this session's PATH if needed. Verify with looper --version and looper init --help. Tell me if I need to update my shell profile.

3. Confirm this is a trusted Git repository with a commit. If unsure, ask me where to work. Check git status --short and looper status. Preserve my changes. If there's already an objective, summarize it and stop.

4. Identify a supported, signed-in coding agent. Ask me to choose if there are several, or guide me through sign-in if needed. Never ask me to paste credentials into chat.

5. Suggest a measurable goal and a test that protects existing behavior. Confirm the goal and provider with me before calling the agent, since that can incur charges. Then substitute the agreed values in:

looper init "<goal>" --provider <provider> --experiments 5 --seconds 1800
looper plan

Show me the proposed benchmark, tests, and limits. Stop for my review before approving the plan, running experiments, or applying changes.

Reference: https://looper.tellerrand.ai/docs/quickstart`;
