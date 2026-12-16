interface Environment {
  METRICS: {
    prepare(sql: string): {
      bind(...values: (string | number)[]): { run(): Promise<unknown> };
    };
  };
}

const origin = "https://looper.tellerrand.ai";
const details = new Map([
  ["page", ["home", "docs", "changelog"]],
  ["source", ["direct", "github", "search", "social", "other"]],
  ["download", ["hero", "footer"]],
  ["cli", ["hero"]],
  ["build", ["mac-arm", "mac-intel", "linux-x64", "linux-arm"]],
]);
export default {
  async fetch(request: Request, env: Environment) {
    const { pathname } = new URL(request.url);

    const [, event, frequency, detail] =
      pathname.match(/^\/_events\/(\w+)\/(first|repeat)\/([a-z0-9-]+)$/) ?? [];

    if (
      request.method !== "POST" ||
      request.headers.get("Origin") !== origin ||
      !details.get(event)?.includes(detail)
    ) {
      return new Response(null, { status: 404 });
    }

    await env.METRICS.prepare(
      "INSERT INTO counts(event,detail,firsts) VALUES(?,?,?) ON CONFLICT(day,event,detail) DO UPDATE SET total=total+1,firsts=firsts+excluded.firsts",
    )
      .bind(event, detail, Number(frequency === "first"))
      .run();

    return new Response(null, { status: 204 });
  },
};
