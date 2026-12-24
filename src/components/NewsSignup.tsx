import { useEffect, useState } from "react";
import { Bell, Mail } from "lucide-react";
import { channel, current, subscribe, type Channel } from "../../tarjeta/push.js";
import "./news-signup.css";

export function NewsSignup({ blog = false }: { blog?: boolean }) {
  const emailUrl = blog ? "/tarjeta/correo?tema=blog" : "/tarjeta/correo";
  const [mode, setMode] = useState<Channel | null>(null);
  const [saved, setSaved] = useState<Awaited<ReturnType<typeof current>>>(null);
  const active = !!saved;
  const articlesOff = blog && active && !saved.saved.article;
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let live = true;
    async function check() {
      const next = channel();
      setMode(next);
      if (next !== "push" || Notification.permission !== "granted") {
        setSaved(null);
        return;
      }
      setBusy(true);
      try {
        const subscription = await current();
        if (live) setSaved(subscription);
      } catch {
        if (live) setMessage("No se pudieron consultar tus preferencias.");
      } finally {
        if (live) setBusy(false);
      }
    }
    void check();
    window.addEventListener("pageshow", check);
    return () => {
      live = false;
      window.removeEventListener("pageshow", check);
    };
  }, []);

  async function enable() {
    setBusy(true);
    setMessage("");
    try {
      const result = await subscribe({ project: !blog });
      setMode(channel());
      setSaved(result);
      if (!result && channel() === "push")
        setMessage("No se activaron los avisos. Puedes volver a intentarlo.");
    } catch {
      setMode(channel());
      setMessage("No se ha podido guardar la suscripción. Vuelve a intentarlo.");
    } finally {
      setBusy(false);
    }
  }
  const email = mode !== null && mode !== "push";
  return (
    <aside className="news-signup" aria-label={blog ? "Suscripción al blog" : "Novedades de Srta Serifa"}>
      <div>
        <h2 className="news-title">
          {articlesOff ? "¿Quieres recibir también los artículos?"
            : active ? "Ya recibes mis avisos"
            : blog ? "¿Te aviso cuando publique un artículo?"
            : "¿Te aviso cuando publique algo nuevo?"}
        </h2>
        <p className="news-copy">
          {articlesOff ? "Activa los artículos en Mis avisos para seguir el blog."
            : active ? "Elige qué quieres recibir o desactiva los avisos cuando quieras."
            : email ? (mode === "blocked" ? "Los avisos están bloqueados. " : "") +
              (blog ? "Recibe los nuevos artículos del blog por correo."
                : "Elige si quieres recibir nuevos artículos, proyectos o ambos por correo.")
            : blog ? "Recibe un aviso en este dispositivo con cada nuevo artículo del blog."
            : "Recibe avisos de nuevos artículos y proyectos en este dispositivo. Puedes darte de baja cuando quieras."}{" "}
          <a href="/legal#privacidad">
            Privacidad
          </a>
        </p>
        {message && (
          <p role="status" className="news-copy">
            {message}
          </p>
        )}
      </div>
      <div className="news-actions">
        {active ? (
          <a className="news-action" href="/tarjeta/#avisos">
            <Bell size={18} /> Mis avisos
          </a>
        ) : email ? (
          <a className="news-action" href={emailUrl}>
            <Mail size={18} /> {blog ? "Suscribirme al blog ↗" : "Recibir novedades ↗"}
          </a>
        ) : mode ? (
          <button className="news-action" type="button" disabled={busy} onClick={enable}>
            <Bell size={18} />
            {busy ? "Un momento…" : blog ? "Suscribirme al blog" : "Recibir novedades"}
          </button>
        ) : (
          <a className="news-action" href="/tarjeta/#avisos">
            <Bell size={18} /> {blog ? "Suscribirme al blog" : "Recibir novedades"}
          </a>
        )}
        {!email && (
          <a className="news-action news-secondary" href={emailUrl} aria-label="Recibir novedades por correo">
            <Mail size={18} /> Por correo ↗
          </a>
        )}
        {mode === "ios" && (
          <a className="news-action news-secondary" href="/tarjeta/#avisos">
            <Bell size={18} /> Pantalla de inicio ↗
          </a>
        )}
      </div>
    </aside>
  );
}
