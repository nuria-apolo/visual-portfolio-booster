import { useEffect, useState } from "react";
import { Bell, Mail } from "lucide-react";
import { channel, current, subscribe, type Channel } from "../../tarjeta/push.js";
import "./news-signup.css";

export function NewsSignup() {
  const [mode, setMode] = useState<Channel | null>(null);
  const [active, setActive] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let live = true;
    async function check() {
      const next = channel();
      setMode(next);
      if (next !== "push" || Notification.permission !== "granted") {
        setActive(false);
        return;
      }
      setBusy(true);
      try {
        const subscription = await current();
        if (live) setActive(!!subscription);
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
      const result = await subscribe();
      setMode(channel());
      setActive(!!result);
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
    <aside className="news-signup" aria-label="Novedades de Srta Serifa">
      <div>
        <h2 className="news-title">
          {active
            ? "Ya recibes mis avisos"
            : email
              ? "¿Te aviso por correo?"
              : "¿Te aviso cuando publique algo nuevo?"}
        </h2>
        <p className="news-copy">
          {active
            ? "Elige qué quieres recibir o desactiva los avisos cuando quieras."
            : email
              ? (mode === "blocked" ? "Los avisos están bloqueados. " : "") +
                "Elige si quieres recibir nuevos artículos, proyectos o ambos."
              : "Recibe avisos de nuevos artículos y proyectos en este dispositivo. Puedes darte de baja cuando quieras."}{" "}
          <a href="/legal#privacidad" style={{ textDecoration: "underline" }}>
            Privacidad
          </a>
        </p>
        {!email && (
          <a className="news-help" href="/tarjeta/correo">
            Recibir novedades por correo ↗
          </a>
        )}
        {mode === "ios" && (
          <a className="news-help" href="/tarjeta/#avisos">
            Prefiero avisos en la pantalla de inicio ↗
          </a>
        )}
        {message && (
          <p role="status" className="news-copy">
            {message}
          </p>
        )}
      </div>
      {active ? (
        <a className="news-action" href="/tarjeta/#avisos">
          <Bell size={18} />
          Mis avisos
        </a>
      ) : email ? (
        <a className="news-action" href="/tarjeta/correo">
          <Mail size={18} />
          Recibir novedades ↗
        </a>
      ) : mode ? (
        <button className="news-action" type="button" disabled={busy} onClick={enable}>
          <Bell size={18} />
          {busy ? "Un momento…" : "Recibir novedades"}
        </button>
      ) : (
        <a className="news-action" href="/tarjeta/#avisos">
          <Bell size={18} />
          Recibir novedades
        </a>
      )}
    </aside>
  );
}
