import { readFileSync } from "node:fs";

import solid from "@solidjs/vite-plugin";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

import { resources } from "./resources.ts";

const notices = [
  "markdown-it",
  "solid-js",
  "lucide-static",
  "@fontsource-variable/geist",
]
  .map((name) => readFileSync("node_modules/" + name + "/LICENSE", "utf8"))
  .join("\n");
export default defineConfig({
  resolve: { dedupe: ["solid-js", "@solidjs/web", "@solidjs/signals"] },
  plugins: [
    solid(),
    viteSingleFile(),
    {
      name: "documentation-resources",
      configureServer(server) {
        server.middlewares.use((request, response, next) => {
          const path = new URL(request.url ?? "/", "http://localhost").pathname;
          const maybeText = resources.get(path);

          if (!maybeText) {
            return next();
          }

          response.setHeader(
            "Content-Type",
            (path.endsWith(".xml")
              ? "application/xml"
              : path.endsWith(".md")
                ? "text/markdown"
                : "text/plain") + "; charset=utf-8",
          );
          response.end(maybeText);
        });
      },
    },
  ],
  build: { rolldownOptions: { output: { banner: "/*! " + notices + " */" } } },
});
