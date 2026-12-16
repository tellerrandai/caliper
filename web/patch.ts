export function parsePatch(patch: string) {
  return patch
    .split(/^(?=diff --git )/m)
    .filter(Boolean)
    .map((section) => {
      const [header, ...lines] = section.replace(/\n$/, "").split("\n");
      const firstHunk = lines.findIndex((line) => line.startsWith("@@ "));
      const metadata = lines.slice(0, firstHunk < 0 ? undefined : firstHunk);
      const path =
        metadata
          .find((line) => line.startsWith("+++ b/"))
          ?.slice(6)
          .trimEnd() ??
        metadata
          .find((line) => line.startsWith("--- a/"))
          ?.slice(6)
          .trimEnd() ??
        metadata.find((line) => line.startsWith("rename to "))?.slice(10) ??
        header.split(" b/").at(-1) ??
        header;
      const cursor = { before: 0, after: 0, added: 0, removed: 0 };
      const descriptions = metadata.filter((line) =>
        /^(rename |copy |new |old |deleted )/.test(line),
      );
      const rows = (
        firstHunk < 0 ? lines : [...descriptions, ...lines.slice(firstHunk)]
      ).map((line) => {
        const [, before, after] =
          line.match(/^@@ -(\d+)(?:,\d+)? \+(\d+)/) ?? [];

        if (before && after) {
          cursor.before = Number(before);
          cursor.after = Number(after);
        }

        if (
          firstHunk < 0 ||
          descriptions.includes(line) ||
          before ||
          line.startsWith("\\")
        ) {
          return { kind: "meta", line, before: "", after: "" };
        }

        const isAdded = line.startsWith("+"),
          isRemoved = line.startsWith("-");
        cursor.added += Number(isAdded);
        cursor.removed += Number(isRemoved);

        return {
          kind: isAdded ? "addition" : isRemoved ? "deletion" : "unchanged",
          before: isAdded ? "" : String(cursor.before++),
          after: isRemoved ? "" : String(cursor.after++),
          line,
        };
      });

      return {
        path,
        rows,
        added: cursor.added,
        removed: cursor.removed,
        section,
      };
    });
}

type PatchRow = ReturnType<typeof parsePatch>[number]["rows"][number];
interface Pair {
  before?: PatchRow;
  after?: PatchRow;
}

export function pairedLines(rows: PatchRow[]) {
  const pairs: Pair[] = [];
  const cursor = { next: 0 };

  for (const row of rows) {
    if (row.kind === "deletion") {
      pairs.push({ before: row });
    } else if (row.kind === "addition") {
      const maybePair = pairs.at(cursor.next);

      if (maybePair) {
        maybePair.after = row;
      } else {
        pairs.push({ after: row });
      }

      cursor.next += 1;
    } else {
      pairs.push({ before: row, after: row });
      cursor.next = pairs.length;
    }
  }

  return pairs;
}
