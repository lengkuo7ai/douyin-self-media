CREATE TABLE IF NOT EXISTS schedule_items (
  id              TEXT PRIMARY KEY,
  user_id         TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  video_id        TEXT REFERENCES videos(id),
  script_id       TEXT REFERENCES scripts(id),
  title           TEXT NOT NULL,
  scheduled_date  TEXT NOT NULL,
  scheduled_time  TEXT,
  platform        TEXT DEFAULT 'douyin',
  status          TEXT NOT NULL DEFAULT 'scheduled'
                  CHECK(status IN ('scheduled','published','cancelled','rescheduled')),
  notes           TEXT,
  created_at      TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at      TEXT NOT NULL DEFAULT (datetime('now'))
);
