import { ViewSettings } from "@/components/ViewSettings";
import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import karmaHome from "@/assets/karma-home.jpg";
import bookHome from "@/assets/treinta-home.jpg";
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
  ...personalProjects.map((project, i) => ({
    ...project,
    category: [
      "Diseño de producto · Fintech",
      "Arquitectura de información",
      "Tipografía y accesibilidad",
    ][i],
    image: i === 0 ? karmaHome : project.image,
  })),
  {
    title: "Treinta Mililitros",
    category: "El amor en 23 preparaciones de café",
    href: "/publicaciones/treinta-mililitros",
    image: bookHome,
  },
];

export function FeaturedProjectCards() {
  const [viewport, carousel] = useEmblaCarousel({
    align: "start",
    loop: true,
    dragFree: true,
  });

  useEffect(() => {
    if (!carousel) return;
    const node = carousel.rootNode();
    let last = 0;
    let steps = 0;
    let direction = 0;
    function wheel(event: WheelEvent) {
      if (event.ctrlKey || !carousel) return;
      const vertical = Math.abs(event.deltaY) > Math.abs(event.deltaX);
      const delta = vertical ? event.deltaY : event.deltaX;
      if (!delta) return;
      const now = performance.now();
      if (direction !== Math.sign(delta)) steps = 0;
      direction = Math.sign(delta);
      // Let the page continue after one pass through the cases.
      if (vertical && steps >= cases.length - 1) return;
      event.preventDefault();
      if (now - last < 420) return;
      last = now;
      steps++;
      if (delta > 0) carousel.scrollNext();
      else carousel.scrollPrev();
    }
    function reset() {
      steps = 0;
    }
    node.addEventListener("wheel", wheel, { passive: false });
    node.addEventListener("pointerleave", reset);
    return () => {
      node.removeEventListener("wheel", wheel);
      node.removeEventListener("pointerleave", reset);
    };
  }, [carousel]);

  return (
    <section className="portfolio-home-projects" aria-labelledby="featured-projects-title">
      <header>
        <div className="cases-kicker">Casos seleccionados</div>
        <MadridClock />
      </header>
      <h2 id="featured-projects-title">(IA) Inteligencia <br />Artesanal</h2>
      <div
        className="case-window"
        ref={viewport}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") carousel?.scrollNext();
          if (e.key === "ArrowLeft") carousel?.scrollPrev();
        }}
      >
        <div className="portfolio-home-cards">
          {/* A second set lets Embla loop even when four covers are visible. */}
          {[...cases, ...cases].map((project, i) => (
            <a
              className="portfolio-card"
              key={i}
              href={project.href}
              tabIndex={i >= cases.length ? -1 : undefined}
              aria-hidden={i >= cases.length || undefined}
            >
              <div className="case-cover">
                <img src={project.image} alt="" draggable={false} />
                {(project.href === "/proyectos/karma-financiero" ||
                  project.href === "/proyectos/aprende-historia-del-arte") && (
                  <span className="case-ai"><span aria-hidden="true">✦</span> Proyecto con IA</span>
                )}
              </div>
              {i < cases.length ? (
                <h3 className="case-title">{project.title}</h3>
              ) : (
                <div className="case-title">{project.title}</div>
              )}
              <p>{project.category}</p>
            </a>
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
