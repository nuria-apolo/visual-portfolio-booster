import { createRemoteJWKSet, jwtVerify } from "jose";

const keys = new Map();
export async function allowed(req, env) {
  const { ACCESS_ISSUER: issuer, ACCESS_AUD: audience, SUBSCRIBERS_ADMIN: admin } = env;
  const token = req.headers.get("Cf-Access-Jwt-Assertion");
  if (
    !token ||
    !admin ||
    !audience ||
    !/^https:\/\/[a-z0-9-]+\.cloudflareaccess\.com$/.test(issuer)
  )
    return false;
  try {
    if (!keys.has(issuer))
      keys.set(issuer, createRemoteJWKSet(new URL("/cdn-cgi/access/certs", issuer)));
    const { payload } = await jwtVerify(token, keys.get(issuer), {
      issuer,
      audience,
      algorithms: ["RS256"],
      requiredClaims: ["exp", "sub", "email"],
    });
    return payload.type === "app" && payload.email.toLowerCase() === admin.toLowerCase();
  } catch {
    return false;
  }
}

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
