import { defineConfig } from "vite";
import solid from "@solidjs/vite-plugin";
import { viteSingleFile } from "vite-plugin-singlefile";
import { readFileSync } from "node:fs";

const notices = ["solid-js", "lucide-static", "@fontsource-variable/geist"]
  .map((name) => readFileSync("node_modules/" + name + "/LICENSE", "utf8"))
  .join("\n");
export default defineConfig({
  plugins: [solid(), viteSingleFile()],
  build: { rolldownOptions: { output: { banner: "/*! " + notices + " */" } } },
});
