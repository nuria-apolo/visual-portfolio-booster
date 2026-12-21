import { send, enabled } from "./service.mjs";

const cookie = "__Host-serifa-panel";
const path = "https://srtaserifa.es/tarjeta/suscriptores";
const configured = (env) =>
  enabled(env) && !!env.SUBSCRIBERS_ADMIN && env.PANEL_SECRET?.length >= 32;
const sessionId = (req) =>
  (req.headers.get("Cookie") || "")
    .split(/;\s*/)
    .find((v) => v.startsWith(cookie + "="))
    ?.slice(cookie.length + 1);
const hex = (bytes) =>
  Array.from(new Uint8Array(bytes), (x) => x.toString(16).padStart(2, "0")).join("");
const random = () => hex(crypto.getRandomValues(new Uint8Array(32)));
async function proof(env, value) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(env.PANEL_SECRET),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  return hex(
    await crypto.subtle.sign("HMAC", key, enc.encode(env.SUBSCRIBERS_ADMIN + "|" + value)),
  );
}
function digits() {
  const buf = new Uint32Array(1);
  do {
    crypto.getRandomValues(buf);
  } while (buf[0] >= 4294000000);
  return String(buf[0] % 1000000).padStart(6, "0");
}
const result = (status, token) =>
  new Response(null, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
      ...(token !== undefined
        ? {
            "Set-Cookie":
              cookie +
              "=" +
              token +
              "; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=" +
              (token ? 86400 : 0),
          }
        : {}),
    },
  });

export async function allowed(req, env) {
  const token = sessionId(req);
  if (!configured(env) || !token || !/^[a-f0-9]{64}$/.test(token)) return false;
  return !!(await env.DB.prepare(
    "SELECT 1 FROM admin_sessions WHERE proof=? AND expires>unixepoch()",
  )
    .bind(await proof(env, "session:" + token))
    .first());
}

async function issue(env) {
  const code = digits(),
    nonce = random();
  // One live challenge across all devices. A repeated request cannot invalidate it.
  const row = await env.DB.prepare(
    `INSERT INTO admin_challenge VALUES(1,?,?,unixepoch()+600,0,unixepoch(),1)
    ON CONFLICT(id) DO UPDATE SET nonce=excluded.nonce,proof=excluded.proof,expires=excluded.expires,
    tries=0, sent=CASE WHEN period<=unixepoch()-3600 THEN 1 ELSE sent+1 END,
    period=CASE WHEN period<=unixepoch()-3600 THEN unixepoch() ELSE period END
    WHERE expires<=unixepoch() AND (sent<3 OR period<=unixepoch()-3600)
    RETURNING id`,
  )
    .bind(nonce, await proof(env, "code:" + nonce + ":" + code))
    .first();
  if (!row) return result(429);
  try {
    await send(
      env,
      {
        to: [env.SUBSCRIBERS_ADMIN],
        subject: "Tu código de acceso al panel · Srta Serifa",
        text:
          "Tu código de acceso es " +
          code +
          ". Caduca en 10 minutos y solo sirve una vez. No lo compartas. Si no lo has pedido, ignora el mensaje.\n\n" +
          path,
        html:
          '<div style="font:16px/1.5 Arial,sans-serif;color:#171717;max-width:480px;margin:auto;padding:24px"><p style="font:26px Georgia,serif">srtaserifa</p><h1 style="font:36px Georgia,serif">Acceso a Suscriptores</h1><p>Introduce este código en el panel privado.</p><p style="display:inline-block;background:#c8f36c;padding:12px 22px;border-radius:32px;font:bold 30px monospace;letter-spacing:5px">' +
          code +
          '</p><p>Caduca en 10 minutos y solo sirve una vez. No lo compartas.</p><p><a style="color:#171717" href="' +
          path +
          '">Abrir el panel ↗</a></p><p>Si no lo has pedido, ignora este correo.</p></div>',
      },
      "panel-" + nonce,
    );
    return result(202);
  } catch {
    await env.DB.prepare("UPDATE admin_challenge SET expires=0,proof=NULL WHERE nonce=?")
      .bind(nonce)
      .run();
    return result(503);
  }
}
async function verify(env, code) {
  if (typeof code !== "string" || !/^\d{6}$/.test(code)) return result(400);
  const challenge = await env.DB.prepare("SELECT nonce FROM admin_challenge WHERE id=1").first();
  if (!challenge) return result(401);
  const hash = await proof(env, "code:" + challenge.nonce + ":" + code);
  // D1 serializes this compare-and-consume so concurrent requests cannot reuse a code.
  const row = await env.DB.prepare(
    `UPDATE admin_challenge SET
    tries=CASE WHEN proof=? THEN -1 ELSE tries+1 END,
    expires=CASE WHEN proof=? THEN 0 ELSE expires END,
    proof=CASE WHEN proof=? OR tries>=4 THEN NULL ELSE proof END
    WHERE id=1 AND nonce=? AND expires>unixepoch() AND tries BETWEEN 0 AND 4 AND proof IS NOT NULL
    RETURNING tries`,
  )
    .bind(hash, hash, hash, challenge.nonce)
    .first();
  if (row?.tries !== -1) return result(401);
  const token = random();
  await env.DB.prepare("INSERT INTO admin_sessions VALUES (?,unixepoch()+86400)")
    .bind(await proof(env, "session:" + token))
    .run();
  return result(204, token);
}
export async function auth(req, env) {
  if (
    req.method !== "POST" ||
    req.headers.get("Origin") !== new URL(req.url).origin ||
    req.headers.get("Content-Type") !== "application/json" ||
    Number(req.headers.get("Content-Length")) > 512
  )
    return result(403);
  if (!configured(env)) return result(503);
  const data = await req.json().catch(() => null);
  if (data?.action === "send") return issue(env);
  if (data?.action === "verify") return verify(env, data.code);
  if (data?.action === "logout") {
    const token = sessionId(req);
    if (token)
      await env.DB.prepare("DELETE FROM admin_sessions WHERE proof=?")
        .bind(await proof(env, "session:" + token))
        .run();
    return result(204, "");
  }
  return result(400);
}
