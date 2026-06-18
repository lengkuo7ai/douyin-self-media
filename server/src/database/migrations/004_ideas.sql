CREATE TABLE IF NOT EXISTS content_ideas (
  id            TEXT PRIMARY KEY,
  user_id       TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title         TEXT NOT NULL,
  description   TEXT,
  category      TEXT DEFAULT 'general',
  tags          TEXT,
  source_url    TEXT,
  status        TEXT NOT NULL DEFAULT 'new'
                CHECK(status IN ('new','approved','in_progress','used','archived')),
  priority      INTEGER DEFAULT 0,
  score         REAL DEFAULT 0,
  ai_generated  INTEGER DEFAULT 0,
  ai_prompt     TEXT,
  created_at    TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at    TEXT NOT NULL DEFAULT (datetime('now'))
);
