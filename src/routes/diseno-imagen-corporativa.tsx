import { createFileRoute } from "@tanstack/react-router";
import affinityBadge from "@/assets/affinity-badge.png";
import aprendeHistoriaArtePhoto from "@/assets/aprende-historia-arte-photo.png";
import extravagantCorporateIdentity from "@/assets/extravagant-corporate-identity.webp";
import figmaBadge from "@/assets/figma-badge.png";
import karmaBrandSystem from "@/assets/karma-brand-system.jpg";
import { ServiceRelatedArticles } from "@/components/ServiceRelatedArticles";
import { SiteFooter } from "@/components/SiteFooter";
import { absoluteAssetUrl } from "@/lib/seo";

const BASE_URL = "https://srtaserifa.es";
const TITLE = "Diseño de imagen corporativa para empresas | Srta Serifa";
const DESCRIPTION =
  "Diseño y rediseño de imagen corporativa para empresas. Logotipo, colores, tipografía y plantillas para tu web y tus presentaciones. Pide presupuesto.";
const OG_IMAGE = "/og-diseno-imagen-corporativa.png";
const OG_IMAGE_ALT =
  "Sistema de identidad corporativa con piezas impresas, cuadrícula visual y aplicaciones digitales";

const services = [
  [
    "01",
    "Diagnóstico de identidad",
    "Reviso las piezas que ya utilizas y te propongo qué conservar, qué ajustar y qué hace falta diseñar.",
  ],
  [
    "02",
    "Identidad visual",
    "Diseño las versiones del logotipo y elijo colores y tipografías que funcionen tanto en pantalla como en papel.",
  ],
  [
    "03",
    "Sistema gráfico y guía de uso",
    "Documento cómo combinar los elementos de la marca, con ejemplos de uso, tamaños mínimos y fondos permitidos.",
  ],
  [
    "04",
    "Plantillas y aplicaciones",
    "Preparo las piezas que más usáis, desde una presentación editable hasta una ficha de producto o una cabecera para redes.",
  ],
] as const;

const process = [
  [
    "Entender",
    "La dirección de marca ya definida, el punto de partida visual y los contextos en los que debe funcionar.",
    "search",
  ],
  [
    "Definir",
    "El territorio, los principios y los códigos visuales que harán reconocible la propuesta.",
    "grid",
  ],
  [
    "Diseñar",
    "Los elementos, reglas y aplicaciones que convierten la identidad en un sistema vivo.",
    "cursor",
  ],
  [
    "Acompañar",
    "La guía, los recursos y los criterios para que el equipo pueda aplicar la identidad con autonomía.",
    "layers",
  ],
] as const;

type ProcessIconName = (typeof process)[number][2];

function ProcessIcon({ name }: { name: ProcessIconName }) {
  const paths = {
    search: (
      <>
        <circle cx="10.5" cy="10.5" r="5.5" />
        <path d="m15 15 5 5" />
      </>
    ),
    grid: (
      <>
        <rect x="4" y="4" width="6" height="6" rx="1" />
        <rect x="14" y="4" width="6" height="6" rx="1" />
        <rect x="4" y="14" width="6" height="6" rx="1" />
        <rect x="14" y="14" width="6" height="6" rx="1" />
      </>
    ),
    cursor: (
      <>
        <path d="M6 3.5 18.5 13l-6.2 1.8-2.8 5.7L6 3.5Z" />
        <path d="m14.5 16.5 4 4" />
      </>
    ),
    layers: (
      <>
        <path d="m12 3 8 4.5-8 4.5-8-4.5L12 3Z" />
        <path d="m4 12 8 4.5 8-4.5" />
        <path d="m4 16.5 8 4.5 8-4.5" />
      </>
    ),
  };

  return (
    <svg className="service-process-icon" viewBox="0 0 24 24" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

const tools = [
  [figmaBadge, "Figma", "Sistemas y prototipos"],
  [affinityBadge, "Affinity Designer", "Identidad y piezas gráficas"],
] as const;

const faqs = [
  [
    "¿Cuánto cuesta diseñar la imagen corporativa de una empresa?",
    "El presupuesto depende de lo que ya tienes y de las piezas que necesitas. Para calcularlo, envíame tu web o una presentación y dime dónde vas a usar la identidad primero. Así podemos separar lo imprescindible para el lanzamiento de lo que puede esperar.",
  ],
  [
    "¿Cuánto tiempo lleva crear una identidad visual?",
    "El calendario depende de las aplicaciones que diseñemos y de quién tenga que aprobarlas. Si hay una feria, una apertura o una fecha de publicación, podemos organizar las entregas a partir de ese día.",
  ],
  [
    "¿Podrá mi equipo editar las plantillas?",
    "Sí. Antes de diseñarlas acordamos qué herramientas usáis y qué partes necesitáis cambiar. Por ejemplo, en una propuesta comercial podéis actualizar precios y fotografías manteniendo la composición.",
  ],
  [
    "¿Qué incluye un proyecto de imagen corporativa?",
    "El alcance depende de cada caso, pero puede incluir diagnóstico visual, logotipo, tipografía, color, sistema gráfico, guía de uso y aplicaciones digitales, corporativas o editoriales.",
  ],
  [
    "¿Imagen corporativa y branding estratégico son lo mismo?",
    "No. El branding estratégico define el posicionamiento, la propuesta de valor y los principios de la marca. La imagen corporativa convierte una dirección ya definida en un lenguaje visual reconocible y aplicable.",
  ],
  [
    "¿Cuál es la diferencia entre logotipo e identidad visual?",
    "El logotipo es una pieza de identificación. La identidad visual es el conjunto de reglas, elementos y comportamientos que hacen que una marca sea reconocible en muchos contextos.",
  ],
  [
    "¿Una identidad corporativa también sirve para una web o un producto digital?",
    "Sí. Una identidad bien planteada incorpora principios que pueden traducirse a interfaces, contenido, movimiento, accesibilidad y sistemas de diseño digitales.",
  ],
] as const;

export const Route = createFileRoute("/diseno-imagen-corporativa")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "diseño de imagen corporativa, imagen corporativa, identidad corporativa, identidad visual, diseño corporativo, logotipo corporativo, sistema de marca",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: BASE_URL + "/diseno-imagen-corporativa" },
      { property: "og:image", content: absoluteAssetUrl(OG_IMAGE) },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: OG_IMAGE_ALT },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: absoluteAssetUrl(OG_IMAGE) },
      { name: "twitter:image:alt", content: OG_IMAGE_ALT },
    ],
    links: [{ rel: "canonical", href: BASE_URL + "/diseno-imagen-corporativa" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": BASE_URL + "/diseno-imagen-corporativa#service",
          name: "Diseño de imagen corporativa",
          description: DESCRIPTION,
          serviceType: "Diseño de identidad corporativa",
          provider: { "@id": BASE_URL + "/sobre-mi#nuria-lopez" },
          areaServed: "ES",
          url: BASE_URL + "/diseno-imagen-corporativa",
          image: absoluteAssetUrl(OG_IMAGE),
          keywords: [
            "diseño de imagen corporativa",
            "imagen corporativa",
            "identidad corporativa",
            "identidad visual",
            "sistema de marca",
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map(([question, answer]) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer },
          })),
        }),
      },
    ],
  }),
  component: CorporateIdentityPage,
});

function CorporateIdentityPage() {
  return (
    <div className="editorial-page service-page web-service">
      <main>
        <header className="service-hero">
          <div className="web-service-copy">
            <div className="service-topline">
              <nav className="book-breadcrumbs" aria-label="Migas de pan">
                <a href="/">Inicio</a>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Diseño de imagen corporativa</span>
              </nav>
              <p className="editorial-section-label">Identidad visual · sistema · aplicaciones</p>
            </div>
            <h1>Diseño de imagen corporativa para empresas.</h1>
            <p className="editorial-lede">
              Diseño identidades visuales para marcas que empiezan o necesitan renovarse. Trabajo
              desde el logotipo hasta las plantillas que tu equipo usará para presentar una
              propuesta, publicar en redes o actualizar la web.
            </p>
            <div className="about-hero-actions">
              <a
                className="about-hero-button about-hero-button-primary"
                href="/contacto?tema=identidad"
              >
                Pedir presupuesto ↗
              </a>
              <a className="about-hero-button" href="#identidad-proyectos">
                Ver proyectos ↓
              </a>
            </div>
          </div>
          <div className="service-hero-workspace">
            <img
              src={extravagantCorporateIdentity}
              alt="Mural de campaña de Extravagant con dos retratos y el logotipo de la marca"
              width={2370}
              height={1144}
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </header>

        <section className="service-intro" aria-labelledby="service-intro-title">
          <div>
            <p className="editorial-kicker">El punto de partida</p>
            <h2 id="service-intro-title">Si tapas el logo, ¿se reconoce tu marca?</h2>
          </div>
          <p>
            Pon una propuesta comercial al lado de tu web. Fíjate en cómo se titula una página, qué
            fotos eliges y qué color usas para destacar una idea. Si parecen de empresas distintas,
            ahí tenemos una pista de por dónde empezar.
          </p>
        </section>

        <section className="service-section" aria-labelledby="service-services-title">
          <div className="service-section-heading">
            <p className="editorial-kicker">Alcance del proyecto</p>
            <h2 id="service-services-title">¿Qué recibe tu equipo?</h2>
          </div>
          <div className="service-card-grid">
            {services.map(([number, title, text]) => (
              <article className="service-card" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="service-proof" aria-labelledby="service-fit-title">
          <p className="editorial-kicker">Cuándo tiene sentido</p>
          <h2 id="service-fit-title">¿Hace falta cambiar el logotipo?</h2>
          <p>
            A veces conviene conservarlo. Si tus clientes ya lo reconocen, podemos empezar por
            ajustar su lectura en tamaños pequeños y diseñar las piezas que faltan. Si ha cambiado
            lo que ofrece tu empresa, revisaremos juntos qué debería seguir siendo reconocible.
          </p>
        </section>

        <section
          className="service-section service-process"
          id="proceso"
          aria-labelledby="service-process-title"
        >
          <div className="service-section-heading">
            <p className="editorial-kicker">El proceso</p>
            <h2 id="service-process-title">Cómo trabajaremos juntos.</h2>
          </div>
          <ol className="service-process-list">
            {process.map(([title, text, icon], index) => (
              <li key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <ProcessIcon name={icon} />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="service-proof" aria-labelledby="service-proof-title">
          <p className="editorial-kicker">Experiencia relacionada</p>
          <h2 id="service-proof-title">De la marca a la pantalla.</h2>
          <p>
            En <a href="/proyectos/karma-financiero">Karma Financiero</a>, la jerarquía de las
            cifras ayuda a distinguir el saldo personal de los gastos compartidos. Es un ejemplo de{" "}
            <a href="/publicaciones/del-brand-system-al-design-system">
              cómo conectar identidad y diseño de producto
            </a>
            . Si aún necesitas definir a quién te diriges, podemos empezar por el{" "}
            <a href="/branding-estrategico">branding estratégico</a>.
          </p>
        </section>

        <section className="service-tools" aria-labelledby="service-tools-title">
          <p className="editorial-kicker" id="service-tools-title">
            Tools
          </p>
          <ul className="about-skills-grid">
            {tools.map(([icon, name, description]) => (
              <li className="about-skill-card" key={name}>
                <img
                  className="about-skill-icon about-skill-image"
                  src={icon}
                  alt=""
                  loading="lazy"
                />
                <span>
                  <strong>{name}</strong>
                  <small>{description}</small>
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section
          id="identidad-proyectos"
          className="service-projects"
          aria-labelledby="service-projects-title"
        >
          <div className="service-section-heading">
            <p className="editorial-kicker">Proyectos relacionados</p>
            <h2 id="service-projects-title">Dos identidades visuales en uso.</h2>
          </div>
          <div className="service-projects-grid">
            <a className="service-project-card" href="/proyectos/karma-financiero">
              <div className="service-project-image">
                <img
                  src={karmaBrandSystem}
                  alt="Sistema de identidad visual de Karma Financiero"
                  loading="lazy"
                />
              </div>
              <div className="service-project-copy">
                <p className="editorial-kicker">Identidad visual · Producto digital</p>
                <h3>Karma Financiero</h3>
                <span>Ver proyecto ↗</span>
              </div>
            </a>
            <a className="service-project-card" href="/proyectos/aprende-historia-del-arte">
              <div className="service-project-image">
                <img
                  src={aprendeHistoriaArtePhoto}
                  alt="Aprende Historia del Arte mostrado en una tablet"
                  loading="lazy"
                />
              </div>
              <div className="service-project-copy">
                <p className="editorial-kicker">Identidad editorial · Educación</p>
                <h3>Aprende Historia del Arte</h3>
                <span>Ver proyecto ↗</span>
              </div>
            </a>
          </div>
        </section>

        <section className="service-faq" aria-labelledby="service-faq-title">
          <div className="service-section-heading">
            <p className="editorial-kicker">Preguntas frecuentes</p>
            <h2 id="service-faq-title">Antes de empezar.</h2>
          </div>
          <div className="service-faq-list">
            {faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  <span>{question}</span>
                  <span className="unified-faq-icon" aria-hidden="true" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="service-cta" aria-labelledby="service-cta-title">
          <p className="editorial-kicker">Siguiente paso</p>
          <h2 id="service-cta-title">¿Tu marca necesita una identidad visual para crecer?</h2>
          <a
            className="about-hero-button about-hero-button-primary"
            href="/contacto?tema=identidad"
          >
            Pedir presupuesto ↗
          </a>
        </section>

        <ServiceRelatedArticles
          id="corporate-identity-related-articles"
          heading="Lecturas para convertir una identidad en un sistema que se pueda aplicar."
          slugs={[
            "del-brand-system-al-design-system",
            "una-marca-digital-necesita-reglas-no-aplicaciones",
            "posicionamiento-de-marca",
          ]}
        />
      </main>
      <SiteFooter variant="floating" />
    </div>
  );
}
