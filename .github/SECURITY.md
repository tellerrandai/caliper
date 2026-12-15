# Security policy

## Report a vulnerability

[Report a vulnerability privately on GitHub](https://github.com/tellerrandai/looper/security/advisories/new). Keep the details out of public issues, discussions, and pull requests.

If possible, reproduce the problem in a small test repository. Include these details in your report.

- Looper version or commit, operating system, and whether you used the CLI or desktop app
- Provider CLI and version, if relevant
- Steps to reproduce, what you expected, and what happened
- What someone could access or change and what permissions they would need

Remove credentials, private paths, prompts, and proprietary code from examples. Avoid attaching your Looper state directory, journal, or raw logs. They can contain source code, patches, and provider output.

## Running Looper safely

Use trusted repositories and review the commands in each plan before approving it. Looper restricts writes, but providers can still read files available to them and access the network.
