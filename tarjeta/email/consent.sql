-- Minimal evidence only. No emails, push endpoints, IPs, delivery keys or action links.
-- An active record is linked via the monotonically increasing subscription ID.
CREATE TABLE IF NOT EXISTS consent_events (
  channel TEXT NOT NULL,
  subscription INTEGER NOT NULL,
  action TEXT NOT NULL,
  article INTEGER NOT NULL,
  project INTEGER NOT NULL,
  recorded INTEGER NOT NULL,
  version TEXT NOT NULL,
  expires INTEGER
);
CREATE INDEX IF NOT EXISTS consent_by_subscription ON consent_events(channel, subscription);
CREATE INDEX IF NOT EXISTS consent_expiry ON consent_events(expires);
INSERT INTO consent_events
 SELECT 'email',id,'legacy',article,project,confirmed,'5a4e4a1',NULL FROM email_members m
 WHERE NOT EXISTS (SELECT 1 FROM consent_events WHERE channel='email' AND subscription=m.id);
INSERT INTO consent_events
 SELECT 'push',id,'legacy',article,project,consent_at,'5a4e4a1',NULL FROM subscriptions s
 WHERE NOT EXISTS (SELECT 1 FROM consent_events WHERE channel='push' AND subscription=s.id);

CREATE TRIGGER IF NOT EXISTS email_confirmed AFTER INSERT ON email_members BEGIN
 INSERT INTO consent_events VALUES ('email',NEW.id,'confirm',NEW.article,NEW.project,NEW.confirmed,'2026-12-21',NULL);
END;
CREATE TRIGGER IF NOT EXISTS email_changed AFTER UPDATE OF article,project,confirmed ON email_members BEGIN
 UPDATE consent_events SET expires=unixepoch('now','+3 years') WHERE channel='email' AND subscription=OLD.id AND expires IS NULL;
 INSERT INTO consent_events VALUES ('email',NEW.id,CASE WHEN OLD.confirmed=NEW.confirmed THEN 'preferences' ELSE 'confirm' END,NEW.article,NEW.project,unixepoch(),'2026-12-21',NULL);
END;
CREATE TRIGGER IF NOT EXISTS email_removed AFTER DELETE ON email_members BEGIN
 UPDATE consent_events SET expires=unixepoch('now','+3 years') WHERE channel='email' AND subscription=OLD.id AND expires IS NULL;
 INSERT INTO consent_events VALUES ('email',OLD.id,'remove',0,0,unixepoch(),'2026-12-21',unixepoch('now','+3 years'));
END;
CREATE TRIGGER IF NOT EXISTS push_accepted AFTER INSERT ON subscriptions BEGIN
 INSERT INTO consent_events VALUES ('push',NEW.id,'accept',NEW.article,NEW.project,NEW.consent_at,'2026-12-21',NULL);
END;
CREATE TRIGGER IF NOT EXISTS push_changed AFTER UPDATE OF article,project ON subscriptions BEGIN
 UPDATE consent_events SET expires=unixepoch('now','+3 years') WHERE channel='push' AND subscription=OLD.id AND expires IS NULL;
 INSERT INTO consent_events VALUES ('push',NEW.id,'preferences',NEW.article,NEW.project,NEW.consent_at,'2026-12-21',NULL);
END;
CREATE TRIGGER IF NOT EXISTS push_removed AFTER DELETE ON subscriptions BEGIN
 UPDATE consent_events SET expires=unixepoch('now','+3 years') WHERE channel='push' AND subscription=OLD.id AND expires IS NULL;
 INSERT INTO consent_events VALUES ('push',OLD.id,'remove',0,0,unixepoch(),'2026-12-21',unixepoch('now','+3 years'));
END;
