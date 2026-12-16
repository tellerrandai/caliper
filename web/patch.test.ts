import assert from "node:assert/strict";
import { test } from "node:test";

import { parsePatch } from "./patch.ts";

test("separates files and resets line numbers at each hunk", () => {
  const [edited, renamed] = parsePatch(`diff --git a/a b/a
--- a/a
+++ b/a
@@ -2 +2 @@
-old
+new
@@ -18 +18 @@
 context
diff --git a/b b/name with spaces
similarity index 100%
rename from b
rename to name with spaces`);
  assert.equal(edited.added, 1);
  assert.equal(edited.removed, 1);
  assert.equal(edited.rows.at(-1)?.after, "18");
  assert.equal(renamed.path, "name with spaces");
  assert.equal(renamed.added, 0);
});
