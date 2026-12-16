import { readFileSync } from "node:fs";

import solid from "@solidjs/vite-plugin";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [solid()],
  build: {
    lib: { entry: "app.tsx", formats: ["es"], fileName: () => "app.js" },
    minify: "oxc",
    rolldownOptions: {
      output: {
        banner:
          "/*! " +
          readFileSync("node_modules/solid-js/LICENSE", "utf8") +
          readFileSync("node_modules/lucide-static/LICENSE", "utf8") +
          [
            "markdown-it/LICENSE",
            "entities/LICENSE",
            "linkify-it/LICENSE",
            "mdurl/LICENSE",
            "punycode.js/LICENSE-MIT.txt",
            "uc.micro/LICENSE.txt",
          ]
            .map((path) => readFileSync("node_modules/" + path, "utf8"))
            .join("\n") +
          " */",
      },
    },
  },
});
