-- Only new subscriptions, without copying addresses or push credentials.
CREATE TABLE IF NOT EXISTS subscription_alerts (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 channel TEXT NOT NULL, article INTEGER NOT NULL, project INTEGER NOT NULL,
 created INTEGER NOT NULL DEFAULT (unixepoch()),
 attempts INTEGER NOT NULL DEFAULT 0, ready INTEGER NOT NULL DEFAULT 0
);
CREATE TRIGGER IF NOT EXISTS notify_new_email AFTER INSERT ON email_members BEGIN
 INSERT INTO subscription_alerts(channel,article,project) VALUES ('email',NEW.article,NEW.project);
END;
CREATE TRIGGER IF NOT EXISTS notify_new_push AFTER INSERT ON subscriptions BEGIN
 INSERT INTO subscription_alerts(channel,article,project) VALUES ('push',NEW.article,NEW.project);
END;
