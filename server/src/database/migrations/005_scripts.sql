CREATE TABLE IF NOT EXISTS scripts (
  id            TEXT PRIMARY KEY,
  user_id       TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  video_id      TEXT REFERENCES videos(id),
  idea_id       TEXT REFERENCES content_ideas(id),
  title         TEXT NOT NULL,
  content       TEXT NOT NULL DEFAULT '',
  version       INTEGER DEFAULT 1,
  status        TEXT NOT NULL DEFAULT 'draft'
                CHECK(status IN ('draft','review','approved','final')),
  ai_generated  INTEGER DEFAULT 0,
  ai_prompt     TEXT,
  ai_model      TEXT,
  created_at    TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at    TEXT NOT NULL DEFAULT (datetime('now'))
);
