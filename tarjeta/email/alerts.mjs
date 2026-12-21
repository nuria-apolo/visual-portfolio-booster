import { enabled, send } from "./service.mjs";

const panel = "https://srtaserifa.es/tarjeta/suscriptores";
function alertMessage(row, signature) {
  const email = row.channel === "email";
  const title = email ? "Nueva suscripción por correo" : "Nuevo dispositivo suscrito";
  const topics =
    row.article && row.project ? "Artículos y proyectos" : row.article ? "Artículos" : "Proyectos";
  const when = new Intl.DateTimeFormat("es-ES", {
    timeZone: "Europe/Madrid",
    dateStyle: "long",
    timeStyle: "short",
  }).format(row.created * 1000);
  const description = email
    ? "Alguien ha confirmado su suscripción a tus novedades."
    : "Se han activado los avisos en un navegador. Esta alta no incluye una dirección de correo.";
  return {
    attachments: [
      {
        filename: "srtaserifa.png",
        content_id: "firma-srtaserifa",
        content: btoa(String.fromCharCode(...new Uint8Array(signature))),
      },
    ],
    subject: title + " · Srta Serifa",
    text: [
      title,
      description,
      topics,
      when + " (Madrid)",
      email ? "Ver suscriptores → " + panel : "",
    ].join("\n\n"),
    html: `<div style="background:#f0f0f0;padding:24px 12px;color:#171717;font:16px/1.5 Arial,sans-serif"><div style="max-width:480px;margin:auto;background:white;border-radius:22px;padding:26px"><img src="cid:firma-srtaserifa" width="264" alt="srtaserifa _PRODUCT DESIGNER" style="display:block;width:264px;max-width:100%;height:auto;border:0" /><h1 style="font:normal 36px/1.1 Georgia,serif">${title}</h1><p>${description}</p><p><span style="display:inline-block;background:${email ? "#c8f36c" : "#8dceff"};padding:6px 14px;border-radius:22px">${topics}</span></p><p style="font-size:14px;color:#555">${when} (Madrid)</p>${email ? '<a style="display:inline-block;padding:13px 20px;background:#171717;color:white;border-radius:30px;text-decoration:none" href="' + panel + '">Ver suscriptores ↗</a>' : ""}</div></div>`,
  };
}

export async function processAlerts(env, signature, limit = 1) {
  if (!enabled(env) || !env.SUBSCRIBERS_ADMIN) return;
  const db = env.DB;
  for (let i = 0; i < limit; i++) {
    const row = await db
      .prepare(
        `UPDATE subscription_alerts SET attempts=attempts+1,ready=unixepoch()+600
      WHERE id=(SELECT id FROM subscription_alerts WHERE ready<=unixepoch() AND attempts<8 AND created>unixepoch()-86400 ORDER BY attempts,id LIMIT 1)
      RETURNING id,channel,article,project,created`,
      )
      .first();
    if (!row) break;
    try {
      const response = await send(
        env,
        { ...alertMessage(row, signature), to: [env.SUBSCRIBERS_ADMIN] },
        "srta-subscription-" + row.id + "-" + row.created,
      );
      if (!response?.id) throw Error();
      await db.prepare("DELETE FROM subscription_alerts WHERE id=?").bind(row.id).run();
    } catch {
      console.error("No se pudo completar el aviso privado de alta");
      break;
    }
  }
}
