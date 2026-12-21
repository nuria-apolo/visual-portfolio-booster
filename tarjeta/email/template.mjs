const site = "https://srtaserifa.es";
const esc = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

export function publication({ kind, title, url, summary, art, preferences, preview = false }) {
  const article = kind === "article";
  if (!art && article) art = site + "/tarjeta/pluma.png";
  const label = article ? "Nuevo artículo" : "Nuevo proyecto";
  const cta = article ? "Leer artículo" : "Ver proyecto";
  const accent = article ? "#c8f36c" : "#8dceff";
  const subject = (preview ? "[Prueba] " : "") + title + " · Srta Serifa";
  const unsubscribe = preferences;
  const footer = preview
    ? "Vista previa · No se ha creado ninguna suscripción."
    : 'Recibes este correo porque elegiste los avisos de Srta Serifa.<br><a style="color:#56565b" href="' +
      unsubscribe +
      '">Gestionar preferencias o darme de baja</a> · <a style="color:#56565b" href="https://srtaserifa.es/legal#privacidad">Privacidad</a>';
  const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>
<body style="margin:0;background:#f0f0f0;color:#171717;font-family:Arial,Helvetica,sans-serif">
<div style="display:none;max-height:0;overflow:hidden">${esc(summary)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#f0f0f0"><tr><td align="center" style="padding:18px 12px 24px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px">
<tr><td style="padding:4px 8px 18px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr>
<td width="49"><a href="${site}/"><img width="40" height="40" style="display:block;border:0" alt="" src="${site}/tarjeta/icon.png"></a></td>
<td style="font:italic 24px Georgia,serif;letter-spacing:-1px;color:#171717">srtaserifa</td>
<td align="right" style="font:13px Arial,sans-serif;color:#555">Núria López</td></tr></table></td></tr>
<tr><td bgcolor="#ffffff" style="border-radius:22px;padding:24px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
<td><span style="display:inline-block;font:14px Arial,sans-serif;color:#171717;padding:8px 14px;border-radius:32px;background:${accent}">${label}</span></td>
${art ? '<td align="right" width="100"><img src="' + esc(art) + '" width="96" height="96" alt="" style="display:block;border-radius:16px"></td>' : ""}</tr></table>
<h1 style="font:normal 37px/1.06 Georgia,serif;letter-spacing:-1.45px;margin:18px 0;color:#171717">${esc(title)}</h1>
<p style="font:17px/1.52 Arial,sans-serif;letter-spacing:-.25px;color:#404040;margin:0 0 24px">${esc(summary)}</p>
<a style="display:inline-block;background:#171717;color:#fff;text-decoration:none;padding:15px 24px;border-radius:32px;font:16px Arial,sans-serif" href="${esc(url)}">${cta} &nbsp;↗</a>
</td></tr>
<tr><td align="center" style="padding:22px 4px 0;font:13px/1.6 Arial,sans-serif;color:#56565b"><a style="color:#171717;text-decoration:none" href="${site}/">srtaserifa.es</a> &nbsp; · &nbsp; <a href="${site}/tarjeta/" style="color:#171717">Mi tarjeta</a><br>${footer}</td></tr>
</table></td></tr></table></body></html>`;
  return {
    subject,
    html,
    text: `Núria López · Srta Serifa\n\n${label}\n${title}\n\n${summary}\n\n${cta} → ${url}\n\n${preview ? "Vista previa · No se ha creado ninguna suscripción." : "Gestionar preferencias o darme de baja: " + unsubscribe + "\nPrivacidad: https://srtaserifa.es/legal#privacidad"}`,
  };
}
