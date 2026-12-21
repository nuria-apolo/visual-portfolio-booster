import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import { auth, allowed } from "./admin.mjs";

const origin = "https://srtaserifa.es";
function setup(t) {
  const sql = new DatabaseSync(":memory:");
  sql.exec(readFileSync(new URL("admin.sql", import.meta.url), "utf8"));
  t.after(() => sql.close());
  const env = {
    SUBSCRIBERS_ADMIN: "owner@example.org",
    PANEL_SECRET: "x".repeat(64),
    EMAIL_ENABLED: "yes",
    EMAIL_FROM: "test@example.org",
    RESEND_API_KEY: "fake",
    DB: {
      prepare(query) {
        const stmt = sql.prepare(query);
        function bind(...args) {
          return { bind, first: () => stmt.get(...args), run: () => stmt.run(...args) };
        }
        return bind();
      },
    },
  };
  const emails = [];
  t.mock.method(globalThis, "fetch", async (_, options) => {
    emails.push(JSON.parse(options.body));
    return Response.json({ id: "test" });
  });
  function request(action, code, cookie = "", from = origin) {
    return new Request(origin + "/tarjeta/suscriptores/acceso", {
      method: "POST",
      headers: { Origin: from, "Content-Type": "application/json", Cookie: cookie },
      body: JSON.stringify({ action, code, to: "other@example.org" }),
    });
  }
  const post = (...args) => auth(request(...args), env);
  const code = () => emails.at(-1).text.match(/\b\d{6}\b/)[0];
  return { env, emails, sql, post, request, code };
}
test("Acceso exclusivo, consumo único concurrente, sesión y cierre", async (t) => {
  const { env, emails, post, request, code, sql } = setup(t);
  assert.equal(await allowed(request(), env), false);
  assert.equal((await post("send", null, "", "https://example.org")).status, 403);
  assert.equal((await post("send")).status, 202);
  assert.equal((await post("send")).status, 429);
  assert.equal(emails.length, 1);
  assert.deepEqual(emails[0].to, [env.SUBSCRIBERS_ADMIN]);
  const results = await Promise.all([post("verify", code()), post("verify", code())]);
  assert.deepEqual(results.map((r) => r.status).sort(), [204, 401]);
  const set = results.find((r) => r.status === 204).headers.get("set-cookie");
  assert.match(set, /HttpOnly; Secure; SameSite=Strict; Max-Age=86400/);
  const cookie = set.split(";")[0];
  const req = request(null, null, cookie);
  assert.equal(await allowed(req, env), true);
  assert.equal(await allowed(req, { ...env, SUBSCRIBERS_ADMIN: "different@example.org" }), false);
  assert.equal((await post("logout", null, cookie)).status, 204);
  assert.equal(await allowed(req, env), false);
  assert.equal(sql.prepare("SELECT count(*) n FROM admin_sessions").get().n, 0);
});
test("Caducidad, bloqueo al quinto fallo y máximo de tres envíos", async (t) => {
  const { env, post, code, sql, request } = setup(t);
  await post("send");
  const wrong = code() === "000000" ? "111111" : "000000";
  for (let i = 0; i < 5; i++) assert.equal((await post("verify", wrong)).status, 401);
  assert.equal((await post("verify", code())).status, 401);
  sql.exec("UPDATE admin_challenge SET expires=0");
  assert.equal((await post("send")).status, 202);
  sql.exec("UPDATE admin_challenge SET expires=0");
  assert.equal((await post("verify", code())).status, 401);
  assert.equal((await post("send")).status, 202);
  const cookie = (await post("verify", code())).headers.get("set-cookie").split(";")[0];
  sql.exec("UPDATE admin_sessions SET expires=0");
  assert.equal(await allowed(request(null, null, cookie), env), false);
  assert.equal((await post("send")).status, 429);
  sql.exec("UPDATE admin_challenge SET period=unixepoch()-3601");
  assert.equal((await post("send")).status, 202);
});
