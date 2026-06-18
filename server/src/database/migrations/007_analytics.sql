CREATE TABLE IF NOT EXISTS analytics_snapshots (
  id          TEXT PRIMARY KEY,
  video_id    TEXT NOT NULL REFERENCES videos(id) ON DELETE CASCADE,
  account_id  TEXT NOT NULL REFERENCES douyin_accounts(id),
  views       INTEGER DEFAULT 0,
  likes       INTEGER DEFAULT 0,
  comments    INTEGER DEFAULT 0,
  shares      INTEGER DEFAULT 0,
  followers   INTEGER DEFAULT 0,
  recorded_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_analytics_video_date
  ON analytics_snapshots(video_id, recorded_at);
