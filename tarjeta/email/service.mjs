import { publication } from "./template.mjs";

const replyAddress = "srtaserifa@icloud.com";

export function enabled(env) {
  return env.EMAIL_ENABLED === "yes" && !!(env.RESEND_API_KEY && env.EMAIL_FROM);
}
const secret = () => (crypto.randomUUID() + crypto.randomUUID()).replaceAll("-", "");
const valid = (token) => typeof token === "string" && /^[a-f0-9]{64}$/.test(token);
export async function send(env, body, id) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: "Bearer " + env.RESEND_API_KEY,
      "Content-Type": "application/json",
      "Idempotency-Key": id,
    },
    body: JSON.stringify({ from: env.EMAIL_FROM, reply_to: [replyAddress], ...body }),
    redirect: "manual",
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw Error("Resend HTTP " + res.status);
  return res.json();
}
const digest = async (value) =>
  Array.from(
    new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value))),
    (b) => b.toString(16).padStart(2, "0"),
  ).join("");
const reply = (status) => new Response(null, { status, headers: { "Cache-Control": "no-store" } });
async function countRequests(db, ip) {
  const limit = await db
    .prepare(
      "INSERT INTO email_limits VALUES (?,1,unixepoch()+3600) ON CONFLICT(fingerprint) DO UPDATE SET hits=CASE WHEN expires<unixepoch() THEN 1 ELSE hits+1 END,expires=CASE WHEN expires<unixepoch() THEN unixepoch()+3600 ELSE expires END RETURNING hits",
    )
    .bind(ip)
    .first();
  return limit;
}

const contactTopics = [
  "Imagen corporativa",
  "Branding estratégico",
  "Diseño y desarrollo web",
  "UX y producto digital",
  "Consultoría de diseño",
  "Inteligencia artificial",
  "Otra propuesta",
];

export async function contact(req, env) {
  if (req.method !== "POST") return reply(405);
  if (req.headers.get("Origin") !== new URL(req.url).origin) return reply(403);
  if (req.headers.get("Content-Type") !== "application/json") return reply(415);
  if (!(Number(req.headers.get("Content-Length")) <= 32768)) return reply(413);
  const raw = await req.text();
  if (raw.length > 32768) return reply(413);
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    return reply(400);
  }
  if (!data || data.website || data.privacy !== "read") return reply(400);
  const field = (key) => (typeof data[key] === "string" ? data[key].trim() : "");
  const name = field("name"),
    email = field("email"),
    message = field("message");
  const topic = field("topic"),
    source = field("source");
  if (
    !name ||
    name.length > 120 ||
    /[\r\n]/.test(name) ||
    !message ||
    message.length > 5000 ||
    email.length > 254 ||
    !/^[a-z0-9._%+'-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email) ||
    !contactTopics.includes(topic) ||
    !["", "Google", "Redes sociales", "Una recomendación", "Otro medio"].includes(source)
  )
    return reply(400);
  if (!enabled(env)) return reply(503);
  try {
    const key = await digest(
      env.RESEND_API_KEY + ":contact:" + req.headers.get("CF-Connecting-IP"),
    );
    if ((await countRequests(env.DB, key)).hits > 5) return reply(429);
    const text =
      [name, email, topic, source && "Origen: " + source].filter(Boolean).join("\n") +
      "\n\n" +
      message;
    const id = await digest(JSON.stringify([text, Math.floor(Date.now() / 300000)]));
    const result = await send(
      env,
      {
        to: [replyAddress],
        reply_to: [email],
        subject: "Contacto web · " + topic,
        text,
      },
      "contact-" + id,
    );
    return reply(result?.id ? 204 : 502);
  } catch {
    return reply(502);
  }
}

async function confirm(env, token) {
  const db = env.DB;
  const hash = await digest(token);
  const [insert] = await db.batch([
    db
      .prepare(
        `INSERT INTO email_members(email,article,project,confirmed,manage,stop)
      SELECT email,article,project,unixepoch(),?,? FROM email_pending WHERE token=? AND created>unixepoch()-86400
      ON CONFLICT(email) DO UPDATE SET article=excluded.article,project=excluded.project,confirmed=excluded.confirmed`,
      )
      .bind(secret(), secret(), hash),
    db
      .prepare(
        "DELETE FROM email_pending WHERE email=(SELECT email FROM email_pending WHERE token=?) AND created<=(SELECT created FROM email_pending WHERE token=?)",
      )
      .bind(hash, hash),
  ]);
  return reply(insert.meta.changes ? 204 : 410);
}
async function remove(db, field, token) {
  if (!valid(token)) return reply(400);
  await db.batch([
    db
      .prepare(
        "DELETE FROM email_pending WHERE email=(SELECT email FROM email_members WHERE " +
          field +
          "=?)",
      )
      .bind(token),
    db.prepare("DELETE FROM email_members WHERE " + field + "=?").bind(token),
  ]);
  return reply(204);
}
export async function unsubscribe(req, env) {
  const content = req.headers.get("content-type") || "";
  if (
    !content.startsWith("application/x-www-form-urlencoded") &&
    !content.startsWith("multipart/form-data")
  )
    return reply(400);
  const form = await req.formData().catch(() => null);
  if (form?.get("List-Unsubscribe") !== "One-Click") return reply(400);
  return remove(env.DB, "stop", new URL(req.url).searchParams.get("id"));
}
async function manage(db, { manage, action, article, project }) {
  if (action === "remove") return remove(db, "manage", manage);
  if (action === "read") {
    const state = await db
      .prepare("SELECT article,project FROM email_members WHERE manage=?")
      .bind(manage)
      .first();
    return state ? Response.json(state, { headers: { "Cache-Control": "no-store" } }) : reply(410);
  }
  if (
    action !== "save" ||
    typeof article !== "boolean" ||
    typeof project !== "boolean" ||
    !(article || project)
  )
    return reply(400);
  const result = await db
    .prepare("UPDATE email_members SET article=?,project=? WHERE manage=?")
    .bind(+article, +project, manage)
    .run();
  return reply(result.meta.changes ? 204 : 410);
}
export async function signup(req, env) {
  if (
    req.headers.get("Origin") !== new URL(req.url).origin ||
    req.headers.get("Content-Type") !== "application/json" ||
    Number(req.headers.get("Content-Length")) > 2048
  )
    return reply(400);
  const data = await req.json().catch(() => null);
  if (!data) return reply(400);
  if (valid(data.manage)) return manage(env.DB, data);
  if (!enabled(env)) return reply(503);
  try {
    if (typeof data.token === "string" && /^[a-f0-9]{64}$/.test(data.token))
      return await confirm(env, data.token);
    const { article, project } = data;
    const email = typeof data.email === "string" ? data.email.trim().toLowerCase() : "";
    if (
      typeof article !== "boolean" ||
      typeof project !== "boolean" ||
      !(article || project) ||
      email.length > 254 ||
      !/^[a-z0-9._%+'-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(email)
    )
      return reply(400);
    const db = env.DB;
    const ip = await digest(env.RESEND_API_KEY + ":" + req.headers.get("CF-Connecting-IP"));
    const limit = await countRequests(db, ip);
    if (limit.hits > 10) return reply(429);
    const token = (crypto.randomUUID() + crypto.randomUUID()).replaceAll("-", "");
    const result = await db
      .prepare(
        "INSERT INTO email_pending(token,email,article,project) SELECT ?,?,?,? WHERE NOT EXISTS(SELECT 1 FROM email_pending WHERE email=? AND created>unixepoch()-600)",
      )
      .bind(await digest(token), email, +article, +project, email)
      .run();
    if (!result.meta.changes) return reply(429);
    const link = "https://srtaserifa.es/tarjeta/correo#" + token;
    const choice =
      article && project ? "artículos y proyectos" : article ? "artículos" : "proyectos";
    const copy =
      "Has pedido recibir mis nuevos " +
      choice +
      ". Confirma tu suscripción en las próximas 24 horas. Si no lo has solicitado, ignora este correo.";
    await send(
      env,
      {
        to: [email],
        subject: "Confirma tus avisos de Srta Serifa",
        html:
          '<div style="font:17px/1.5 Arial,sans-serif;max-width:500px;margin:auto;padding:24px"><h1 style="font:36px Georgia,serif">Srta Serifa</h1><p>' +
          copy +
          '</p><a style="display:inline-block;background:#171717;color:white;padding:13px 20px;border-radius:28px" href="' +
          link +
          '">Confirmar mi suscripción ↗</a></div>',
        text: copy + "\n" + link,
      },
      "confirm-" + (await digest(token)),
    );
    return reply(202);
  } catch (e) {
    console.error("No se pudo completar el alta de correo");
    return reply(503);
  }
}
export async function processEmail(env) {
  const db = env.DB;
  await db.batch([
    db.prepare("DELETE FROM email_pending WHERE created<unixepoch()-86400"),
    db.prepare("DELETE FROM email_limits WHERE expires<unixepoch()"),
    db.prepare("DELETE FROM consent_events WHERE expires<=unixepoch()"),
  ]);
  if (!enabled(env)) return;
  const { results } = await db
    .prepare(
      `SELECT j.url,j.member,j.attempts,m.email,m.manage,m.stop,m.article,m.project,p.title,p.kind,o.summary
    FROM email_jobs j JOIN email_members m ON m.id=j.member JOIN posts p ON p.url=j.url JOIN email_outbox o ON j.url=o.url
    WHERE j.ready<=unixepoch() AND j.attempts<8 ORDER BY j.attempts,j.rowid LIMIT 12`,
    )
    .all();
  for (const row of results) {
    const args = [row.member, row.url];
    if (row[row.kind]) {
      const claim = await db
        .prepare(
          "UPDATE email_jobs SET ready=unixepoch()+600,attempts=attempts+1 WHERE member=? AND url=? AND ready<=unixepoch()",
        )
        .bind(...args)
        .run();
      if (!claim.meta.changes) continue;
      const message = publication({
        ...row,
        summary: row.summary || "Ya puedes leerlo en mi web.",
        preferences: "https://srtaserifa.es/tarjeta/correo#mis-avisos-" + row.manage,
      });
      try {
        await send(
          env,
          {
            ...message,
            to: [row.email],
            headers: {
              "List-Unsubscribe": "<https://srtaserifa.es/tarjeta/baja?id=" + row.stop + ">",
              "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
            },
          },
          "news-" + row.member + "-" + (await digest(row.url)),
        );
      } catch {
        console.error("Envío pendiente de reintento");
        continue;
      }
    }
    await db
      .prepare("DELETE FROM email_jobs WHERE member=? AND url=?")
      .bind(...args)
      .run();
  }
}
