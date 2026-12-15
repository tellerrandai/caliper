import { installCommand } from "./guides.ts";

export const setupPrompt = `Help me install and set up the Looper CLI on my computer. I don't need a project yet.

If you have terminal access to my computer, run the checks there. Otherwise, ask which operating system I use and walk me through the commands one step at a time. Don't install Looper in a remote sandbox.

1. Check for Git, curl, and an existing Looper installation. If Looper is missing and I'm on macOS or glibc Linux (ARM64 or x86_64), use the official installer:

${installCommand}

2. Make sure the install directory (default ~/.local/bin) is on my PATH. Verify with looper --version and looper init --help. Explain any steps needed so the command works in a new terminal.

3. Help me choose a coding agent supported by the installed version. Check that its CLI is available and guide me through sign-in if needed. Keep credentials out of chat.

Summarize what's ready and anything still missing. Then ask whether I want to set up a first run. If so, ask which Git repository to use and what I want to improve. Wait for my answer before accessing a project or starting a paid agent call.

Quickstart: https://looper.tellerrand.ai/docs/quickstart`;
