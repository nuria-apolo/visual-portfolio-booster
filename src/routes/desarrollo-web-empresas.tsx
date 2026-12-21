import { createFileRoute } from "@tanstack/react-router";
import affinityBadge from "@/assets/affinity-badge.png";
import aprendeHistoriaArtePhoto from "@/assets/aprende-historia-arte-photo.png";
import claudeBadge from "@/assets/claude-badge.png";
import codexIcon from "@/assets/codex-icon.png";
import editorialWorkspace from "@/assets/desarrollo-web-empresas-editorial-workspace.png";
import figmaBadge from "@/assets/figma-badge.png";
import framerBadge from "@/assets/framer-badge.png";
import karmaApp from "@/assets/karma-app.png";
import perplexityBadge from "@/assets/perplexity-badge.png";
import { SiteFooter } from "@/components/SiteFooter";
import { absoluteAssetUrl } from "@/lib/seo";

const TITLE = "Diseño UX y desarrollo web para empresas | Srta Serifa";
const DESCRIPTION =
  "Diseño y desarrollo web para empresas. Creo webs corporativas y rediseño las que ya existen, desde el mapa de contenidos hasta el desarrollo front-end.";
const BASE_URL = "https://srtaserifa.es";
const OG_IMAGE = "/og-desarrollo-web-empresas.png";
const OG_IMAGE_ALT =
  "Interfaz conceptual de una herramienta de diseño web con lienzo, capas y paneles de propiedades";

const budgetEmail = "mailto:srtaserifa@icloud.com?subject=" +
  encodeURIComponent("Presupuesto para un proyecto web") + "&body=" +
  encodeURIComponent("Hola, Núria.\n\nTe cuento un poco sobre mi empresa y el proyecto.\n\nWeb actual (si la hay): \nQué queremos conseguir: \nQué necesitamos que haga la web: \nFecha prevista, si la tenemos: ");

const services = [
  [
    "01",
    "Mapa de la web",
    "Organizo los servicios, los casos y las páginas de contacto en un mapa que tu equipo puede revisar antes de diseñar.",
  ],
  [
    "02",
    "Diseño de interfaz",
    "Adapto la tipografía, el color y el tono de tu marca a los menús, las páginas y los formularios.",
  ],
  [
    "03",
    "Prototipo navegable",
    "Puedes probar desde el móvil cómo llegaría un cliente a un servicio, qué información encontraría y cómo pediría presupuesto.",
  ],
  [
    "04",
    "Desarrollo front-end",
    "Construyo las páginas y los componentes reutilizables. Reviso la navegación con teclado, los enlaces y la adaptación a distintos tamaños de pantalla.",
  ],
] as const;

const process = [
  ["Entender", "Qué necesita hacer la gente, cómo lo hace hoy y dónde encuentra dificultades.", "search"],
  ["Ordenar", "La propuesta, el contenido y la arquitectura que sostienen la experiencia.", "grid"],
  [
    "Diseñar",
    "Prototipos para recorrer las tareas principales y comprobar qué decisiones funcionan.",
    "cursor",
  ],
  [
    "Construir",
    "Una web sólida, accesible y mantenible, con una salida clara a producción.",
    "code",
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
    code: (
      <>
        <path d="m9 7-5 5 5 5" />
        <path d="m15 7 5 5-5 5" />
        <path d="m13 4-2 16" />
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
  [framerBadge, "Framer", "Diseño web y prototipado"],
  [claudeBadge, "Claude", "Ideación y exploración"],
  [codexIcon, "Codex", "Código y automatización"],
  [figmaBadge, "Figma", "Diseño de interfaces"],
  [perplexityBadge, "Perplexity", "Investigación"],
  [affinityBadge, "Affinity Designer", "Diseño gráfico"],
] as const;

const faqs = [
  [
    "¿Cuánto cuesta desarrollar una web para mi empresa?",
    "Para preparar un presupuesto reviso cuántos tipos de página necesitas, si ya tienes textos e identidad visual y qué funciones hay que desarrollar. Por ejemplo, añadir diez servicios con la misma plantilla requiere un trabajo distinto a crear un buscador con filtros y fichas propias.",
  ],
  [
    "¿Cuánto tarda en estar lista la web?",
    "Depende del contenido disponible, las funcionalidades y quién tiene que validar cada fase. Si tienes una fecha de lanzamiento, podemos acordar qué páginas son imprescindibles para ese día y cuáles pueden esperar.",
  ],
  [
    "¿Puedes rediseñar mi web sin empezar de cero?",
    "Sí. Primero reviso contigo qué páginas funcionan y dónde se atascan las visitas. Si el problema está en el menú o en el formulario de contacto, podemos empezar por ahí y conservar el resto.",
  ],
  [
    "¿Qué tipo de webs puedes ayudar a crear?",
    "Trabajo en webs corporativas, portfolios, proyectos editoriales y productos digitales que necesitan una dirección de diseño clara y una ejecución cuidada.",
  ],
  [
    "¿Haces solo el diseño o también el desarrollo?",
    "Puedo acompañar el proyecto desde la estrategia y el diseño hasta la construcción front-end. El alcance se define según el punto de partida, el equipo y las necesidades del proyecto.",
  ],
  [
    "¿Puedes colaborar con nuestra empresa de desarrollo web?",
    "Sí. Puedo encargarme del diseño UX y preparar con vuestro equipo técnico los prototipos, los componentes y los estados de cada pantalla. También puedo revisar la implementación antes de publicar.",
  ],
  [
    "¿Cómo empieza una colaboración?",
    "Con una conversación inicial para entender el contexto, revisar el objetivo y decidir qué alcance tiene sentido antes de preparar una propuesta.",
  ],
] as const;

export const Route = createFileRoute("/desarrollo-web-empresas")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: BASE_URL + "/desarrollo-web-empresas" },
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
    links: [{ rel: "canonical", href: BASE_URL + "/desarrollo-web-empresas" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": BASE_URL + "/desarrollo-web-empresas#service",
          name: "Diseño y desarrollo web para empresas",
          description: DESCRIPTION,
          serviceType: "Diseño y desarrollo web",
          provider: { "@id": BASE_URL + "/sobre-mi#nuria-lopez" },
          areaServed: "ES",
          url: BASE_URL + "/desarrollo-web-empresas",
          keywords: [
            "desarrollo web para empresas",
            "diseño y desarrollo web",
            "diseño web estratégico",
            "desarrollo web a medida",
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
            acceptedAnswer: {
              "@type": "Answer",
              text: answer,
            },
          })),
        }),
      },
    ],
  }),
  component: DesarrolloWebEmpresasPage,
});

function DesarrolloWebEmpresasPage() {
  return (
    <div className="editorial-page service-page web-service">
      <main>
        <header className="service-hero">
          <div className="web-service-copy">
          <div className="service-topline">
            <nav className="book-breadcrumbs" aria-label="Migas de pan">
              <a href="/">Inicio</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Desarrollo web para empresas</span>
            </nav>
            <p className="editorial-section-label">Diseño UX · estrategia · tecnología</p>
          </div>
          <h1>Diseño UX y desarrollo web para empresas.</h1>
          <p className="editorial-lede">
            Diseño webs corporativas y rediseño las que se han quedado pequeñas.
            Trabajo contigo para que quien llegue a tu web entienda qué haces, encuentre
            el servicio que necesita y sepa cómo pedírtelo.
          </p>
          <div className="about-hero-actions">
            <a
              className="about-hero-button about-hero-button-primary"
              href={budgetEmail}
            >
              Pedir presupuesto ↗
            </a>
            <a className="about-hero-button" href="#proyectos-web">
              Ver proyectos ↓
            </a>
          </div>
          </div>
          <div className="service-hero-workspace">
            <img
              src={editorialWorkspace}
              alt="Interfaz conceptual de una herramienta de diseño web con lienzo, capas y paneles de propiedades"
              width={1672}
              height={941}
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </header>

        <section className="service-intro" aria-labelledby="service-intro-title">
          <div>
            <p className="editorial-kicker">El punto de partida</p>
            <h2 id="service-intro-title">¿Qué te preguntan siempre antes de contratarte?</h2>
          </div>
          <p>
            Si cada semana te llaman para preguntar si trabajas con empresas de su sector,
            quizá el primer cambio sea enseñar un proyecto parecido junto al servicio que
            buscan. Antes de rehacer una web, me interesa saber qué conversaciones se repiten
            en tu equipo y qué podría resolver mejor la página.
          </p>
        </section>

        <section id="diseno-ux" className="service-section" aria-labelledby="service-services-title">
          <div className="service-section-heading">
            <p className="editorial-kicker">Alcance del proyecto</p>
            <h2 id="service-services-title">¿Qué puede incluir el servicio de desarrollo web?</h2>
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

        <section
          className="service-section service-process"
          id="proceso"
          aria-labelledby="service-process-title"
        >
          <div className="service-section-heading">
            <p className="editorial-kicker">El proceso</p>
            <h2 id="service-process-title">
              Cómo trabajaremos juntos.
            </h2>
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
          <p className="editorial-kicker">Diseño y desarrollo</p>
          <h2 id="service-proof-title">¿Ya tienes un equipo técnico?</h2>
          <p>
            Si ya trabajas con una empresa de desarrollo web, puedo ocuparme de la{" "}
            <a href="/consultoria-de-diseno">dirección de diseño</a> y preparar los prototipos
            con quienes van a programarlos. Si también necesitas revisar cómo se presenta
            tu empresa, podemos empezar por el <a href="/branding-estrategico">branding estratégico</a>.
                    </p>
        </section>

        <section className="service-tools" aria-labelledby="service-tools-title">
          <p className="editorial-kicker" id="service-tools-title">
            Herramientas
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

        <section id="proyectos-web" className="service-projects" aria-labelledby="service-projects-title">
          <div className="service-section-heading">
            <p className="editorial-kicker">Proyectos relacionados</p>
            <h2 id="service-projects-title">
              Dos proyectos y dos formas de organizar la información.
            </h2>
          </div>
          <div className="service-projects-grid">
            <a className="service-project-card" href="/proyectos/karma-financiero">
              <div className="service-project-image">
                <img src={karmaApp} alt="Pantalla de acceso de Karma Financiero" loading="lazy" />
              </div>
              <div className="service-project-copy">
                <p className="editorial-kicker">Cómo separar los gastos personales de los compartidos</p>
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
                <p className="editorial-kicker">Cómo explorar el arte a partir de una pregunta</p>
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
          <h2 id="service-cta-title">¿Qué necesita tu próxima web?</h2>
          <a
            className="about-hero-button about-hero-button-primary"
            href={budgetEmail}
          >
            Pedir presupuesto por correo ↗
          </a>
        </section>
      </main>
      <SiteFooter variant="floating" />
    </div>
  );
}
