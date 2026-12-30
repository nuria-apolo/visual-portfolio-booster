import tactile from "@/assets/blind-words-case/blind-08-retouched.webp";
import portrait from "@/assets/portrait-nuria-drawing-small.jpg";
import { BioBooks } from "@/components/BioBooks";
import { BioPhotos } from "@/components/BioPhotos";
import museIcon from "@/assets/muse-badge.png";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AnimatedBioPortrait } from "@/components/AnimatedBioPortrait";
import apoloIcon from "@/assets/apolo-badge.webp";
import salvartesIcon from "@/assets/salvartes-badge.webp";
import laBasadIcon from "@/assets/la-basad-badge.webp";
import escuelaArteIcon from "@/assets/escuela-arte-jerez-badge.webp";
import uocIcon from "@/assets/uoc-badge.webp";
import nocodehackersIcon from "@/assets/nocodehackers-badge.webp";
import wkDesignIcon from "@/assets/wk-design-graduate-badge.webp";
import framerIcon from "@/assets/framer-badge.png";
import figmaIcon from "@/assets/figma-badge.png";
import claudeIcon from "@/assets/claude-badge.png";
import codexIcon from "@/assets/codex-icon.png";
import affinityIcon from "@/assets/affinity-badge.png";
import { SiteFooter } from "@/components/SiteFooter";
import { absoluteAssetUrl, HOME_OG_IMAGE, LINKEDIN_PROFILE_URL } from "@/lib/seo";

const TITLE = "Núria López, diseño UX y de producto digital | Srta Serifa";
const DESCRIPTION =
  "Núria López (Srtaserifa), diseñadora UX y de producto digital y Head of Design en Apolo. Casos de diseño de interacción, arquitectura de la información y marca.";

const FAQ_ITEMS = [
  {
    question: "¿Qué es Srtaserifa?",
    answer:
      "Srtaserifa es mi identidad profesional y el espacio donde reúno proyectos, procesos, ideas y reflexiones sobre diseño. No es un estudio ni una agencia: es una forma de documentar mi trabajo y mi manera de entender el diseño.",
  },
  {
    question: "¿A qué te dedicas actualmente?",
    answer:
      "Soy Head of Design en Apolo, Propulsora de Marcas, donde trabajo liderando diseño y conectando estrategia, identidad, creatividad y producto digital.",
  },
  {
    question: "¿Cómo conectas el diseño de marca con la experiencia de usuario?",
    answer:
      "Trabajo la identidad y la experiencia como partes del mismo producto. Lo que una marca quiere transmitir se reconoce también en cómo organiza la información, en el lenguaje que utiliza y en lo fácil que resulta orientarse en su interfaz.",
  },
  {
    question: "¿Qué tipo de proyectos haces?",
    answer:
      "Mi trabajo abarca estrategia, identidad visual, sistemas de marca, dirección de diseño, UX/UI, productos digitales y design systems. Algunos proyectos empiezan con una marca; otros, con un problema de producto. Lo interesante suele ocurrir cuando ambas cosas se encuentran.",
  },
  {
    question: "¿Trabajas con inteligencia artificial?",
    answer:
      "Sí. La IA forma parte de mi proceso como herramienta para investigar, explorar, prototipar y construir. Me interesa especialmente cómo está cambiando los procesos creativos, el diseño de producto y nuestra forma de relacionarnos con las interfaces.",
  },
  {
    question: "¿Puedo contactar contigo?",
    answer:
      "Sí. Puedes escribirme para hablar de un proyecto, una colaboración o una oportunidad en un equipo de UX y producto digital.",
  },
] as const;

export const Route = createFileRoute("/sobre-mi")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "https://srtaserifa.es/sobre-mi" },
      { property: "og:image", content: absoluteAssetUrl(HOME_OG_IMAGE) },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "https://srtaserifa.es/sobre-mi" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          name: TITLE,
          description: DESCRIPTION,
          url: "https://srtaserifa.es/sobre-mi",
          mainEntity: {
            "@type": "Person",
            "@id": "https://srtaserifa.es/sobre-mi#nuria-lopez",
            name: "Núria López",
            alternateName: "Srtaserifa",
            url: "https://srtaserifa.es/sobre-mi",
            jobTitle: "Head of Design",
            worksFor: {
              "@type": "Organization",
              name: "Apolo",
              url: "https://universoapolo.com",
            },
            knowsAbout: [
              "Diseño de experiencia de usuario (UX)",
              "Diseño de producto digital",
              "Diseño de interacción",
              "Arquitectura de la información",
              "Brand Systems",
              "Brand Identity",
              "Design Systems",
              "Creative Direction",
            ],
            sameAs: [
              LINKEDIN_PROFILE_URL,
              "https://www.instagram.com/srtaserifa/",
              "https://x.com/srtaserifa",
              "https://www.behance.net/srtaserifa",
            ],
          },
        }),
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="editorial-page">
      <main>
        <section className="editorial-hero editorial-hero-split bio-hero">
          <div>
            <nav className="book-breadcrumbs about-breadcrumbs" aria-label="Migas de pan">
              <a href="/">Inicio</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Sobre mí</span>
            </nav>
            <h1>
              Hola <span aria-hidden="true">👋🏻</span> soy Núria López.<br />
              Diseñadora UX y de Producto&nbsp;digital.
            </h1>
            <div className="about-hero-actions">
              <a
                className="about-hero-button"
                href="/cv-nuria-lopez.pdf"
                target="_blank"
                rel="noreferrer"
                aria-label="Ver CV de Núria López en PDF"
              >
                Ver CV ↗
              </a>
              <a
                className="about-hero-button about-hero-button-primary"
                href="mailto:srtaserifa@icloud.com"
              >
                Contactar ↗
              </a>
            </div>
          </div>
          <AnimatedBioPortrait />
        </section>
        <div className="editorial-columns bio-story">
          <section>
            <span>MI HISTORIA</span>
            <h2>Empecé diseñando identidades y hoy aplico esa mirada a productos digitales.</h2>
          </section>
          <section className="editorial-prose">
            <p>
              Creo que el diseño no consiste en simplificar las cosas. Consiste en{" "}
              <strong>traducirlas</strong>. Ayudo a convertir ideas, negocios y tecnologías
              complejas en experiencias que las personas entienden, utilizan y recuerdan. Trabajo en
              el punto donde se encuentran la estrategia, la identidad de marca y el producto
              digital, diseñando sistemas que no solo funcionan, sino que también tienen sentido.
            </p>
            <p>
              A esa forma de trabajar la llamo <strong><a href="/publicaciones/inteligencia-artesanal">inteligencia artesanal</a></strong>: diseño
              digital con manos. La IA ya produce; lo que queda es decidir. Uso la tecnología para
              explorar, pero el criterio —qué se hace, qué se descarta y por qué— sigue siendo el mío.
            </p>
            <p>
              Porque el diseño es un dialecto entre el mundo que es y el mundo que podría ser.
              Y yo sigo aprendiendo a hablarlo.
            </p>
          </section>
        </div>
        <section className="about-details" aria-label="Experiencia y herramientas">
          <div className="about-detail-row">
            <p className="editorial-kicker">Experiencia</p>
            <p>
              En 2013 comencé a colaborar como diseñadora gráfica en el estudio de Identidad &amp;
              Packaging, Salvartes{" "}
              <a
                className="about-inline-link"
                href="https://es.linkedin.com/company/salvartesdesign"
                target="_blank"
                rel="noreferrer"
                aria-label="Visitar Salvartes en LinkedIn"
              >
                <img className="about-inline-image" src={salvartesIcon} alt="" />
              </a>. Más
              adelante, en 2019, comencé mi andadura como docente en el Máster de Diseño gráfico y
              entornos digitales de La Basad, School of Bcn
              <a
                className="about-inline-link"
                href="https://www.labasad.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Visitar La Basad"
              >
                <img className="about-inline-image" src={laBasadIcon} alt="La Basad" />
              </a>
              . Actualmente sigo como astronauta en Apolo, Propulsora de Marcas{" "}
              <a
                className="about-inline-link"
                href="https://universoapolo.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Visitar universoapolo.com"
              >
                <img className="about-inline-image" src={apoloIcon} alt="Apolo" />
              </a>
              .
            </p>
          </div>
          <div className="about-detail-row">
            <p className="editorial-kicker">Tools</p>
            <div className="about-skills-grid">
              <div className="about-skill-card">
                <img className="about-skill-icon about-skill-image" src={framerIcon} alt="" />
                <span>
                  <strong>Framer</strong>
                  <small>Web design, templates</small>
                </span>
              </div>
              <div className="about-skill-card">
                <img className="about-skill-icon about-skill-image" src={claudeIcon} alt="" />
                <span>
                  <strong>Claude</strong>
                  <small>Ideation, prototyping</small>
                </span>
              </div>
              <div className="about-skill-card">
                <img className="about-skill-icon about-skill-image" src={codexIcon} alt="" />
                <span>
                  <strong>Codex</strong>
                  <small>AI, ideation</small>
                </span>
              </div>
              <div className="about-skill-card">
                <img className="about-skill-icon about-skill-image" src={figmaIcon} alt="" />
                <span>
                  <strong>Figma</strong>
                  <small>UI Design</small>
                </span>
              </div>
              <div className="about-skill-card">
                <img className="about-skill-icon about-skill-image" src={museIcon} alt="" />
                <span>
                  <strong>Muse</strong>
                  <small>Search</small>
                </span>
              </div>
              <div className="about-skill-card">
                <img className="about-skill-icon about-skill-image" src={affinityIcon} alt="" />
                <span>
                  <strong>Affinity Designer</strong>
                  <small>Graphic design</small>
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="about-details" aria-label="Formación y habilidades">
          <div className="about-detail-row">
            <p className="editorial-kicker">Formación</p>
            <p>
              Actualmente curso el{" "}
              <strong>
                Máster Universitario en Diseño de Interacción y Experiencia de Usuario (UX)
              </strong>{" "}
              en la Universitat Oberta de Catalunya
              <a
                className="about-inline-link"
                href="https://www.uoc.edu/es/estudios/masters/master-universitario-diseno-interaccion-expeciencia-usuario"
                target="_blank"
                rel="noreferrer"
                aria-label="Ver el máster en la web de la UOC"
              >
                <img className="about-inline-image" src={uocIcon} alt="" />
              </a>
              . Estudié G.F. Gráfica Publicitaria y posteriormente el grado EAS Diseño Gráfico en
              Escuela de Arte y Superior de Jerez{" "}
              <a
                className="about-inline-link"
                href="https://easdjerez.es/"
                target="_blank"
                rel="noreferrer"
                aria-label="Visitar la Escuela de Arte y Superior de Jerez"
              >
                <img
                  className="about-inline-image"
                  src={escuelaArteIcon}
                  alt="Escuela de Arte y Superior de Jerez"
                />
              </a>
              . También hice un workshop de packaging con <strong>Pati Núñez</strong>, la primera
              mujer en recibir el Premio Nacional de Diseño (2007). Para profundizar en el diseño
              de producto digital, cursé el WK Design Graduate del Instituto <span className="whitespace-nowrap">Tramontana
              <a
                className="about-inline-link"
                href="http://tramontana.net/designgraduate/"
                target="_blank"
                rel="noreferrer"
                aria-label="Visitar Design Graduate"
              >
                <img className="about-inline-image" src={wkDesignIcon} alt="WK Design Graduate" />
              </a></span>{" "}
              y participé en varios talleres de Nocodehackers
              <a
                className="about-inline-link"
                href="https://www.nocodehackers.es/"
                target="_blank"
                rel="noreferrer"
                aria-label="Visitar Nocodehackers"
              >
                <img className="about-inline-image" src={nocodehackersIcon} alt="Nocodehackers" />
              </a>
              .
            </p>
          </div>
          <div className="about-detail-row about-skills-row">
            <p className="editorial-kicker">Skills</p>
            <div className="about-skill-tags">
              {[
                "Diseño UX",
                "Diseño de producto digital",
                "Arquitectura de la información",
                "Estrategia",
                "Identidad",
                "Sistemas",
                "Dirección",
                "IA",
              ].map((skill) => (
                <span className="about-skill-tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>
        <BioPhotos />
        <BioBooks />
        <section className="project-decisions" aria-labelledby="decisions-title">
          <header>
            <h2 id="decisions-title">Tres proyectos, tres decisiones<br /> que cambian <mark>cómo los usamos.</mark></h2>
            <a href="/proyectos#projects-selected-title">Ver los casos ↗</a>
          </header>
          <div className="decision-grid">
            <a className="decision-photo" href="/proyectos/blind-words">
              <img src={tactile} alt="Detalle de una tarjeta táctil de Blind Words" />
              <span>Blind Words ↗</span>
              <div>
                <h3>Leer con las manos</h3>
                <p>Probé distintos relieves para que las letras y el braille compartieran el mismo papel.</p>
              </div>
            </a>
            <a className="decision-story" href="/proyectos/karma-financiero">
              <h3>Compartir piso y salir de viaje son dos formas distintas de repartir gastos.</h3>
              <p>En Karma, cada grupo tiene su propio espacio. Así puedes cambiar con quién compartes los gastos y cómo los repartes.</p>
              <span><img src={portrait} alt="" />Núria López · Diseño de producto</span>
              <strong>Karma Financiero ↗</strong>
            </a>
            <a className="decision-art" href="/proyectos/aprende-historia-del-arte">
              <span>Aprende Historia del Arte ↗</span>
              <h3>2 formas de empezar</h3>
              <p>Puedes entrar por una época o por ese cuadro que te hizo parar en el museo.</p>
            </a>
            <div className="decision-tags">
              {["Accesibilidad", "Tipografía", "UX", "Producto", "Contenidos", "Educación"].map(tag => <span key={tag}>{tag}</span>)}
            </div>
          </div>
        </section>

        <section className="about-faq" aria-labelledby="about-faq-title">
          <div className="about-faq-header">
            <p className="editorial-kicker">FAQ</p>
            <h2 id="about-faq-title">Ey, una cosa más.</h2>
          </div>
          <div className="about-faq-list">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openFaq === index;
              const answerId = `about-faq-answer-${index + 1}`;
              const questionId = `about-faq-question-${index + 1}`;

              return (
                <article
                  className={`about-faq-item ${isOpen ? "is-open" : ""}`}
                  key={item.question}
                >
                  <h3>
                    <button
                      className="about-faq-trigger"
                      type="button"
                      aria-controls={answerId}
                      aria-expanded={isOpen}
                      id={questionId}
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                    >
                      <span className="about-faq-question">{item.question}</span>
                      <span className="about-faq-icon" aria-hidden="true" />
                    </button>
                  </h3>
                  <div
                    className="about-faq-answer"
                    id={answerId}
                    role="region"
                    aria-hidden={!isOpen}
                    aria-labelledby={questionId}
                  >
                    <div className="about-faq-answer-inner">
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <a
            className="about-hero-button about-hero-button-primary about-faq-cta"
            href="mailto:srtaserifa@icloud.com"
          >
            Hablemos ↗
          </a>
        </section>
      </main>
      <SiteFooter variant="floating" />
    </div>
  );
}
