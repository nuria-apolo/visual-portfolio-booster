import { NewsSignup } from "./NewsSignup";
import { useEffect, useState, useRef } from "react";
import srtaFooterLogo from "@/assets/srta-footer.svg";
import { useRouterState } from "@tanstack/react-router";
import { LINKEDIN_PROFILE_URL } from "@/lib/seo";

type SiteFooterProps = {
  variant?: "light" | "dark" | "floating";
};

const footerLinks = [
  { label: "Sobre mí", href: "/sobre-mi" },
  { label: "Rol", href: "/rol" },
  { label: "Proyectos", href: "/proyectos" },
  { label: "Servicios", href: "/servicios" },
  { label: "Publicaciones", href: "/publicaciones" },
  { label: "Blog", href: "/blog" },
] as const;

const legalLinks = [
  { label: "Aviso legal", href: "/legal#aviso-legal" },
  { label: "Privacidad", href: "/legal#privacidad" },
  { label: "Cookies", href: "/legal#cookies" },
  { label: "Accesibilidad", href: "/legal#accesibilidad" },
] as const;

export function SocialLinks({ className }: { className: string }) {
  return (
    <ul className={className}>
      <li>
        <a
          href={LINKEDIN_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn de Srta Serifa"
          className="grid size-10 place-items-center rounded-full border border-black/15 text-black/70 transition hover:border-black hover:text-black"
        >
          <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
            <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.61 0 4.28 2.38 4.28 5.47v6.27zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45C23.2 24 24 23.23 24 22.28V1.72C24 .77 23.2 0 22.22 0z" />
          </svg>
        </a>
      </li>
      <li>
        <a
          href="https://www.instagram.com/srtaserifa/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram de Srta Serifa"
          className="grid size-10 place-items-center rounded-full border border-black/15 text-black/70 transition hover:border-black hover:text-black"
        >
          <svg
            viewBox="0 0 24 24"
            className="size-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="2" y="2" width="20" height="20" rx="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
          </svg>
        </a>
      </li>
      <li>
        <a
          href="https://x.com/srtaserifa"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="X de Srta Serifa"
          className="grid size-10 place-items-center rounded-full border border-black/15 text-black/70 transition hover:border-black hover:text-black"
        >
          <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor" aria-hidden="true">
            <path d="M18.244 2H21.5l-7.5 8.57L23 22h-6.79l-4.86-6.36L5.6 22H2.34l8.02-9.17L1.5 2h6.94l4.4 5.82L18.24 2zm-1.19 18h1.87L7.02 4H5.05l12 16z" />
          </svg>
        </a>
      </li>
    </ul>
  );
}

function Copyright() {
  const yearInMadrid = () =>
    new Intl.DateTimeFormat("es-ES", { timeZone: "Europe/Madrid", year: "numeric" }).format(
      new Date(),
    );
  const [year, setYear] = useState(yearInMadrid);
  useEffect(() => {
    function refresh() {
      setYear(yearInMadrid());
    }
    refresh();
    const timer = window.setInterval(refresh, 60000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  return (
    <small translate="no" className="notranslate">
      © {year} Núria López · Srta Serifa
    </small>
  );
}

function LanguageLinks() {
  const english = useRouterState({
    select: (state) => new URLSearchParams(state.location.searchStr).get("lang") === "en",
  });
  const [failed, setFailed] = useState(false);
  const consent = useRef<HTMLDialogElement>(null);
  function language(accept: boolean) {
    const url = new URL(location.href);
    try {
      if (accept) sessionStorage.setItem("srta-translate-v1", "en");
      else sessionStorage.removeItem("srta-translate-v1");
    } catch {
      if (accept) {
        consent.current?.close();
        setFailed(true);
        return;
      }
    }
    consent.current?.close();
    if (accept) url.searchParams.set("lang", "en");
    else {
      for (const domain of ["", "; Domain=srtaserifa.es"]) {
        document.cookie = "googtrans=; Max-Age=0; Path=/" + domain;
      }
      url.searchParams.delete("lang");
    }
    if (accept || english) location.replace(url.href);
  }
  useEffect(() => {
    if (new URLSearchParams(location.search).get("lang") !== "en") return;
    try {
      if (sessionStorage.getItem("srta-translate-v1") !== "en") {
        consent.current?.showModal();
        return;
      }
    } catch {
      setFailed(true);
      return;
    }
    for (const link of document.querySelectorAll<HTMLAnchorElement>('a[href^="/"]')) {
      const url = new URL(link.href);
      if (
        url.origin !== location.origin ||
        link.closest(".footer-languages") ||
        /\.[a-z0-9]+$/i.test(url.pathname)
      )
        continue;
      url.searchParams.set("lang", "en");
      link.href = url.href;
    }
    const host = window as Window & {
      startTranslation?: () => void;
      google?: { translate: { TranslateElement: new (options: object, id: string) => unknown } };
    };
    host.startTranslation = () => {
      if (host.google)
        new host.google.translate.TranslateElement(
          { pageLanguage: "es", includedLanguages: "en", autoDisplay: false },
          "translation-widget",
        );
    };
    const script = document.createElement("script");
    script.src = "https://translate.google.com/translate_a/element.js?cb=startTranslation";
    script.onerror = () => setFailed(true);
    document.body.appendChild(script);
    const start = Date.now();
    const poll = window.setInterval(() => {
      const select = document.querySelector<HTMLSelectElement>("#translation-widget select");
      if (select?.querySelector('option[value="en"]')) {
        clearInterval(poll);
        select.value = "en";
        select.dispatchEvent(new Event("change"));
      } else if (Date.now() - start > 15000) {
        clearInterval(poll);
        setFailed(true);
      }
    }, 200);
    return () => {
      clearInterval(poll);
      script.remove();
      delete host.startTranslation;
    };
  }, []);
  return (
    <div translate="no" className="notranslate">
      <button
        type="button"
        className="footer-languages"
        role="switch"
        aria-label="English / Inglés"
        aria-checked={english}
        title={english ? "Volver al español" : "Traducir al inglés con Google Translate"}
        onClick={() => (english ? language(false) : consent.current?.showModal())}
      >
        <span lang="es">ES</span>
        <i aria-hidden="true" />
        <span lang="en">EN</span>
      </button>
      <dialog
        ref={consent}
        className="translation-consent"
        aria-labelledby="translate-title"
        onCancel={(event) => {
          event.preventDefault();
          language(false);
        }}
      >
        <h2 id="translate-title" lang="en">
          Translate with Google?
        </h2>
        <p lang="en">
          Google will receive the page content and your IP address and may use cookies. Allow
          translation for this tab? Choose ES to stop.
        </p>
        <p>
          Google recibirá el contenido de la página y tu IP y puede usar cookies. Puedes retirar el
          permiso pulsando ES.
        </p>
        <a href="/legal#cookies" target="_blank" rel="noopener noreferrer">
          Cookies y privacidad ↗
        </a>
        <div>
          <button type="button" onClick={() => language(false)}>
            No, gracias
          </button>
          <button type="button" onClick={() => language(true)}>
            Aceptar / Allow
          </button>
        </div>
      </dialog>
      {failed && <small role="alert">Traducción no disponible</small>}
    </div>
  );
}

export function SiteFooter({ variant = "light" }: SiteFooterProps) {
  const showNews = useRouterState({
    select: ({ location }) =>
      /^\/(publicaciones|proyectos)\/[^/]+\/?$/.test(location.pathname) &&
      !location.pathname.startsWith("/publicaciones/treinta-mililitros"),
  });
  const isDark = variant === "dark";
  if (variant === "floating")
    return (
      <>
        {showNews && <NewsSignup />}
        <footer className="compact-footer">
          <div className="compact-row">
            <a href="/" aria-label="Inicio de Srta Serifa">
              <img src={srtaFooterLogo} alt="" width="42" height="42" />
            </a>
            <nav className="footer-sections" aria-label="Secciones de Srta Serifa">
              {footerLinks.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
              <a href="/contacto">Contacto</a>
              <a href="/tarjeta/">Guarda mi tarjeta ↗</a>
              <a href="/agents">srtaserifa.md</a>
            </nav>
          </div>
          <div className="compact-copy">
            <strong><span className="footer-mobile-name">srtaserifa</span>_ Product Designer</strong>
            <br />
            Trabajo con inteligencia artesanal: la tecnología para explorar, el criterio para
            decidir.{" "}
            <br className="footer-desktop-break" />
            Actualmente soy{" "}
            <a href="/rol">
              <strong>Head of Design</strong>&nbsp;en Apolo. Propulsora de Marcas.
            </a>
          </div>
          <div className="compact-row compact-legal">
            <div className="footer-actions">
              <SocialLinks className="compact-social" />
              <LanguageLinks />
            </div>
            <nav aria-label="Textos legales">
              {legalLinks.slice(0, 3).map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="footer-signoff">
              <Copyright />
              <button
                type="button"
                className="footer-up"
                aria-label="Volver arriba"
                onClick={() => {
                  document.getElementById("main-content")?.focus({ preventScroll: true });
                  window.scrollTo({
                    top: 0,
                    behavior: document.documentElement.hasAttribute("data-reduce") || window.matchMedia("(prefers-reduced-motion: reduce)").matches
                      ? "instant"
                      : "smooth",
                  });
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M12 22V3M3.5 11.5 12 3l8.5 8.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                </svg>
              </button>
            </div>
          </div>
          <div id="translation-widget" />
        </footer>
      </>
    );

  return (
    <footer className={`site-footer ${isDark ? "site-footer-dark" : "site-footer-light"}`}>
      <div className="site-footer-grid">
        <div className="site-footer-about">
          <a href="/" className="site-footer-brand" aria-label="Ir a la Home de Srta Serifa">
            <img
              src={srtaFooterLogo}
              alt="Srta Serifa"
              width={96}
              height={96}
              loading="lazy"
              decoding="async"
            />
          </a>
          <p>
            Diseño UX, producto digital y sistemas de marca.{" "}
            <a href="/rol">Head of Design en Apolo. Propulsora de Marcas.</a>
          </p>
          <Copyright />
        </div>

        <div className="site-footer-column">
          <h2>Explora Srta Serifa</h2>
          <nav aria-label="Secciones de Srta Serifa">
            <ul>
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="site-footer-column">
          <h2>Contacto profesional</h2>
          <a className="site-footer-email" href="/contacto">
            Escríbeme
          </a>
          <div className="site-footer-socials" aria-label="Redes sociales">
            <a href={LINKEDIN_PROFILE_URL} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href="https://www.instagram.com/srtaserifa/" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href="https://x.com/srtaserifa" target="_blank" rel="noreferrer">
              X
            </a>
            <a href="https://www.behance.net/srtaserifa" target="_blank" rel="noreferrer">
              Behance
            </a>
            <a href="/contacto">Contacto</a>
            <a href="/tarjeta/">Guarda mi tarjeta ↗</a>
            <a href="/agents">srtaserifa.md</a>
          </div>
        </div>
      </div>

      <div className="site-footer-bottom">
        <nav aria-label="Textos legales">
          <ul>
            {legalLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="/contacto">Hablemos ↗</a>
      </div>
    </footer>
  );
}
