import { ViewSettings } from "@/components/ViewSettings";
import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { CasePreview } from "./CasePreview";

import { personalProjects } from "@/data/featured-projects";

const menu = [
  { href: "/", label: "Inicio" },
  { href: "/sobre-mi", label: "Bio" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/publicaciones", label: "Post" },
];

export function PortfolioNavigation({ pathname }: { pathname: string }) {
  return (
    <header className="portfolio-top">
      <a aria-label="srtaserifa, Product Designer, inicio" translate="no" className="portfolio-signature notranslate" href="/">
        <span aria-hidden="true">
          {["srtaserifa", "_PRODUCT DESIGNER"].map((word, part) => (
            <span key={word} className={part ? "signature-role" : undefined}>
              {Array.from(word, (letter, i) => (
                <span key={i} className="signature-letter"
                  style={{ animationDelay: (i + part * 12) * 55 + "ms" }}>
                  {letter}
                </span>
              ))}
            </span>
          ))}
        </span>
        <svg viewBox="0 0 40 40" aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => (
            <text key={i} x="20" y="8" textAnchor="middle" transform={`rotate(${45 * i} 20 20)`}>
              S
            </text>
          ))}
        </svg>
      </a>
      <ViewSettings />
      <nav aria-label="Navegación principal">
        {menu.map(({ href, label }) => {
          const selected = pathname === href || (href !== "/" && pathname.startsWith(href + "/"));
          return (
            <a
              key={href}
              href={href}
              aria-current={selected ? (pathname === href ? "page" : "true") : undefined}
            >
              {label}
            </a>
          );
        })}
      </nav>
    </header>
  );
}

function MadridClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("es-ES", {
      timeZone: "Europe/Madrid",
      hour: "2-digit",
      minute: "2-digit",
    });
    let timer: number;
    function update() {
      setTime(clock.format(new Date()));
      timer = window.setTimeout(update, 60000 - (Date.now() % 60000));
    }
    update();
    return () => window.clearTimeout(timer);
  }, []);
  return (
    <span>
      Madrid, España · <time translate="no" className="notranslate">{time || "--:--"}</time>
    </span>
  );
}

const cases = [
  ...personalProjects,
  {
    title: "Treinta Mililitros",
    category: "El amor en 23 preparaciones de café",
    href: "/publicaciones/treinta-mililitros",

  },
];

export function FeaturedProjectCards() {
  const [viewport, carousel] = useEmblaCarousel({
    align: "start",
    loop: true,
    watchDrag: (_, event) => !(event.target instanceof Element && event.target.closest(".case-gallery")),
  });

  useEffect(() => {
    if (!carousel) return;
    const node = carousel.rootNode();
    let last = 0;
    function wheel(event: WheelEvent) {
      if (event.target instanceof Element && event.target.closest(".case-gallery")) return;
      if (!carousel || event.ctrlKey || !event.cancelable) return;
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      const now = performance.now();
      if (now - last < 420) return;
      last = now;
      const jump = document.documentElement.hasAttribute("data-reduce") ||
        matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (event.deltaX > 0) carousel.scrollNext(jump);
      else carousel.scrollPrev(jump);
    }
    node.addEventListener("wheel", wheel, { passive: false });
    return () => node.removeEventListener("wheel", wheel);
  }, [carousel]);

  return (
    <section className="portfolio-home-projects" aria-labelledby="featured-projects-title">
      <header>
        <div className="cases-kicker">Casos seleccionados</div>
        <MadridClock />
      </header>
      <div className="case-controls">
        <h2 id="featured-projects-title">(IA) Inteligencia Artesanal</h2>
        <button type="button" aria-label="Caso anterior" onClick={() => carousel?.scrollPrev()}>←</button>
        <button type="button" aria-label="Caso siguiente" onClick={() => carousel?.scrollNext()}>→</button>
      </div>
      <div
        className="case-window"
        ref={viewport}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") carousel?.scrollNext();
          if (e.key === "ArrowLeft") carousel?.scrollPrev();
        }}
      >
        <div className="portfolio-home-cards">
          {cases.map(project => (
            <article className="portfolio-card" key={project.href}>
              <CasePreview project={project} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PortfolioProjectNavigation({ pathname }: { pathname: string }) {
  return (
    <aside className="portfolio-project-navigation">
      <a className="portfolio-project-back" href="/proyectos">
        <span aria-hidden="true">←</span> Proyectos
      </a>
      <nav aria-label="Cambiar de proyecto">
        {personalProjects.map((project) => (
          <a
            key={project.num}
            href={project.href}
            aria-current={pathname === project.href ? "page" : undefined}
          >
            <img src={project.image} alt="" />
            <span>{project.title}</span>
          </a>
        ))}
      </nav>
    </aside>
  );
}
