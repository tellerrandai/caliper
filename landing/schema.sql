CREATE TABLE IF NOT EXISTS counts (
  day TEXT NOT NULL DEFAULT (date('now')),
  event TEXT NOT NULL,
  detail TEXT NOT NULL,
  total INTEGER NOT NULL DEFAULT 1,
  firsts INTEGER NOT NULL,
  PRIMARY KEY (day, event, detail)
) WITHOUT ROWID;

CREATE VIEW IF NOT EXISTS daily_overview AS
SELECT day,
  sum(firsts) FILTER (WHERE event = 'page') AS visits,
  sum(total) FILTER (WHERE event = 'page') AS page_views,
  coalesce(sum(firsts) FILTER (WHERE event = 'download'), 0) AS download_visits,
  coalesce(sum(total) FILTER (WHERE event = 'download'), 0) AS download_clicks,
  coalesce(sum(total) FILTER (WHERE event = 'build'), 0) AS build_clicks,
  coalesce(sum(total) FILTER (WHERE event = 'cli'), 0) AS cli_clicks
FROM counts GROUP BY day ORDER BY day DESC;
