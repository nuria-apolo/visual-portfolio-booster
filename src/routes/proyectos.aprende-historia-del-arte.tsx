import { createFileRoute } from "@tanstack/react-router";
import aprendeHistoriaArtePhoto from "@/assets/aprende-historia-arte-photo.png";
import {
  AprendeArteCapture,
  AprendeArteMap,
  AprendeArteSearchResults,
  AprendeArteTools,
} from "@/components/AprendeArteCaseDetails";
import { CaseOverview, Decision, Shot } from "@/components/CaseStory";
import { SiteFooter } from "@/components/SiteFooter";
import { useState } from "react";
import mockup from "@/assets/aprende-historia-arte-mockup-home.webp";
import { absoluteAssetUrl } from "@/lib/seo";

export const Route = createFileRoute("/proyectos/aprende-historia-del-arte")({
  head: () => ({
    meta: [
      { title: "Aprende Historia del Arte | Srta Serifa" },
      {
        name: "description",
        content:
          "Una plataforma gratuita para aprender Historia del Arte de una forma más clara, cercana y fácil de explorar.",
      },
      { property: "og:title", content: "Aprende Historia del Arte | Srta Serifa" },
      { name: "twitter:title", content: "Aprende Historia del Arte | Srta Serifa" },
      {
        property: "og:description",
        content:
          "Una plataforma gratuita para aprender Historia del Arte de una forma más clara, cercana y fácil de explorar.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:url",
        content: "https://srtaserifa.es/proyectos/aprende-historia-del-arte",
      },
      { property: "og:image", content: absoluteAssetUrl(aprendeHistoriaArtePhoto) },
    ],
    links: [
      { rel: "canonical", href: "https://srtaserifa.es/proyectos/aprende-historia-del-arte" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          "@id": "https://srtaserifa.es/proyectos/aprende-historia-del-arte#software",
          name: "Aprende Historia del Arte",
          description:
            "Una plataforma gratuita para aprender Historia del Arte de una forma más clara, cercana y fácil de explorar.",
          applicationCategory: "EducationalApplication",
          operatingSystem: "Web",
          creator: { "@id": "https://srtaserifa.es/sobre-mi#nuria-lopez" },
          url: "https://srtaserifa.es/proyectos/aprende-historia-del-arte",
          keywords: ["Digital Product", "Editorial", "Education"],
        }),
      },
    ],
  }),
  component: AprendeHistoriaDelArtePage,
});

function SearchComparison() {
  const [initial, setInitial] = useState(false);
  return (
    <section className="ks-example" aria-label="Visibilidad en Google Search Console en 2026">
      <div>
        <strong>{initial ? "610" : "23.499"}</strong>
        <span>Impresiones en Google</span>
      </div>
      <div>
        <strong>{initial ? "14" : "363"}</strong>
        <span>Clics desde Google</span>
      </div>
      <div>
        <div className="ks-switch">
          <button aria-pressed={initial} onClick={() => setInitial(true)}>
            Arranque
          </button>
          <button aria-pressed={!initial} onClick={() => setInitial(false)}>
            Noviembre
          </button>
        </div>
        <span aria-live="polite">{initial ? "4 – 31 ago" : "29 oct – 25 nov"} 2026 · 28 días</span>
      </div>
    </section>
  );
}
function AprendeHistoriaDelArtePage() {
  return (
    <>
      <main className="ks-story ks-art">
        <section className="ks-panel ks-intro" id="intro">
          <h1>Aprende Historia del Arte</h1>
          <p>
            Puedes reconocer <mark>Las Meninas</mark> y no saber situarlas en el tiempo.
            Diseñé una plataforma gratuita para pasar de una imagen conocida a las obras,
            artistas y acontecimientos de su época.
          </p>
          <div className="ks-facts">
            <dl>
              <div>
                <dt>Mi papel</dt>
                <dd>Diseñadora UX</dd>
              </div>
              <div>
                <dt>Responsabilidades</dt>
                <dd>Arquitectura de información, interfaz y contenidos</dd>
              </div>
              <div>
                <dt>Plataforma</dt>
                <dd>Web</dd>
              </div>
              <div>
                <dt>Estado</dt>
                <dd>Activo</dd>
              </div>
              <div>
                <dt>Año</dt>
                <dd>2026</dd>
              </div>
            </dl>
            <a href="https://aprendehistoriadelarte.es/">Visitar la web ↗</a>
          </div>
        </section>
        <CaseOverview points={[
          { label: "El problema", text: "Quien reconoce Las Meninas quizá no sepa buscar «Barroco». Un temario por épocas le exige conocer la respuesta antes de empezar.", target: "contexto" },
          { label: "Mi decisión", text: "Conecté el índice visual con la cronología y las lecciones. Así se puede empezar por el cuadro y llegar a su época, o hacer el camino inverso.", target: "ideacion" },
          { label: "Visibilidad en Google", text: "La web pasó de 14 a 363 clics en dos periodos de 28 días. Es una medida de cómo llega la gente, no de cuánto aprende.", target: "visibilidad" },
        ]} />
        <SearchComparison />
        <div className="ks-pair">
          <Shot src={mockup} caption="La portada invita a empezar con una pregunta propia." />
          <AprendeArteCapture
            name="portada"
            alt="Portada de Aprende Historia del Arte, con un campo de consulta y cuatro preguntas sugeridas"
            caption="Portada · Preguntar o empezar a explorar"
            path="/"
          />
        </div>
        <Decision id="contexto" label="Contexto" title="¿Por dónde empiezas a estudiar arte?">
          Si mañana tienes un examen de Barroco, sabes qué lección buscar. Si acabas de salir
          del Prado y quieres saber más sobre un cuadro, quizá solo recuerdes la imagen.
          El primer reto de diseño fue que ambos recorridos cupieran en la misma portada.
        </Decision>
        <section className="ks-question" id="problema">
          <span>El problema</span>
          <h2>¿Cómo encuentras una obra si todavía no sabes qué buscar?</h2>
          <p>
            En la portada puedes preguntar al asistente con tus propias palabras, elegir una
            pregunta sugerida o empezar a explorar por épocas.
          </p>
        </section>
        <Decision id="busqueda" label="Arquitectura" title="Buscar por imagen, por época o por lección">
          Para reconocer una obra, puedes recorrer el índice visual. Para situarla en el tiempo,
          puedes abrir la cronología. Y si vuelves a repasar un tema, el índice de lecciones
          te lleva directamente al contenido.
        </Decision>
        <AprendeArteMap />
        <AprendeArteCapture
          name="indice-visual"
          alt="Índice visual con entradas por obras, artistas, movimientos y técnicas"
          caption="Explora el arte · Entrar por un tema"
          path="/explora-el-arte"
        />
        <Decision id="ideacion" label="Recorrido" title="De Las Meninas al Barroco">
          En la línea del tiempo, la fecha y un comentario breve sitúan Las Meninas junto a otras
          obras del periodo. Así se pueden comparar de un vistazo antes de abrir la lección de
          Barroco y Rococó.
        </Decision>
        <div className="ks-pair">
          <AprendeArteCapture
            name="cronologia"
            alt="Atlas visual de la línea del tiempo con accesos a los periodos de la historia del arte"
            caption="Atlas visual · Elegir una época"
            path="/linea-del-tiempo"
          />{" "}
          <AprendeArteCapture
            name="recorrido-barroco"
            alt="Bloque Barroco y Rococó, con Las Meninas entre las obras destacadas y un enlace a la lección"
            caption="Barroco y Rococó · De Las Meninas a la lección"
            path="/linea-del-tiempo#barroco"
          />
        </div>
        <Decision id="diseno" label="Producto" title="¿Cómo cambia la lectura cuando preparas un examen?">
          Para preparar la PAU, agrupé las obras por familias. La guía de escultura reúne claves
          para reconocerlas y comentarlas. En Actualidad, cada noticia invita a explorar una obra o
          una exposición a partir de una pregunta y enlaza a las fuentes.
        </Decision>
        <div className="ks-pair">
          <AprendeArteCapture
            name="pau"
            alt="Guía de esculturas de Historia del Arte para preparar la PAU"
            caption="Preparación de la PAU · Guía de escultura"
            path="/esculturas-historia-del-arte-pau-2026"
          />{" "}
          <AprendeArteCapture
            name="actualidad"
            alt="Portada de Actualidad con las noticias recientes de arte, diseño y patrimonio"
            caption="Actualidad · Noticias y archivo editorial"
            path="/actualidad"
          />
        </div>
        <Decision
          id="codex"
          label="Proceso con IA"
          title="Del esquema a una página que podía probar"
        >
          Con Codex pude ensayar rutas, reorganizar los contenidos y revisar los componentes en el
          navegador. Yo elegía los temas, definía el enfoque editorial y decidía qué publicar. En
          octubre incorporé un archivo paginado a Actualidad. En noviembre revisé la cronología y
          ajusté las guías de arte romano y de los estilos posteriores al Barroco a partir de las
          búsquedas que veía en Search Console.
        </Decision>
        <AprendeArteTools />
        <Decision
          id="visibilidad"
          label="Visibilidad"
          title="De 14 a 363 clics al comparar dos periodos de 28 días"
        >
          Entre el primer mes y el periodo de octubre y noviembre, la posición media pasó de 16,4 a
          7,6. La web apareció en más búsquedas, aunque el porcentaje de impresiones que generaron
          un clic bajó del 2,3 % al 1,5 %. Los datos reflejan la evolución del dominio durante el
          trabajo sin aislar el efecto de cada cambio.
        </Decision>
        <AprendeArteSearchResults />
        <section className="ks-question" id="aportacion">
          <span>Aprendizaje</span>
          <h2>¿Qué cambia al publicar la siguiente guía?</h2>
          <p>
            Ahora, cuando incorporo una obra, puedo situarla en su época, enlazarla desde una guía y
            recuperarla en una noticia. Cada entrada abre otro recorrido por el archivo.
          </p>
          <a href="https://aprendehistoriadelarte.es/">Visitar Aprende Historia del Arte ↗</a>
        </section>
        <nav className="ks-panel ks-next" aria-label="Más proyectos">
          <a href="/proyectos">← Proyectos</a>
          <a href="/proyectos/blind-words">Blind Words →</a>
        </nav>
      </main>
      <SiteFooter variant="floating" />
    </>
  );
}
