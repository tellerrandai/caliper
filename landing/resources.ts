import { guides, installCommand } from "./guides.ts";

import releases from "./releases.json" with { type: "json" };
export const origin = "https://looper.tellerrand.ai";
export const repository = "https://github.com/tellerrandai/looper";
export const description =
  "Looper runs your coding agent in isolated Git worktrees, tests each change against the same benchmark, and shows you the best diff.";
export const pages = [
  { path: "/", title: "Looper · Run agents in a loop.", summary: description },
  {
    path: "/changelog",
    title: "Changelog · Looper",
    summary: "Release notes for the Looper desktop app and CLI.",
  },
  ...guides.map((guide) => ({
    path: "/docs/" + guide.slug,
    title: guide.title + " · Looper Docs",
    summary: guide.summary,
  })),
];

const overview = `# Looper

> ${description}

Install the CLI on macOS or glibc Linux with Git and a signed-in coding agent.

\`\`\`sh
${installCommand}
\`\`\`

Run Looper in a trusted Git repository. Review the proposed commands before approving a plan. Provider calls can incur charges. Applying a patch changes the working tree and requires a separate decision.
`;
const markdown = guides.map((guide) => ({
  path: "/docs/" + guide.slug + ".md",
  text:
    [
      `# ${guide.title}`,
      guide.summary,
      ...guide.sections.flatMap((section) => [
        "## " + section.title,
        section.body,
        section.command &&
          [
            "```" + (section.command.startsWith("{") ? "json" : "sh"),
            section.command,
            "```",
          ].join("\n"),
        section.screenshot &&
          `![${section.screenshot.alt}](${origin}/screenshots/${section.screenshot.file})`,
        section.note,
      ]),
      `[Read on the web](${origin}/docs/${guide.slug})`,
    ]
      .filter(Boolean)
      .join("\n\n") + "\n",
}));
const changelog = [
  "# Changelog",
  ...releases.map((release) =>
    ["## " + release.version, release.date.slice(0, 10), release.body].join(
      "\n\n",
    ),
  ),
].join("\n\n");
const index = `# Looper

> ${description}

## Documentation

${guides.map((guide) => `- [${guide.title}](${origin}/docs/${guide.slug}.md): ${guide.summary}`).join("\n")}

## Resources

- [Changelog](${origin}/changelog.md)
- [Full documentation](${origin}/llms-full.txt)
- [Source code](${repository})
- [Releases](${repository}/releases)
- [Installation script](https://raw.githubusercontent.com/tellerrandai/looper/main/install.sh)
`;
export const resources = new Map<string, string>([
  [
    "/robots.txt",
    `User-agent: *
Allow: /

Sitemap: ${origin}/sitemap.xml
`,
  ],
  [
    "/sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((page) => `  <url><loc>${origin}${page.path}</loc></url>`).join("\n")}
</urlset>
`,
  ],
  ["/llms.txt", index],
  [
    "/llms-full.txt",
    [overview, ...markdown.map((guide) => guide.text), changelog].join("\n"),
  ],
  ["/changelog.md", changelog],
  ["/index.md", overview],
]);
for (const guide of markdown) {
  resources.set(guide.path, guide.text);
}
