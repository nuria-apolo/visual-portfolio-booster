CREATE TABLE IF NOT EXISTS email_pending (
 token TEXT PRIMARY KEY, email TEXT NOT NULL, article INTEGER NOT NULL, project INTEGER NOT NULL,
 created INTEGER DEFAULT (unixepoch()), processing INTEGER DEFAULT 0
);
CREATE INDEX IF NOT EXISTS pending_recipient ON email_pending(email,created);
CREATE TABLE IF NOT EXISTS email_limits (
 fingerprint TEXT PRIMARY KEY, hits INTEGER NOT NULL, expires INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS email_outbox (
 url TEXT PRIMARY KEY REFERENCES posts(url), summary TEXT NOT NULL,
 broadcast TEXT, sent INTEGER, next_try INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS email_members (
 id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT UNIQUE NOT NULL, article INTEGER NOT NULL,
 project INTEGER NOT NULL, confirmed INTEGER NOT NULL, manage TEXT UNIQUE NOT NULL, stop TEXT UNIQUE NOT NULL
);
CREATE TABLE IF NOT EXISTS email_jobs (
 member INTEGER REFERENCES email_members(id) ON DELETE CASCADE,
 url TEXT REFERENCES email_outbox(url), attempts INTEGER DEFAULT 0, ready INTEGER DEFAULT 0,
 PRIMARY KEY(member,url)
);
CREATE INDEX IF NOT EXISTS email_ready ON email_jobs(ready);
