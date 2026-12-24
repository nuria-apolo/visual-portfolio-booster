import { ColumnGrip } from "@/components/ViewSettings";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter } from "@/components/SiteFooter";
import { absoluteAssetUrl, HOME_OG_IMAGE } from "@/lib/seo";

const BASE_URL = "https://srtaserifa.es";
const CONTACT_URL = `${BASE_URL}/contacto`;
const PAGE_TITLE = "Contacto profesional con Núria López | Srta Serifa";
const PAGE_DESCRIPTION =
  "Contacta con Núria López para hablar de proyectos y oportunidades en diseño UX, producto digital, dirección de diseño y marca.";

export const Route = createFileRoute("/contacto")({
  validateSearch: (search) => ({ tema: search.tema === "identidad" ? "identidad" : undefined }),
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: CONTACT_URL },
      { property: "og:image", content: absoluteAssetUrl(HOME_OG_IMAGE) },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      { name: "twitter:image", content: absoluteAssetUrl(HOME_OG_IMAGE) },
    ],
    links: [{ rel: "canonical", href: CONTACT_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "@id": `${CONTACT_URL}#webpage`,
          url: CONTACT_URL,
          name: "Contacto profesional — Srta Serifa",
          description: PAGE_DESCRIPTION,
          inLanguage: "es-ES",
          mainEntity: {
            "@id": `${BASE_URL}/#organization`,
          },
        }),
      },
    ],
  }),
  component: ContactPage,
});

const topics = [
  "Imagen corporativa",
  "Branding estratégico",
  "Diseño y desarrollo web",
  "UX y producto digital",
  "Consultoría de diseño",
  "Inteligencia artificial",
  "Otra propuesta",
];

function ProjectReel() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const media = video.current;
    if (!media) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      if (motion.matches || document.documentElement.hasAttribute("data-reduce")) media.pause();
      else void media.play().catch(() => setPlaying(false));
    };
    update();
    motion.addEventListener("change", update);
    window.addEventListener("serifa-motion", update);
    return () => {
      motion.removeEventListener("change", update);
      window.removeEventListener("serifa-motion", update);
    };
  }, []);
  return (
    <div className="contact-reel">
      <video
        ref={video}
        muted
        loop
        playsInline
        preload="metadata"
        poster="/media/proyectos-contacto.jpg"
        src="/media/proyectos-contacto.mp4"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-label="Selección de proyectos de diseño digital, identidad y packaging"
      />
      <button
        type="button"
        aria-label={playing ? "Pausar vídeo" : "Reproducir vídeo"}
        onClick={() =>
          video.current?.paused
            ? void video.current.play().catch(() => setPlaying(false))
            : video.current?.pause()
        }
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d={playing ? "M5 3h3v14H5zM12 3h3v14h-3z" : "M5 3l12 7-12 7z"} />
        </svg>
      </button>
    </div>
  );
}

function ContactPage() {
  const { tema } = Route.useSearch();
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error" | "limited">("idle");
  const pending = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    pending.current = true;
    setStatus("sending");
    try {
      const result = await fetch("/tarjeta/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        redirect: "error",
        signal: AbortSignal.timeout(15000),
      });
      if (result.status === 204) {
        form.reset();
        setStatus("sent");
      } else {
        setStatus(result.status === 429 ? "limited" : "error");
      }
    } catch {
      setStatus("error");
    } finally {
      pending.current = false;
    }
  }

  return (
    <div className="editorial-page">
      <main>
        <header className="contact-heading">
          <div>
            <nav className="book-breadcrumbs" aria-label="Migas de pan">
              <a href="/">Inicio</a> / <span aria-current="page">Contacto</span>
            </nav>
            <h1>
              Cuéntame qué
              <br /> tienes entre manos.
            </h1>
          </div>
          <div className="about-hero-actions">
            <a className="about-hero-button" href="/servicios">
              Ver servicios ↗
            </a>
            <a className="about-hero-button" href="/proyectos">
              Ver proyectos ↗
            </a>
          </div>
        </header>
        <div className="contact-layout">
          <ColumnGrip initial={50} />
          <ProjectReel />
          <form
            className="contact-form"
            onSubmit={submit}
            method="post"
            action="/tarjeta/contacto"
            onChange={() => !pending.current && setStatus("idle")}
          >
            <input type="text" name="website" hidden tabIndex={-1} autoComplete="off" />
            <label>
              Nombre y apellidos
              <input
                name="name"
                maxLength={120}
                autoComplete="name"
                required
                placeholder="Tu nombre"
              />
            </label>
            <label>
              Correo electrónico
              <input
                name="email"
                maxLength={254}
                type="email"
                autoComplete="email"
                required
                placeholder="nombre@empresa.com"
              />
            </label>
            <label>
              ¿De qué hablamos?
              <select name="topic" required defaultValue={tema ? topics[0] : ""}>
                <option value="" disabled>
                  Elige un tema
                </option>
                {topics.map((topic) => (
                  <option key={topic}>{topic}</option>
                ))}
              </select>
            </label>
            <fieldset>
              <legend>
                ¿Cómo me conociste? <small>(opcional)</small>
              </legend>
              {["Google", "Redes sociales", "Una recomendación", "Otro medio"].map((source) => (
                <label key={source}>
                  <input type="radio" name="source" value={source} />
                  {source}
                </label>
              ))}
            </fieldset>
            <label>
              Mensaje
              <textarea
                name="message"
                maxLength={5000}
                rows={5}
                required
                placeholder="Cuéntame qué necesitas, en qué punto estás y qué fechas tienes en mente."
              />
            </label>
            <label className="contact-privacy">
              <input type="checkbox" name="privacy" value="read" required />
              <span>
                He leído la{" "}
                <a href="/legal#privacidad" target="_blank" rel="noopener noreferrer">
                  política de privacidad
                </a>.
              </span>
            </label>
            <button type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Enviando…" : "Enviar mensaje ↗"}
            </button>
            <div role="status" aria-live="polite">
              {status === "sent" && "Mensaje enviado. ¡Gracias por escribirme!"}
              {status === "limited" &&
                "Has alcanzado el límite de envíos. Inténtalo más tarde o escríbeme por correo."}
              {status === "error" &&
                "No se ha podido confirmar el envío. Revisa los datos o escríbeme directamente por correo."}
            </div>
            <small>
              Usaré tus datos para responder a tu consulta.
              <br />
              También puedes escribirme a{" "}
              <a href="mailto:srtaserifa@icloud.com">srtaserifa@icloud.com</a> o{" "}
              <a href="/tarjeta/">guardar mi tarjeta ↗</a>.
            </small>
          </form>
        </div>
      </main>
      <SiteFooter variant="floating" />
    </div>
  );
}
