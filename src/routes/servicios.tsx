import studioPhoto from "@/assets/apolo-office.png";
import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter } from "@/components/SiteFooter";

const BASE_URL = "https://srtaserifa.es";
const TITLE = "Servicios de UX, producto digital y marca | Srta Serifa";
const DESCRIPTION =
  "Diseño UX y de producto digital, estrategia, identidad y sistemas de marca. Trabajo en recorridos, prototipos e interfaces para webs y productos digitales.";

const serviceAreas = [
  {
    label: "UX y producto",
    color: "#8dceff",
    title: "Entender dónde se atasca la gente y diseñar qué pasa después.",
    description:
      "Reviso cómo se usa un producto, ordeno contenidos y recorridos, y convierto esas decisiones en prototipos e interfaces que se puedan probar.",
    href: "/desarrollo-web-empresas#diseno-ux",
    linkLabel: "Ver diseño UX y producto",
  },
  {
    label: "Estrategia",
    color: "#ffc400",
    title: "Encontrar una dirección antes de producir más.",
    description:
      "Posicionamiento, propuesta de valor y decisiones que conectan negocio, marca y producto.",
    href: "/branding-estrategico",
    linkLabel: "Ver branding estratégico",
  },
  {
    label: "Sistemas",
    color: "#f3f3f3",
    title: "Crear reglas para no empezar de cero.",
    description:
      "Sistemas de marca, diseño y producto que ayudan a los equipos a trabajar con coherencia.",
    href: "/diseno-imagen-corporativa",
    linkLabel: "Ver sistemas de marca",
  },
  {
    label: "IA",
    color: "#c8f36c",
    title: "Usar la tecnología cuando aporta criterio.",
    description:
      "Oportunidades, flujos y experiencias de inteligencia artificial pensadas para problemas reales.",
    href: "/consultoria-inteligencia-artificial",
    linkLabel: "Ver consultoría de IA",
  },
  {
    label: "Branding",
    color: "#ff7848",
    title: "Hacer reconocible lo que una marca quiere decir.",
    description:
      "Una dirección de marca que ordena el relato, la identidad y la experiencia completa.",
    href: "/branding-estrategico",
    linkLabel: "Ver branding estratégico",
  },
  {
    label: "Marca",
    color: "#49d8a1",
    title: "Construir una marca que pueda crecer.",
    description:
      "Identidad, arquitectura y lenguaje para que cada punto de contacto cuente la misma historia.",
    href: "/diseno-imagen-corporativa",
    linkLabel: "Ver diseño de identidad",
  },
  {
    label: "Dirección",
    color: "#f4b5dc",
    title: "Dar contexto y criterio a las decisiones.",
    afterLink: "os ayuda a decidir qué mejorar primero en la marca y el producto.",
    description: "Si tu equipo necesita ordenar prioridades, la ",
    href: "/consultoria-de-diseno",
    linkLabel: "consultoría de diseño",
  },
  {
    label: "Identidad",
    color: "#c6adff",
    title: "Convertir una idea en un sistema reconocible.",
    description:
      "Identidades visuales y verbales preparadas para vivir en marcas, webs y productos digitales.",
    href: "/diseno-imagen-corporativa",
    linkLabel: "Ver diseño de identidad",
  },
] as const;

export const Route = createFileRoute("/servicios")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { name: "twitter:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${BASE_URL}/servicios` },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: `${BASE_URL}/servicios` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Servicios de Srta Serifa",
          description: DESCRIPTION,
          url: `${BASE_URL}/servicios`,
          about: serviceAreas.map(({ label, href }) => ({
            "@type": "Service",
            name: label,
            url: `${BASE_URL}${href}`,
          })),
        }),
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <div className="editorial-page services-index-page web-service">
      <main>
        <header className="service-hero">
          <div className="web-service-copy">
            <div className="service-topline">
              <nav className="book-breadcrumbs" aria-label="Migas de pan">
                <a href="/">Inicio</a>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Servicios</span>
              </nav>
              <p className="editorial-section-label">Servicios · Srta Serifa</p>
            </div>
            <h1>Diseño de marca, web y producto digital.</h1>
            <p className="editorial-lede">
              Trabajo en diseño UX, producto digital y sistemas de marca. Puedo ayudarte a definir
              una experiencia desde el principio o a mejorar una que ya está en uso, a partir de lo
              que las personas necesitan hacer en ella.
            </p>
            <div className="about-hero-actions">
              <a className="about-hero-button about-hero-button-primary" href="/contacto">
                Cuéntame tu proyecto ↗
              </a>
              <a className="about-hero-button" href="#areas">
                Ver servicios ↓
              </a>
            </div>
          </div>
          <div className="service-hero-workspace">
            <img src={studioPhoto} alt="Interior del estudio de Apolo" />
          </div>
        </header>

        <section id="areas" className="services-index-grid" aria-labelledby="services-index-title">
          <div className="services-index-heading">
            <p className="editorial-kicker">Áreas de trabajo</p>
            <h2 id="services-index-title">
              Ocho formas de empezar, según lo que necesites resolver.
            </h2>
          </div>
          <div className="services-area-grid">
            {serviceAreas.map((service) => {
              const heading = (
                <>
                  <span className="services-area-pill" style={{ backgroundColor: service.color }}>
                    {service.label}
                  </span>
                  <h3>{service.title}</h3>
                </>
              );
              if ("afterLink" in service) {
                return (
                  <article className="services-area-card relative" key={service.label}>
                    {heading}
                    <p>
                      {service.description}
                      <a className="font-semibold after:absolute after:inset-0" href={service.href}>
                        {service.linkLabel}
                      </a>{" "}
                      {service.afterLink}
                    </p>
                    <span className="services-area-link" aria-hidden="true">Ver servicio ↗</span>
                  </article>
                );
              }
              return (
                <a className="services-area-card" href={service.href} key={service.label}>
                  {heading}
                  <p>{service.description}</p>
                  <span className="services-area-link">{service.linkLabel} ↗</span>
                </a>
              );
            })}
          </div>
          <p className="services-index-reading">
            Si antes de definir entregables necesitas ordenar la dirección, puedes empezar por cómo
            construir un{" "}
            <a href="/publicaciones/posicionamiento-de-marca">posicionamiento de marca</a>. Para
            traducir esa dirección a reglas compartidas, consulta las diferencias entre un{" "}
            <a href="/publicaciones/del-brand-system-al-design-system">
              brand system y un design system
            </a>
            .
          </p>
        </section>

        <section className="services-index-closing" aria-labelledby="services-index-closing-title">
          <p className="editorial-kicker">Contacto</p>
          <h2 id="services-index-closing-title">
            La mayoría de los proyectos necesitan varias de estas áreas a la vez.
          </h2>
          <p>
            Podemos empezar por una pregunta concreta —una marca difícil de explicar, un equipo que
            necesita dirección o un producto que debe ordenar su experiencia— y definir desde ahí el
            alcance que tenga sentido.
          </p>
          <a className="about-hero-button about-hero-button-primary" href="/contacto">
            Hablemos de tu proyecto ↗
          </a>
        </section>
      </main>
      <SiteFooter variant="floating" />
    </div>
  );
}
