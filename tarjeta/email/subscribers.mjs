export async function subscribers(db, { search = "", topic = "", page = 1 }) {
  const filter = topic === "article" ? "article=1" : topic === "project" ? "project=1" : "1";
  const where = " WHERE " + filter + " AND instr(lower(email),lower(?))>0";
  const term = String(search).trim().slice(0, 254);
  const offset = (Math.max(1, Math.min(1000000, Number.parseInt(page, 10) || 1)) - 1) * 25;
  const [counts, matches, rows] = await db.batch([
    db.prepare(
      "SELECT count(*) total, total(article) articles, total(project) projects FROM email_members",
    ),
    db.prepare("SELECT count(*) found FROM email_members" + where).bind(term),
    db
      .prepare(
        "SELECT email,confirmed,article,project FROM email_members" +
          where +
          " ORDER BY confirmed DESC,id DESC LIMIT 25 OFFSET ?",
      )
      .bind(term, offset),
  ]);
  return { ...counts.results[0], ...matches.results[0], members: rows.results };
}
