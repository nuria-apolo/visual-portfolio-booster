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
      <a className="portfolio-signature" href="/">
        srtaserifa
      </a>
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

export function FeaturedProjectCards() {
  return (
    <section className="portfolio-home-projects" aria-labelledby="featured-projects-title">
      <header>
        <h2 id="featured-projects-title">Casos seleccionados</h2>
        <a href="/proyectos">
          Ver todos los proyectos <span aria-hidden="true">↗</span>
        </a>
      </header>
      <div className="portfolio-home-cards">
        {personalProjects.map((project) => (
          <a className="portfolio-card" key={project.num} href={project.href}>
            <div className="portfolio-card-media">
              <img src={project.image} alt="" />
            </div>
            <div className="portfolio-card-copy">
              <p>{project.category}</p>
              <h3>{project.title}</h3>
              <span aria-hidden="true">↗</span>
            </div>
          </a>
        ))}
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
