CREATE TABLE IF NOT EXISTS subscriptions(
 id INTEGER PRIMARY KEY AUTOINCREMENT, endpoint TEXT UNIQUE NOT NULL, keys_json TEXT NOT NULL,
 article INTEGER NOT NULL, project INTEGER NOT NULL, consent_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS posts(
 url TEXT PRIMARY KEY, kind TEXT NOT NULL, title TEXT, added INTEGER DEFAULT 0
);
CREATE TABLE IF NOT EXISTS deliveries(
 subscriber INTEGER REFERENCES subscriptions(id) ON DELETE CASCADE,
 url TEXT REFERENCES posts(url), attempts INTEGER DEFAULT 0, available INTEGER DEFAULT 0,
 PRIMARY KEY(subscriber,url)
);
INSERT OR IGNORE INTO posts(url,kind) VALUES ('https://srtaserifa.es/proyectos/karma-financiero','project');
INSERT OR IGNORE INTO posts(url,kind) VALUES ('https://srtaserifa.es/proyectos/aprende-historia-del-arte','project');
INSERT OR IGNORE INTO posts(url,kind) VALUES ('https://srtaserifa.es/proyectos/blind-words','project');
INSERT OR IGNORE INTO posts(url,kind) VALUES ('https://srtaserifa.es/proyectos/cuerpos-que-se-miran','project');
INSERT OR IGNORE INTO posts(url,kind) VALUES ('https://srtaserifa.es/proyectos/blind-words-citizen','project');
INSERT OR IGNORE INTO posts(url,kind) VALUES ('https://srtaserifa.es/publicaciones/posicionamiento-de-marca','article');
INSERT OR IGNORE INTO posts(url,kind) VALUES ('https://srtaserifa.es/publicaciones/treinta-mililitros','article');
INSERT OR IGNORE INTO posts(url,kind) VALUES ('https://srtaserifa.es/publicaciones/que-es-inteligencia-artificial','article');
INSERT OR IGNORE INTO posts(url,kind) VALUES ('https://srtaserifa.es/publicaciones/una-interfaz-tambien-es-branding','article');
INSERT OR IGNORE INTO posts(url,kind) VALUES ('https://srtaserifa.es/publicaciones/del-brand-system-al-design-system','article');
INSERT OR IGNORE INTO posts(url,kind) VALUES ('https://srtaserifa.es/publicaciones/una-marca-digital-necesita-reglas-no-aplicaciones','article');
INSERT OR IGNORE INTO posts(url,kind) VALUES ('https://srtaserifa.es/publicaciones/branding-y-producto-deberian-hablar-mas','article');
INSERT OR IGNORE INTO posts(url,kind) VALUES ('https://srtaserifa.es/publicaciones/disenar-sistemas-no-pantallas','article');
INSERT OR IGNORE INTO posts(url,kind) VALUES ('https://srtaserifa.es/publicaciones/que-cambia-la-ia-en-el-trabajo-de-diseno','article');
