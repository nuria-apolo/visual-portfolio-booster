import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useRef, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { SiteFooter } from "@/components/SiteFooter";
import { PortfolioNavigation, PortfolioProjectNavigation } from "@/components/PortfolioNavigation";
import layoutCss from "../portfolio-layout.css?url";
import { LINKEDIN_PROFILE_URL } from "@/lib/seo";

function NotFoundComponent() {
  return (
    <div className="not-found-page">
      <div className="not-found-content">
        <p className="not-found-kicker">Error 404</p>
        <h1>Esta página se ha ido por otro dialecto.</h1>
        <p>El enlace que buscas no existe o ya no está disponible.</p>
        <Link to="/" className="not-found-link">
          Volver a la Home ↗
        </Link>
      </div>
      <SiteFooter variant="floating" />
    </div>
  );
}

function ErrorComponent({ error }: { error: Error; reset: () => void }) {
  console.error(error);
  useEffect(() => {
    // A project may fail before the router exposes the original import error.
    if (location.pathname.startsWith("/proyectos/") ||
        /dynamically imported module|importing a module script failed|unable to preload css|chunkloaderror/i.test(error?.message ?? "")) {
      window.retryPortfolioLoad?.();
    }
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => window.location.reload()}
            className="inline-flex items-center justify-center rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "author", content: "Núria López — Srta Serifa" },
      { name: "theme-color", content: "#f1f2f4" },
      { property: "og:site_name", content: "Srta Serifa" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "es_ES" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Núria López, Head of Design · UX y marca | Srta Serifa" },
      {
        property: "og:title",
        content: "Núria López, Head of Design · UX y marca | Srta Serifa",
      },
      {
        name: "twitter:title",
        content: "Núria López, Head of Design · UX y marca | Srta Serifa",
      },
      {
        name: "description",
        content:
          "Portfolio de Núria López, Head of Design en Apolo. Brand systems, identidad, estrategia y diseño de productos digitales.",
      },
      {
        property: "og:description",
        content:
          "Portfolio de Núria López, Head of Design en Apolo. Brand systems, identidad, estrategia y diseño de productos digitales.",
      },
      {
        name: "twitter:description",
        content:
          "Portfolio de Núria López, Head of Design en Apolo. Brand systems, identidad, estrategia y diseño de productos digitales.",
      },
      { name: "google-site-verification", content: "6tOVrCdlYPO3j39nKHcN0NQTDFk8HxaTBgDzFH1NW1A" },
    ],
    links: [
      {
        rel: "icon",
        href: "/favicon.ico",
        type: "image/x-icon",
        sizes: "256x256",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "stylesheet", href: layoutCss },
      {
        rel: "preload",
        href: "/fonts/space-grotesk-latin-400.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        href: "/fonts/instrument-serif-latin-400.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        href: "/fonts/instrument-serif-latin-400-italic.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
    ],
    scripts: [
      { src: "/interaction.js", defer: true },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          "@id": "https://srtaserifa.es/sobre-mi#nuria-lopez",
          name: "Núria López",
          alternateName: "Srtaserifa",
          jobTitle: "Head of Design",
          worksFor: {
            "@type": "Organization",
            name: "Apolo",
            url: "https://universoapolo.com",
          },
          url: "https://srtaserifa.es/sobre-mi",
          knowsAbout: [
            "Brand Systems",
            "Product Design",
            "Brand Identity",
            "UX/UI",
            "Design Systems",
            "Creative Direction",
          ],
          sameAs: [
            "https://www.instagram.com/srtaserifa/",
            LINKEDIN_PROFILE_URL,
            "https://x.com/srtaserifa",
            "https://www.behance.net/srtaserifa",
          ],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

declare global {
  interface Window { retryPortfolioLoad?: () => void }
}

// Run before modulepreload and hydration, even if the entry script never loads.
const recoveryScript = `(() => {
  let retrying = false;
  window.retryPortfolioLoad = () => {
    if (retrying || !navigator.onLine || performance.getEntriesByType("navigation")[0]?.type === "reload") return;
    try {
      const key = "chunk-retry:" + location.pathname;
      if (Date.now() - Number(sessionStorage.getItem(key)) < 60000) return;
      sessionStorage.setItem(key, String(Date.now()));
    } catch { return; }
    retrying = true;
    location.reload();
  };
  window.addEventListener("vite:preloadError", window.retryPortfolioLoad);
  window.addEventListener("error", event => {
    const el = event.target;
    if (!(el instanceof HTMLScriptElement || (el instanceof HTMLLinkElement &&
        (el.rel === "modulepreload" || el.rel === "stylesheet")))) return;
    const url = el.src || el.href;
    if (url && url.startsWith(location.origin + "/assets/")) window.retryPortfolioLoad();
  }, true);
})();`;

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <head>
        <script dangerouslySetInnerHTML={{ __html: recoveryScript }} />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const shell = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = shell.current!;
    let previous = Math.max(0, window.scrollY);
    node.removeAttribute("data-scrolling-down");
    const onScroll = () => {
      const current = Math.max(0, window.scrollY);
      if (current === previous) return;
      node.toggleAttribute("data-scrolling-down", current > previous);
      previous = current;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);
  const isProject = /^\/proyectos\/[^/]+/.test(pathname) &&
    !["/proyectos/grupo-rhm", "/proyectos/projecty", "/proyectos/porvera-54", "/proyectos/dioina", "/proyectos/dulces-conventos", "/proyectos/protestad", "/proyectos/extravagant", "/proyectos/divina-comedia", "/proyectos/cuerpos-que-se-miran", "/proyectos/albarizo", "/proyectos/karma-financiero", "/proyectos/aprende-historia-del-arte", "/proyectos/blind-words"].includes(pathname);

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <a className="skip-link" href="#main-content">
        Saltar al contenido
      </a>
      <div className="portfolio-shell" ref={shell}>
        <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
          <defs>
            <filter id="article-ink" colorInterpolationFilters="sRGB">
              {/* Render only black ink. Near-white paper becomes fully transparent. */}
              <feColorMatrix type="matrix" values="
                0 0 0 0 0
                0 0 0 0 0
                0 0 0 0 0
                -0.23 -0.77 -0.08 1.04 0" />
            </filter>
          </defs>
        </svg>
        <div className="mobile-menu-base" aria-hidden="true" />
        <PortfolioNavigation pathname={pathname} />
        <div className={isProject ? "portfolio-reader" : undefined}>
          {isProject && <PortfolioProjectNavigation pathname={pathname} />}
          <div id="main-content" tabIndex={-1}>
            <Outlet />
          </div>
        </div>
      </div>
    </QueryClientProvider>
  );
}
