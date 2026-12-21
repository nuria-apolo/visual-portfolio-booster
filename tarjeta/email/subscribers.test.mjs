import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import { allowed, subscribers } from "./subscribers.mjs";

test("El panel permanece cerrado sin configuración, sin sesión o con cabeceras falsas", async () => {
  const request = new Request("https://srtaserifa.es/tarjeta/suscriptores", {
    headers: {
      "Cf-Access-Authenticated-User-Email": "admin@example.org",
      "Cf-Access-Jwt-Assertion": "invalid",
    },
  });
  const env = {
    ACCESS_ISSUER: "https://example.cloudflareaccess.com",
    ACCESS_AUD: "test",
    SUBSCRIBERS_ADMIN: "admin@example.org",
  };
  assert.equal(await allowed(request, {}), false);
  assert.equal(await allowed(request, env), false);
  assert.equal(await allowed(new Request(request.url), env), false);
});

test("Solo aparecen altas confirmadas, con filtros, paginación y sin enlaces privados", async () => {
  const sql = new DatabaseSync(":memory:");
  sql.exec(readFileSync(new URL("schema.sql", import.meta.url), "utf8"));
  const db = {
    prepare: (query) => sql.prepare(query),
    batch: (stmts) => stmts.map((s) => ({ results: s.all() })),
  };
  const d1 = {
    ...db,
    prepare(query) {
      const stmt = db.prepare(query);
      return { all: () => stmt.all(), bind: (...args) => ({ all: () => stmt.all(...args) }) };
    },
  };
  for (let i = 0; i < 27; i++)
    sql
      .prepare(
        "INSERT INTO email_members(email,confirmed,article,project,manage,stop) VALUES (?,?,?,?,?,?)",
      )
      .run("persona" + i + "@example.org", i, 1, i % 2, "manage" + i, "stop" + i);
  sql.exec(
    "INSERT INTO email_pending(token,email,article,project) VALUES ('x','pending@example.org',1,1)",
  );
  const data = await subscribers(d1, {});
  assert.equal(data.total, 27);
  assert.equal(data.members.length, 25);
  assert.equal(data.projects, 13);
  assert.equal(data.members[0].email, "persona26@example.org");
  assert.deepEqual(Object.keys(data.members[0]), ["email", "confirmed", "article", "project"]);
  assert.equal((await subscribers(d1, { page: 2 })).members.length, 2);
  assert.equal((await subscribers(d1, { topic: "project" })).found, 13);
  assert.equal((await subscribers(d1, { search: "PERSONA1@" })).found, 1);
  assert.equal((await subscribers(d1, { search: "%' OR 1=1 --" })).found, 0);
  sql.close();
});

test("El acceso requiere identidad autorizada, aplicación correcta y sesión vigente", async (t) => {
  const { generateKeyPair, exportJWK, SignJWT } = await import("jose");
  const { privateKey, publicKey } = await generateKeyPair("RS256");
  const key = await exportJWK(publicKey);
  const env = {
    ACCESS_ISSUER: "https://preview.cloudflareaccess.com",
    ACCESS_AUD: "dashboard",
    SUBSCRIBERS_ADMIN: "admin@example.com",
  };
  t.mock.method(globalThis, "fetch", async (url) => {
    assert.equal(String(url), env.ACCESS_ISSUER + "/cdn-cgi/access/certs");
    return Response.json({ keys: [{ ...key, kid: "local", alg: "RS256" }] });
  });
  async function check(email = env.SUBSCRIBERS_ADMIN, aud = env.ACCESS_AUD, expiry = "5m") {
    const token = await new SignJWT({ type: "app", email })
      .setProtectedHeader({ alg: "RS256", kid: "local" })
      .setIssuer(env.ACCESS_ISSUER)
      .setAudience([aud])
      .setSubject("test-admin")
      .setExpirationTime(expiry)
      .sign(privateKey);
    return allowed(
      new Request("https://srtaserifa.es/tarjeta/suscriptores", {
        headers: { "Cf-Access-Jwt-Assertion": token },
      }),
      env,
    );
  }
  assert.equal(await check(), true);
  assert.equal(await check("other@example.com"), false);
  assert.equal(await check(undefined, "other"), false);
  assert.equal(await check(undefined, undefined, 1), false);
});
