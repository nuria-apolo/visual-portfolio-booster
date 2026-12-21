import { processAlerts } from "./alerts.mjs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import { contact, signup, processEmail, unsubscribe } from "./service.mjs";
const signature = readFileSync(new URL("firma.png", import.meta.url));
function setup(t) {
  const sql = new DatabaseSync(":memory:");
  for (const f of ["../schema.sql", "schema.sql", "consent.sql", "alerts.sql"])
    sql.exec(readFileSync(new URL(f, import.meta.url), "utf8"));
  const DB = {
    prepare(query) {
      const stmt = sql.prepare(query);
      let values = [];
      return {
        bind(...args) {
          values = args;
          return this;
        },
        run() {
          return { meta: stmt.run(...values) };
        },
        all() {
          return { results: stmt.all(...values) };
        },
        first() {
          return stmt.get(...values);
        },
      };
    },
    batch: (stmts) => stmts.map((stmt) => stmt.run()),
  };
  const env = {
    DB,
    EMAIL_ENABLED: "yes",
    RESEND_API_KEY: "fake",
    EMAIL_FROM: "test@example.com",
  };
  const calls = [];
  t.mock.method(globalThis, "fetch", async (url, params) => {
    const body = params.body && JSON.parse(params.body);
    calls.push({ url, body, method: params.method, key: params.headers["Idempotency-Key"] });
    if (params.method === "GET") return new Response(null, { status: 404 });
    return Response.json({ id: "simulated" });
  });
  const post = (data, origin = "https://srtaserifa.es") =>
    signup(
      new Request("https://srtaserifa.es/tarjeta/correo", {
        method: "POST",
        headers: { Origin: origin, "Content-Type": "application/json" },
        body: JSON.stringify(data),
      }),
      env,
    );
  return { env, calls, sql, post };
}
const prefs = { email: "test@example.org", article: true, project: false };
test("El correo requiere origen propio, temas y confirmación de un solo uso", async (t) => {
  const { post, calls, env } = setup(t);
  env.EMAIL_ENABLED = "no";
  assert.equal((await post(prefs)).status, 503);
  env.EMAIL_ENABLED = "yes";
  assert.equal((await post(prefs, "https://example.net")).status, 400);
  assert.equal((await post({ ...prefs, article: false })).status, 400);
  assert.equal((await post(prefs)).status, 202);
  assert.equal((await post(prefs)).status, 429);
  assert.equal(calls.length, 1);
  assert.deepEqual(calls[0].body.reply_to, ["srtaserifa@icloud.com"]);
  const token = calls[0].body.text.split("#")[1];
  assert.equal((await post({ token })).status, 204);
  assert.equal((await post({ token })).status, 410);
  assert.equal(calls.length, 1);
});
test("Las solicitudes sin confirmar caducan", async (t) => {
  const { post, calls, sql } = setup(t);
  await post(prefs);
  sql.exec("UPDATE email_pending SET created=unixepoch()-86401");
  assert.equal((await post({ token: calls[0].body.text.split("#")[1] })).status, 410);
  assert.equal(calls.length, 1);
});

async function register(t) {
  const ctx = setup(t);
  const { post, calls, sql } = ctx;
  assert.equal((await post(prefs)).status, 202);
  assert.equal(sql.prepare("SELECT count(*) n FROM email_members").get().n, 0);
  const token = calls[0].body.text.split("#")[1];
  assert.equal((await post({ token })).status, 204);
  return { ...ctx, member: sql.prepare("SELECT * FROM email_members").get() };
}
test("Avisos por tema, gestión, baja y deduplicación", async (t) => {
  const { sql, member, post, env, calls } = await register(t);
  const { manage } = member;
  assert.deepEqual(await (await post({ manage, action: "read" })).json(), {
    article: 1,
    project: 0,
  });
  for (const kind of ["article", "project"]) {
    const url = "https://srtaserifa.es/" + kind;
    sql
      .prepare("INSERT INTO posts (url,kind,title) VALUES (?,?,?)")
      .run(url, kind, "Ejemplo & prueba");
    sql.prepare("INSERT INTO email_outbox (url,summary) VALUES (?,?)").run(url, "<test>");
    sql.prepare("INSERT INTO email_jobs(member,url) VALUES (?,?)").run(member.id, url);
  }
  await processEmail(env);
  await processEmail(env);
  assert.equal(calls.length, 2);
  const msg = calls.at(-1).body;
  assert.deepEqual(msg.reply_to, ["srtaserifa@icloud.com"]);
  assert.match(msg.html, /&lt;test&gt;/);
  assert.match(msg.html, /Nuevo artículo/);
  assert.ok(msg.html.includes("mis-avisos-" + manage));
  assert.equal(msg.headers["List-Unsubscribe-Post"], "List-Unsubscribe=One-Click");
  assert.equal((await post({ manage, action: "save", article: false, project: true })).status, 204);
  assert.deepEqual(await (await post({ manage, action: "read" })).json(), {
    article: 0,
    project: 1,
  });
  assert.equal((await post({ manage, action: "remove" })).status, 204);
  assert.equal((await post({ manage, action: "read" })).status, 410);
});
test("Baja desde el cliente de correo", async (t) => {
  const { env, member, sql } = await register(t);
  const r = await unsubscribe(
    new Request("https://srtaserifa.es/tarjeta/baja?id=" + member.stop, {
      method: "POST",
      body: new URLSearchParams({ "List-Unsubscribe": "One-Click" }),
    }),
    env,
  );
  assert.equal(r.status, 204);
  assert.equal(sql.prepare("SELECT count(*) n FROM email_members").get().n, 0);
});

test("El historial no almacena direcciones ni enlaces y caduca tras la baja", async (t) => {
  const { sql, member, post, env } = await register(t);
  const manage = member.manage;
  await post({ manage, action: "save", article: false, project: true });
  await post({ manage, action: "remove" });
  sql.exec(
    "INSERT INTO subscriptions(endpoint,keys_json,article,project,consent_at) VALUES ('private','{}',1,1,unixepoch()); UPDATE subscriptions SET article=0; DELETE FROM subscriptions;",
  );
  const rows = sql.prepare("SELECT * FROM consent_events ORDER BY rowid").all();
  assert.deepEqual(
    rows.map((r) => r.action),
    ["confirm", "preferences", "remove", "accept", "preferences", "remove"],
  );
  assert.ok(rows.every((r) => r.expires > r.recorded && r.version === "2026-12-21"));
  for (const value of [member.email, manage, member.stop, "private"])
    assert.ok(!JSON.stringify(rows).includes(value));
  sql.exec("UPDATE consent_events SET expires=unixepoch()-1");
  await processEmail(env);
  assert.equal(sql.prepare("SELECT count(*) n FROM consent_events").get().n, 0);
});

test("Contacto solo envía al buzón de Núria y permite responder al visitante", async (t) => {
  const { env, calls, sql } = setup(t);
  const fields = {
    name: "Prueba",
    email: "test@example.org",
    privacy: "read",
    topic: "Imagen corporativa",
    message: "Hola, ¿podemos hablar?",
  };
  const submit = (extra = {}, origin = "https://srtaserifa.es") =>
    contact(
      new Request("https://srtaserifa.es/tarjeta/contacto", {
        method: "POST",
        headers: { Origin: origin, "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, ...extra }),
      }),
      env,
    );
  assert.equal((await submit({}, "https://example.org")).status, 403);
  for (const extra of [
    { privacy: undefined },
    { privacy: false },
    { privacy: "false" },
    { website: "spam" },
    { message: " " },
    { email: "foo@bar.com\nbcc:bad" },
    { topic: "otra" },
    { message: "a".repeat(5001) },
  ]) {
    assert.equal((await submit(extra)).status, 400);
  }
  assert.equal(calls.length, 0);
  assert.equal((await submit({ to: "bad@example.org" })).status, 204);
  assert.deepEqual(calls[0].body.to, ["srtaserifa@icloud.com"]);
  assert.deepEqual(calls[0].body.reply_to, [fields.email]);
  assert.ok(calls[0].body.text.includes(fields.message));
  assert.equal(sql.prepare("SELECT count(*) n FROM email_pending").get().n, 0);
  for (let i = 0; i < 4; i++) await submit();
  assert.equal((await submit()).status, 429);
  assert.equal(calls.length, 5);
  fetch.mock.mockImplementation(async () => new Response(null, { status: 500 }));
  sql.exec("DELETE FROM email_limits");
  assert.equal((await submit()).status, 502);
});

test("Aviso privado solo tras un alta nueva, sin exponer direcciones ni enlaces personales", async (t) => {
  const { env, sql, post, calls } = setup(t);
  env.SUBSCRIBERS_ADMIN = "owner@example.com";
  await post(prefs);
  await processAlerts(env, signature);
  assert.equal(calls.length, 1);
  const token = calls[0].body.text.split("#")[1];
  await post({ token });
  await Promise.all([processAlerts(env, signature), processAlerts(env, signature)]);
  assert.equal(calls.length, 2);
  const notice = calls[1].body;
  assert.deepEqual(notice.to, [env.SUBSCRIBERS_ADMIN]);
  assert.match(notice.text, /Artículos/);
  assert.match(notice.html, /cid:firma-srtaserifa/);
  assert.match(notice.html, /srtaserifa _PRODUCT DESIGNER/);
  assert.equal(notice.attachments[0].content_id, "firma-srtaserifa");
  assert.equal(notice.attachments[0].content, signature.toString("base64"));
  assert.match(notice.html, /tarjeta\/suscriptores/);
  const { manage, stop } = sql.prepare("SELECT manage,stop FROM email_members").get();
  for (const item of [prefs.email, token, manage, stop])
    assert.ok(!JSON.stringify(notice).includes(item));
  await post({ manage, action: "save", article: false, project: true });
  await post(prefs);
  await post({ token: calls.at(-1).body.text.split("#")[1] });
  await post({ manage, action: "remove" });
  await processAlerts(env, signature);
  assert.equal(calls.length, 3);
  assert.equal(sql.prepare("SELECT count(*) n FROM subscription_alerts").get().n, 0);
});
test("Avisos de navegador con reintento estable y sin duplicados al editar preferencias", async (t) => {
  const { env, sql, calls } = setup(t);
  env.SUBSCRIBERS_ADMIN = "owner@example.com";
  sql.exec(
    "INSERT INTO subscriptions(endpoint,keys_json,article,project,consent_at) VALUES ('private','{}',1,1,unixepoch()); UPDATE subscriptions SET article=0;",
  );
  const original = globalThis.fetch;
  let key;
  t.mock.method(globalThis, "fetch", async (url, options) => {
    key = options.headers["Idempotency-Key"];
    return Response.json({}, { status: 503 });
  });
  t.mock.method(console, "error", () => {});
  await processAlerts(env, signature);
  globalThis.fetch.mock.restore();
  assert.equal(globalThis.fetch, original);
  await processAlerts(env, signature);
  assert.equal(calls.length, 0);
  sql.exec("UPDATE subscription_alerts SET ready=0");
  await processAlerts(env, signature, 5);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].key, key);
  assert.match(calls[0].body.subject, /dispositivo/);
  assert.ok(!calls[0].body.text.includes("private"));
});
