import { useState } from "react";
import blind01 from "@/assets/blind-words-case/blind-01-retouched.webp";
import blind02 from "@/assets/blind-words-case/blind-02-retouched.webp";
import blind03 from "@/assets/blind-words-case/blind-03-retouched.webp";
import blind04 from "@/assets/blind-words-case/blind-04-retouched.webp";
import blind05 from "@/assets/blind-words-case/blind-05-retouched.webp";
import blind06 from "@/assets/blind-words-case/blind-06-retouched.webp";
import blind07 from "@/assets/blind-words-case/blind-07-retouched.webp";
import blind08 from "@/assets/blind-words-case/blind-08-retouched.webp";
import blind09 from "@/assets/blind-words-case/blind-09.webp";
import blind10 from "@/assets/blind-words-case/blind-10.webp";
import blind11 from "@/assets/blind-words-case/blind-11.webp";
import blind13 from "@/assets/blind-words-case/blind-13.webp";
import blind14 from "@/assets/blind-words-case/blind-14-retouched.webp";
import blind15 from "@/assets/blind-words-case/blind-15-retouched.webp";
import blind16 from "@/assets/blind-words-case/blind-16-retouched.webp";
import blind17 from "@/assets/blind-words-case/blind-17-retouched.webp";
import blind19 from "@/assets/blind-words-case/blind-19-retouched.webp";
import blind20 from "@/assets/blind-words-case/blind-20-retouched.webp";
import blind3dAcrylic from "@/assets/blind-words-case/blind-3d-acrylic.jpg";
import blind3dInstallation from "@/assets/blind-words-case/blind-3d-installation.jpg";
import blindOnceKioskConcept from "@/assets/blind-words-case/blind-once-kiosk-concept.jpg";
import citizenCampaign from "@/assets/blind-citizen-campaign.png";
import cuerposHero from "@/assets/cuerpos-que-se-miran/cuerpos-hero.gif";
import { Decision, Shot } from "./CaseStory";
import { SiteFooter } from "./SiteFooter";
const projectCredits = [
  ["Proyecto", "Trabajo Final de Estudios · 2016"],
  ["Diseño e investigación", "Núria López · Srta Serifa"],
  ["Centro", "Escuela de Arte de Jerez"],
  ["Tutora", "Marta Díaz Villoslada"],
];

const awards = [
  {
    year: "2017",
    title: "Finalista · Premio Acento G",
    source: "Revista Gràffica",
    href: "https://graffica.info/blind-words-nuria-lopez/",
  },
  {
    year: "2018",
    title: "1º Premio Estatal · Gaudeamus Projecta",
    source: "1.ª edición · Col·legi Oficial de Disseny Gràfic de Catalunya",
    href: "https://gaudeamusprojecta.dissenygrafic.org/es/blind-words/",
  },
  {
    year: "Edición 2018 · entrega 2019",
    title: "Premio Proyecto Estudiante en Comunicación",
    source: "Asociación Andaluza de Diseñadores",
    href: "https://www.aad-andalucia.org/premios-aad/",
  },
];

const mediaMentions = [
  {
    label: "Domestika",
    href: "https://www.domestika.org/es/blog/1248-blind-words-la-tipografia-inclusiva-para-videntes-e-invidentes",
  },
  {
    label: "Rayitas Azules",
    href: "https://www.rayitasazules.com/extra-extra-29/blind-words/",
  },
  {
    label: "Graficatessen",
    href: "https://graficatessen.es/blind-words-la-tipografia-inclusiva-para-videntes-e-invidentes/",
  },
  {
    label: "La Criatura Creativa",
    href: "https://lacriaturacreativa.com/2018/03/19/esta-disenadora-ha-creado-una-tipografia-combina-alfabeto-braille-latino/",
  },
  {
    label: "Experimenta",
    href: "https://www.experimenta.es/noticias/grafica-y-comunicacion/braille-para-todos-una-apuesta-tipografica-y-un-desafio-de-inclusion/",
  },
  {
    label: "No me toques las helvéticas",
    href: "http://www.nometoqueslashelveticas.com/2018/04/blind-type-tipografia-inclusiva-para.html",
  },
  {
    label: "Col·legi Oficial de Disseny Gràfic de Catalunya",
    href: "https://www.dissenygrafic.org/noticies/blind-words-vs-braille-neue/",
  },
  {
    label: "Cátedra Cosgaya",
    href: "https://www.catedracosgaya.com.ar/tipoblog/2019/blind-words-tipografia-inclusiva-para-videntes-e-invidentes/",
  },
];

const printPublications = [
  {
    year: "2016",
    title: "Selected Inspiration: The Book",
    href: "https://selectedinspiration.com/2016/book",
  },
  {
    year: "2018",
    title: "Experimenta 77",
    href: "https://www.experimenta.es/tienda/producto/experimenta-77/",
  },
  {
    year: "2019",
    title: "Femme Type",
    href: "https://www.slanted.de/femme-type/",
  },
];

const letters = [
  { letter: "A", points: [1] },
  { letter: "B", points: [1, 2] },
  { letter: "C", points: [1, 4] },
];
function BrailleExample() {
  const [selected, select] = useState(letters[0]);
  return (
    <section className="ks-example" aria-label="Explora la celda braille">
      <div>
        <strong>{selected.letter}</strong>
        <span>Letra latina</span>
      </div>
      <div>
        <svg viewBox="0 0 42 64" height="64" width="42" aria-hidden="true">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <circle
              key={n}
              cx={n > 3 ? 32 : 10}
              cy={10 + ((n - 1) % 3) * 22}
              r="7"
              stroke="currentColor"
              fill={selected.points.includes(n) ? "currentColor" : "none"}
            />
          ))}
        </svg>
        <span aria-live="polite">
          Braille · {selected.points.length === 1 ? "Punto" : "Puntos"}{" "}
          {selected.points.join(" y ")}
        </span>
      </div>
      <div>
        <div className="ks-switch">
          {letters.map((item) => (
            <button key={item.letter} aria-pressed={selected === item} onClick={() => select(item)}>
              {item.letter}
            </button>
          ))}
        </div>
        <span>Elige una letra</span>
      </div>
    </section>
  );
}
export function BlindWordsCaseStudy() {
  return (
    <>
      <main className="ks-story ks-blind">
        <section id="intro" className="ks-panel ks-intro">
          <h1>Blind Words</h1>
          <p>
            ¿Puede una misma pieza leerse <mark>con los ojos y con las manos</mark>? En mi trabajo
            final en la Escuela de Arte de Jerez exploré cómo hacer convivir las letras del alfabeto
            latino y los puntos del braille.
          </p>
          <div className="ks-facts">
            <dl>
              <div>
                <dt>Mi papel</dt>
                <dd>Diseño e investigación</dd>
              </div>
              <div>
                <dt>Responsabilidades</dt>
                <dd>Diseño inclusivo, tipográfico y editorial</dd>
              </div>
              <div>
                <dt>Formato</dt>
                <dd>Libro y tipos en relieve</dd>
              </div>
              <div>
                <dt>Estado</dt>
                <dd>Finalizado</dd>
              </div>
              <div>
                <dt>Año</dt>
                <dd>2016</dd>
              </div>
            </dl>
            <a href="#producto">Ver el libro ↓</a>
          </div>
        </section>
        <BrailleExample />
        <div className="ks-pair">
          <Shot
            src={blind01}
            caption="La cubierta de Blind Words convierte el título en un objeto en relieve."
          />
          <Shot src={blind15} caption="Lectura táctil de una página del espécimen." />
        </div>
        <Decision id="contexto" label="Contexto" title="Dos maneras de recorrer el papel">
          Al diseñar una página suelo pensar en cómo la mirada salta entre las palabras. Aquí tuve
          que preguntarme qué ocurre cuando la lectura avanza bajo la yema de un dedo y cada cambio
          de superficie aporta información.
        </Decision>
        <section className="ks-question" id="problema">
          <span>El problema</span>
          <h2>¿Qué necesita conservar una letra cuando deja de ser solo visual?</h2>
          <p>
            Quería que quien ve pudiera descubrir la lógica del braille sin alterar la posición de
            los puntos que identifican cada signo.
          </p>
        </section>
        <Decision id="busqueda" label="Investigación" title="Entender el tacto antes de dibujar">
          Estudié la historia del braille, la tiflografía y los caracteres latinos que Valentin Haüy
          imprimía en relieve. Comparar ambos sistemas me llevó a distinguir dos gestos diferentes.
          Uno sigue el contorno de una letra y el otro reconoce una combinación de puntos.
        </Decision>
        <div className="ks-pair">
          <Shot
            src={blind20}
            caption="La investigación y su metodología en la memoria del proyecto."
          />
          <Shot src={blind04} caption="Pruebas de relieve sobre papel." />
        </div>
        <Decision id="ideacion" label="Ideación" title="La línea es un punto en movimiento">
          Tomé las seis posiciones de la celda braille como retícula. A partir de ellas dibujé un
          conjunto de rectas y curvas para construir las letras latinas y señalar los puntos que
          corresponden a cada signo.
        </Decision>
        <div className="ks-pair">
          <Shot src={blind10} caption="Retícula y módulos de construcción." />
          <Shot src={blind11} caption="La letra A sobre la matriz de seis puntos." />
        </div>
        <Decision id="diseno" label="Tipografía" title="Blind Type, letra a letra">
          El trazo permite reconocer la forma latina y los puntos indican el patrón braille. La
          propuesta explora cómo enseñar esa relación a quien ve. Su legibilidad táctil tendría que
          validarse con personas lectoras de braille antes de usarla como señalización.
        </Decision>
        <div className="ks-pair">
          <Shot src={blind09} caption="Del punto a la línea." />
          <Shot src={blind13} caption="Alfabeto modular de Blind Type." />
        </div>
        <Decision id="producto" label="Producto" title="El papel también forma parte de la lectura">
          Reuní la investigación y el espécimen en un libro. Las transparencias permiten superponer
          los dos códigos, mientras que las tarjetas sueltas invitan a recorrer los puntos con los
          dedos.
        </Decision>
        <div className="ks-pair">
          <Shot src={blind02} caption="Cubierta y estuche." />
          <Shot src={blind17} caption="Volumen de los caracteres en la cubierta." />
          <Shot src={blind06} caption="Superposición de páginas translúcidas." />
          <Shot src={blind16} caption="El alfabeto desplegado." />
          <Shot src={blind07} caption="Tarjetas impresas en braille." />
          <Shot src={blind08} caption="Detalle de la tarjeta táctil." />
          <Shot src={blind14} caption="Números de Blind Type." />
          <Shot src={blind03} caption="El panel numérico iluminado." />
        </div>
        <Shot
          src={blind19}
          caption="La memoria reúne el proceso de investigación y las pruebas tipográficas."
        />
        <div className="blind-concept-block">
          <figure className="blind-figure blind-concept-kiosk">
            <img
              src={blindOnceKioskConcept}
              alt="Visualización conceptual de un quiosco de la ONCE con frases repetidas en Blind Type"
              width={1920}
              height={1080}
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              Visualización conceptual: Blind Type como revestimiento táctil y tipográfico de un
              quiosco urbano.
            </figcaption>
          </figure>
          <div className="blind-concept-pair">
            <figure className="blind-figure">
              <img
                src={blind3dAcrylic}
                alt="Exploración tridimensional en acrílico de una forma modular de Blind Type"
                width={1492}
                height={1054}
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                Estudio material: trazo, relieve y puntos táctiles en acrílico.
              </figcaption>
            </figure>
            <figure className="blind-figure">
              <img
                src={blind3dInstallation}
                alt="Instalación conceptual con el alfabeto modular de Blind Type en relieve"
                width={1492}
                height={1054}
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                Estudio espacial: el sistema tipográfico convertido en instalación.
              </figcaption>
            </figure>
          </div>
        </div>

        <Decision
          id="mas-alla"
          label="Aplicaciones"
          title="Del libro a una exposición y una campaña"
        >
          En 2017, Blind Words dio identidad a la exposición Cuerpos que [se] miran, de Arte Actual
          FLACSO. Años después, la agencia Citizen utilizó la tipografía en la campaña canadiense
          Braille Nails.
        </Decision>
        <div className="blind-related-projects">
          <p className="blind-related-projects-label">Proyectos relacionados</p>
          <div className="blind-related-projects-grid">
            <a className="blind-related-project-card" href="/proyectos/blind-words-citizen">
              <span className="blind-related-project-media">
                <img
                  src={citizenCampaign}
                  alt="Campaña Braille Nails de Citizen con Blind Words"
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <span className="blind-related-project-title">
                Blind Words × Citizen <span aria-hidden="true">↗</span>
              </span>
              <span className="blind-related-project-description">
                Una campaña que lleva el braille a la vida cotidiana.
              </span>
            </a>
            <a className="blind-related-project-card" href="/proyectos/cuerpos-que-se-miran">
              <span className="blind-related-project-media">
                <img
                  src={cuerposHero}
                  alt="Identidad visual de la exposición Cuerpos que se miran"
                  loading="lazy"
                />
              </span>
              <span className="blind-related-project-title">
                Cuerpos que [se] miran <span aria-hidden="true">↗</span>
              </span>
              <span className="blind-related-project-description">
                Una identidad expositiva que convierte Blind Words en un código compartido.
              </span>
            </a>
          </div>
        </div>
        <div className="ks-panel">
          <div className="blind-credits">
            <section className="blind-credits-section" aria-labelledby="blind-credits-title">
              <h3 id="blind-credits-title">Créditos</h3>
              <dl className="blind-credit-list">
                {projectCredits.map(([term, description]) => (
                  <div key={term}>
                    <dt>{term}</dt>
                    <dd>{description}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="blind-credits-section" aria-labelledby="blind-awards-title">
              <h3 id="blind-awards-title">Premios</h3>
              <div className="blind-award-list">
                {awards.map((award) => (
                  <a key={award.title} href={award.href} target="_blank" rel="noreferrer">
                    <span className="blind-credit-meta">{award.year}</span>
                    <span>
                      <strong>{award.title}</strong>
                      <small>{award.source}</small>
                    </span>
                    <span className="blind-credit-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </section>

            <section className="blind-credits-section" aria-labelledby="blind-media-title">
              <h3 id="blind-media-title">Medios</h3>
              <div className="blind-media-list">
                {mediaMentions.map((medium) => (
                  <a key={medium.label} href={medium.href} target="_blank" rel="noreferrer">
                    {medium.label} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </section>

            <section className="blind-credits-section" aria-labelledby="blind-print-title">
              <h3 id="blind-print-title">Publicaciones impresas</h3>
              <div className="blind-print-list">
                {printPublications.map((publication) => (
                  <a
                    key={publication.title}
                    href={publication.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="blind-credit-meta">{publication.year}</span>
                    <strong>{publication.title}</strong>
                    <span className="blind-credit-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </section>
          </div>
        </div>
        <section id="aportacion" className="ks-question">
          <span>Aprendizaje</span>
          <h2>¿Quién se queda fuera de lo que diseño?</h2>
          <p>
            Blind Words cambió mi manera de empezar un proyecto. Antes de decidir qué forma tendrá
            una pieza, me pregunto cómo se va a utilizar y qué otras formas de percibirla estoy
            dando por supuestas.
          </p>
        </section>
        <nav className="ks-panel ks-next" aria-label="Más proyectos">
          <a href="/proyectos">← Proyectos</a>
          <a href="/proyectos/karma-financiero">Karma Financiero →</a>
        </nav>
      </main>
      <SiteFooter variant="floating" />
    </>
  );
}
