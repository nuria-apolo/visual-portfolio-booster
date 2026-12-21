import signature from "./email/firma.png";
import { processAlerts } from "./email/alerts.mjs";
import { allowed, auth } from "./email/admin.mjs";
import loginPage from "./email/login.html";
import loginScript from "./email/login.txt";
import { subscribers } from "./email/subscribers.mjs";
import adminPage from "./email/subscribers.html";
import adminScript from "./email/subscribers.txt";
import { buildPushPayload } from "@block65/webcrypto-web-push";
import { contact, enabled, signup, processEmail, unsubscribe } from "./email/service.mjs";
import pen from "./email/pluma.png";
import emailPage from "./email/page.html";
import emailForm from "./email/form.txt";
import html from "./card.html";
import sw from "./sw.txt";
import icon from "./icon.png";
import push from "./push.js";
import app from "./app.txt";
import css from "./style.css";
import portrait from "../src/assets/portrait-nuria-drawing.jpg";
import ink from "../src/assets/blog-tinta.webp";
import note from "../src/assets/note-mark.png";
import karma from "../src/assets/karma.svg";

const site = "https://srtaserifa.es";
const assets = {
  "pluma.png": [pen, "image/png"],
  "icon.png": [icon, "image/png"],
  "portrait.jpg": [portrait, "image/jpeg"],
  "ink.webp": [ink, "image/webp"],
  "note.png": [note, "image/png"],
  "karma.svg": [karma, "image/svg+xml"],
  "style.css": [css, "text/css"],
  "sw.js": [sw, "application/javascript"],
  "push.js": [push, "application/javascript"],
  "app.js": [app, "application/javascript"],
};
function reply(body, type = "text/plain", status = 200, extra = {}) {
  return new Response(body, {
    status,
    headers: {
      "Content-Type": type,
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "DENY",
      "Referrer-Policy": "no-referrer",
      ...extra,
    },
  });
}
const bad = () => reply("Solicitud no válida", "text/plain", 400);
const validService =
  /^(?:fcm\.googleapis\.com|(?:[\w-]+\.)*push\.apple\.com|updates\.push\.services\.mozilla\.com|(?:[\w-]+\.)+notify\.windows\.com)$/;
async function manage(req, env) {
  if (
    req.headers.get("Origin") !== new URL(req.url).origin ||
    req.headers.get("Content-Type") !== "application/json" ||
    Number(req.headers.get("content-length")) > 4096
  )
    return bad();
  const data = await req.json().catch(() => null);
  if (!data?.subscription?.keys) return bad();
  const {
    endpoint,
    keys: { auth, p256dh },
  } = data.subscription;
  if (typeof endpoint !== "string" || endpoint.length > 2048 || !URL.canParse(endpoint))
    return bad();
  const url = new URL(endpoint);
  if (
    url.protocol !== "https:" ||
    url.port ||
    url.username ||
    url.password ||
    !validService.test(url.hostname) ||
    !/^[-_A-Za-z0-9]{22}$/.test(auth) ||
    !/^[-_A-Za-z0-9]{87}$/.test(p256dh)
  )
    return bad();
  const keys = JSON.stringify({ auth, p256dh }),
    db = env.DB;
  if (data.action === "read") {
    const prefs = await db
      .prepare("SELECT article,project FROM subscriptions WHERE endpoint=? AND keys_json=?")
      .bind(endpoint, keys)
      .first();
    return reply(JSON.stringify(prefs), "application/json");
  }
  if (data.action === "remove") {
    await db
      .prepare("DELETE FROM subscriptions WHERE endpoint=? AND keys_json=?")
      .bind(endpoint, keys)
      .run();
    return reply("OK");
  }
  if (
    data.action !== "save" ||
    typeof data.article !== "boolean" ||
    typeof data.project !== "boolean" ||
    !(data.article || data.project)
  )
    return bad();
  const result = await db
    .prepare(
      `INSERT INTO subscriptions(endpoint,keys_json,article,project,consent_at) VALUES (?,?,?,?,unixepoch())
 ON CONFLICT(endpoint) DO UPDATE SET article=excluded.article,project=excluded.project,consent_at=excluded.consent_at
 WHERE subscriptions.keys_json=excluded.keys_json`,
    )
    .bind(endpoint, keys, +data.article, +data.project)
    .run();
  return result.meta.changes ? reply("OK") : bad();
}

async function discover(env) {
  const db = env.DB;
  const response = await fetch(site + "/sitemap.xml");
  if (!response.ok) throw Error("Sitemap no disponible");
  const { results } = await db.prepare("SELECT url FROM posts").all();
  if (!results.length) throw Error("Falta el inventario inicial");
  const known = new Set(results.map((r) => r.url));
  const links = (await response.text()).matchAll(
    /<loc>(https:\/\/srtaserifa\.es\/(proyectos|publicaciones)\/[a-z0-9-]+)<\/loc>/g,
  );
  let budget = 5;
  for (const [, url, section] of links) {
    if (known.has(url)) continue;
    if (!budget--) break;
    const page = await fetch(url, { redirect: "manual" });
    if (page.status !== 200) continue;
    let canonical, title, summary;
    await new HTMLRewriter()
      .on("link[rel=canonical]", {
        element(e) {
          canonical = e.getAttribute("href");
        },
      })
      .on('meta[name="description"]', {
        element(e) {
          summary = e.getAttribute("content");
        },
      })
      .on('meta[property="og:title"]', {
        element(e) {
          title = e.getAttribute("content");
        },
      })
      .transform(page)
      .text();
    if (canonical !== url || !title) continue;
    const kind = section === "proyectos" ? "project" : "article";
    title = title.split(/ [·|—] (?:Srta Serifa|Núria)/i)[0].slice(0, 120);
    await db.batch([
      db
        .prepare("INSERT OR IGNORE INTO posts(url,kind,title,added) VALUES (?,?,?,unixepoch())")
        .bind(url, kind, title),
      db
        .prepare(
          `INSERT OR IGNORE INTO deliveries(subscriber,url) SELECT id,? FROM subscriptions WHERE ${kind}=1 AND changes()=1`,
        )
        .bind(url),
      ...(enabled(env)
        ? [
            db
              .prepare("INSERT OR IGNORE INTO email_outbox(url,summary) VALUES (?,?)")
              .bind(url, (summary || "").slice(0, 320)),
            db
              .prepare(
                `INSERT OR IGNORE INTO email_jobs(member,url) SELECT id,? FROM email_members WHERE ${kind}=1 AND changes()=1`,
              )
              .bind(url),
          ]
        : []),
    ]);
  }
}
async function deliver(env) {
  const db = env.DB;
  const { results } = await db
    .prepare(
      `SELECT d.*,s.endpoint,s.keys_json,s.article,s.project,p.title,p.kind
 FROM deliveries d JOIN subscriptions s ON s.id=d.subscriber JOIN posts p ON p.url=d.url
 WHERE d.available<=unixepoch() ORDER BY d.attempts,d.rowid LIMIT 20`,
    )
    .all();
  for (const row of results) {
    const pair = [row.subscriber, row.url];
    const claim = await db
      .prepare(
        "UPDATE deliveries SET available=unixepoch()+600,attempts=attempts+1 WHERE subscriber=? AND url=? AND available<=unixepoch()",
      )
      .bind(...pair)
      .run();
    if (!claim.meta.changes) continue;
    let status = 0;
    if (row[row.kind]) {
      try {
        const message = {
          title:
            row.kind === "article"
              ? "Nuevo artículo · Srta Serifa"
              : "Nuevo proyecto · Srta Serifa",
          body: row.title,
          url: row.url,
        };
        const payload = await buildPushPayload(
          { data: JSON.stringify(message), options: { ttl: 86400 } },
          { endpoint: row.endpoint, keys: JSON.parse(row.keys_json) },
          { subject: "mailto:srtaserifa@icloud.com", publicKey: env.PUB, privateKey: env.PRIV },
        );
        status = (
          await fetch(row.endpoint, {
            ...payload,
            redirect: "manual",
            signal: AbortSignal.timeout(6000),
          })
        ).status;
        console.log("Servicio push", status);
      } catch {
        console.error("No se pudo enviar un aviso");
      }
    }
    if (status === 404 || status === 410)
      await db.prepare("DELETE FROM subscriptions WHERE id=?").bind(row.subscriber).run();
    else if (!row[row.kind] || (status >= 200 && status < 300) || row.attempts >= 4)
      await db
        .prepare("DELETE FROM deliveries WHERE subscriber=? AND url=?")
        .bind(...pair)
        .run();
  }
}
export default {
  async scheduled(_, env) {
    try {
      await discover(env);
    } finally {
      await Promise.all([
        deliver(env),
        processEmail(env),
        processAlerts(env, signature, 5),
        env.DB.batch([
          env.DB.prepare("DELETE FROM subscription_alerts WHERE created<=unixepoch()-86400"),
          env.DB.prepare("DELETE FROM admin_sessions WHERE expires<=unixepoch()"),
          env.DB.prepare(
            "UPDATE admin_challenge SET proof=NULL WHERE expires<=unixepoch() AND proof IS NOT NULL",
          ),
          env.DB.prepare(
            "DELETE FROM admin_challenge WHERE period<=unixepoch()-3600 AND expires<=unixepoch()",
          ),
        ]),
      ]);
    }
  },
  async fetch(req, env, ctx) {
    const { pathname } = new URL(req.url);
    if (pathname === "/tarjeta") return Response.redirect(new URL("/tarjeta/", req.url), 302);
    if (!pathname.startsWith("/tarjeta/")) return reply("", "text/plain", 404);
    const route = pathname.slice("/tarjeta/".length);
    if (route === "suscriptores/acceso") return auth(req, env);
    if (route === "suscriptores/acceso.js" && req.method === "GET")
      return reply(loginScript, "application/javascript");
    if (route === "suscriptores" || route === "suscriptores/panel.js") {
      const headers = {
        "X-Robots-Tag": "noindex, nofollow",
        "Content-Security-Policy":
          "default-src 'self'; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
      };
      if (!(await allowed(req, env))) {
        if (req.method === "GET" && route === "suscriptores")
          return reply(loginPage, "text/html; charset=utf-8", 200, headers);
        return reply("", "text/plain", 403, headers);
      }
      if (req.method === "GET") {
        return route === "suscriptores"
          ? reply(adminPage, "text/html; charset=utf-8", 200, headers)
          : reply(adminScript, "application/javascript", 200, headers);
      }
      if (
        req.method !== "POST" ||
        route !== "suscriptores" ||
        req.headers.get("Origin") !== new URL(req.url).origin ||
        req.headers.get("Content-Type") !== "application/json" ||
        !(Number(req.headers.get("Content-Length")) <= 4096)
      )
        return bad();
      const query = await req.json().catch(() => null);
      if (!query || typeof query.search !== "string") return bad();
      return reply(
        JSON.stringify(await subscribers(env.DB, query)),
        "application/json",
        200,
        headers,
      );
    }
    if (route === "contacto") return contact(req, env);
    if (route === "baja" && req.method === "POST") return unsubscribe(req, env);
    if (req.method === "POST" && (route === "correo" || route === "subscription")) {
      const response = await (route === "correo" ? signup(req, env) : manage(req, env));
      if (route === "correo" ? response.status === 204 : response.status === 200)
        ctx.waitUntil(processAlerts(env, signature));
      return response;
    }
    if (!["GET", "HEAD"].includes(req.method)) return bad();
    if (Object.hasOwn(assets, route)) return reply(...assets[route]);
    if (route === "correo.js") return reply(emailForm, "application/javascript");
    if (route === "correo")
      return reply(emailPage, "text/html; charset=utf-8", 200, {
        "X-Robots-Tag": "noindex",
        "Content-Security-Policy":
          "default-src 'self'; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'",
      });
    if (route === "push-key") return reply(env.PUB);
    if (route === "contacto.vcf")
      return reply(
        [
          "BEGIN:VCARD",
          "VERSION:3.0",
          "N:López;Núria;;;",
          "FN:Núria López",
          "ORG:Srta Serifa",
          "TITLE:Product Designer",
          "EMAIL:srtaserifa@icloud.com",
          "URL:https://srtaserifa.es/",
          "END:VCARD",
          "",
        ].join("\r\n"),
        "text/vcard; charset=utf-8",
        200,
        { "Content-Disposition": 'attachment; filename="Nuria-Lopez.vcf"' },
      );
    if (route === "manifest.webmanifest")
      return reply(
        JSON.stringify({
          name: "Srta Serifa",
          short_name: "Srta Serifa",
          display: "standalone",
          scope: "/tarjeta/",
          start_url: "/tarjeta/",
          id: "/tarjeta/",
          background_color: "#f0f0f0",
          theme_color: "#f0f0f0",
          icons: [{ src: "icon.png", sizes: "512x512", type: "image/png" }],
        }),
        "application/manifest+json",
      );
    if (route === "latest") {
      const { results } = await env.DB.prepare(
        "SELECT url,title,kind FROM posts WHERE added>0 ORDER BY added DESC,rowid DESC LIMIT 50",
      ).all();
      return reply(
        JSON.stringify(
          ["article", "project"].map((k) => results.find((r) => r.kind === k)).filter(Boolean),
        ),
        "application/json",
      );
    }
    if (route !== "") return reply("", "text/plain", 404);
    return reply(html, "text/html; charset=utf-8", 200, {
      "Content-Security-Policy":
        "default-src 'self'; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'",
    });
  },
};
