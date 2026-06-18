CREATE TABLE IF NOT EXISTS douyin_accounts (
  id            TEXT PRIMARY KEY,
  user_id       TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  account_name  TEXT NOT NULL,
  account_id    TEXT,
  followers     INTEGER DEFAULT 0,
  avatar        TEXT,
  created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);
