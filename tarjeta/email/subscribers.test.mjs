import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import { subscribers } from "./subscribers.mjs";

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
