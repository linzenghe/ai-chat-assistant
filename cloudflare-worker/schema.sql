-- HighEQ Cloudflare D1 Database Schema
-- Run: wrangler d1 execute high-eq-db --file=./schema.sql

----------------------------------------------
-- 1. Admin Users (website owner login)
----------------------------------------------
CREATE TABLE IF NOT EXISTS admin_users (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  username   TEXT    NOT NULL UNIQUE,
  password   TEXT    NOT NULL,  -- bcrypt hashed
  created_at TEXT    NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT    NOT NULL DEFAULT (datetime('now'))
);

-- Default admin account (password: admin123, should be changed after first login)
-- The actual hash should be generated at deploy time; this is a placeholder
INSERT OR IGNORE INTO admin_users (username, password) VALUES ('admin', '$2a$10$placeholder_hash_replace_me');

----------------------------------------------
-- 2. Scenes (communication scenarios)
----------------------------------------------
CREATE TABLE IF NOT EXISTS scenes (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  value       TEXT    NOT NULL UNIQUE,       -- e.g. 'couple', 'work'
  name        TEXT    NOT NULL,              -- e.g. '情侣聊天'
  description TEXT    NOT NULL DEFAULT '',
  icon        TEXT    NOT NULL DEFAULT '',   -- Lucide icon name
  sort_order  INTEGER NOT NULL DEFAULT 0,
  enabled     INTEGER NOT NULL DEFAULT 1,   -- 0=disabled, 1=enabled
  created_at  TEXT    NOT NULL DEFAULT (datetime('now')),
  updated_at  TEXT    NOT NULL DEFAULT (datetime('now'))
);

----------------------------------------------
-- 3. Scene Tags (sub-tags for each scene)
----------------------------------------------
CREATE TABLE IF NOT EXISTS scene_tags (
  id       INTEGER PRIMARY KEY AUTOINCREMENT,
  scene_id INTEGER NOT NULL,
  label    TEXT    NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  FOREIGN KEY (scene_id) REFERENCES scenes(id) ON DELETE CASCADE
);

----------------------------------------------
-- 4. Tones (reply styles)
----------------------------------------------
CREATE TABLE IF NOT EXISTS tones (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  value      TEXT    NOT NULL UNIQUE,    -- e.g. 'warm', 'humor'
  label      TEXT    NOT NULL,           -- e.g. '温暖体贴'
  sort_order INTEGER NOT NULL DEFAULT 0,
  enabled    INTEGER NOT NULL DEFAULT 1,
  created_at TEXT    NOT NULL DEFAULT (datetime('now'))
);

----------------------------------------------
-- 5. Prompts (system prompt templates)
----------------------------------------------
CREATE TABLE IF NOT EXISTS prompts (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  name       TEXT    NOT NULL,
  scene_id   INTEGER,                    -- nullable, links to scenes.id
  tone_id    INTEGER,                    -- nullable, links to tones.id
  content    TEXT    NOT NULL,
  active     INTEGER NOT NULL DEFAULT 1, -- 0=inactive, 1=active
  created_at TEXT    NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT    NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (scene_id) REFERENCES scenes(id) ON DELETE SET NULL,
  FOREIGN KEY (tone_id)  REFERENCES tones(id)  ON DELETE SET NULL
);

----------------------------------------------
-- 6. Users (registered + guest users)
----------------------------------------------
CREATE TABLE IF NOT EXISTS users (
  id          TEXT    PRIMARY KEY,        -- e.g. 'user_1234567890' or 'guest_xxx'
  name        TEXT    NOT NULL,
  type        TEXT    NOT NULL CHECK(type IN ('registered', 'guest')),
  created_at  TEXT    NOT NULL DEFAULT (datetime('now')),
  last_active TEXT    NOT NULL DEFAULT (datetime('now'))
);

----------------------------------------------
-- 7. Conversations
----------------------------------------------
CREATE TABLE IF NOT EXISTS conversations (
  id         TEXT    PRIMARY KEY,         -- UUID
  user_id    TEXT    NOT NULL,
  title      TEXT    NOT NULL DEFAULT '新对话',
  scene      TEXT    NOT NULL DEFAULT '',
  created_at TEXT    NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT    NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_conversations_user_id ON conversations(user_id);
CREATE INDEX IF NOT EXISTS idx_conversations_updated_at ON conversations(updated_at DESC);

----------------------------------------------
-- 8. Messages
----------------------------------------------
CREATE TABLE IF NOT EXISTS messages (
  id              TEXT    PRIMARY KEY,    -- UUID
  conversation_id TEXT    NOT NULL,
  role            TEXT    NOT NULL CHECK(role IN ('user', 'assistant')),
  content         TEXT    NOT NULL,
  tones           TEXT    DEFAULT NULL,   -- JSON array of tone values used, e.g. '["warm","humor"]'
  created_at      TEXT    NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (conversation_id) REFERENCES conversations(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_messages_conversation_id ON messages(conversation_id);
CREATE INDEX IF NOT EXISTS idx_messages_created_at ON messages(created_at);

----------------------------------------------
-- 9. Cases (homepage showcase examples)
----------------------------------------------
CREATE TABLE IF NOT EXISTS cases (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  scene      TEXT    NOT NULL,           -- scene name in Chinese
  tag        TEXT    NOT NULL,           -- e.g. '冷战破冰'
  user_msg   TEXT    NOT NULL,
  bad_reply  TEXT    NOT NULL DEFAULT '',
  ai_reply   TEXT    NOT NULL,
  published  INTEGER NOT NULL DEFAULT 0, -- 0=draft, 1=published
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT    NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT    NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_cases_published ON cases(published);
