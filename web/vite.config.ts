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
          " */",
      },
    },
  },
});
