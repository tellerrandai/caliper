import { readFileSync } from "node:fs";
import solid from "@solidjs/vite-plugin";
import { defineConfig } from "vite";
export default defineConfig({
  plugins: [solid()],
  build: {
    lib: { entry: "app.jsx", formats: ["es"], fileName: () => "app.js" },
    minify: "oxc",
    rolldownOptions: {
      output: {
        banner:
          "/*! " +
          readFileSync("node_modules/solid-js/LICENSE", "utf8") +
          " */",
      },
    },
  },
});
