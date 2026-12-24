import { ColumnGrip } from "@/components/ViewSettings";
import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter } from "@/components/SiteFooter";
import { TREINTA_MILILITROS_KINDLE_URL } from "@/data/treinta-mililitros";
import { absoluteAssetUrl } from "@/lib/seo";

const TITLE = "Treinta mililitros: el amor en 23 cafés | Srta Serifa";
const DESCRIPTION =
  "Treinta mililitros, de Núria López, reúne historias, recuerdos y conversaciones en torno al café. Descubre sus 23 preparaciones y compra la edición Kindle en Amazon.";
const COVER = "/covers/treinta-mililitros-amazon.png";
const COVER_ALT = "Portada de Treinta mililitros, de Núria López";
const PROLOGUE_EXCERPT = [
  "Hay cosas que hacemos sin saber por qué las hacemos. Tomar café es una de ellas.",
  "Enamorarnos, también.",
  "No me refiero a la explicación química —la cafeína, la dopamina, los receptores que se abren o se cierran según el caso—. Me refiero a la otra cosa: al porqué de este café concreto, preparado de esta manera, a esta hora, con ese gesto de quien lleva años haciéndolo y ya no sabe si lo disfruta o simplemente lo necesita.",
  "Se toman muchos cafés en una vida. Algunos son perfectos y uno lo sabe mientras los toma, cosa que rara vez ocurre. La mayoría son correctos. Algunos dejan un regusto amargo que no tiene que ver con el grado de tueste. Y hay uno —siempre hay uno— que no se puede recordar sin que algo en el cuerpo responda antes que la memoria.",
  "Con el amor, lo mismo.",
];

export const Route = createFileRoute("/publicaciones/treinta-mililitros")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "book" },
      { property: "og:url", content: "https://srtaserifa.es/publicaciones/treinta-mililitros" },
      { property: "og:image", content: absoluteAssetUrl(COVER) },
      { property: "og:image:alt", content: COVER_ALT },
      { property: "og:image:width", content: "1084" },
      { property: "og:image:height", content: "1658" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: absoluteAssetUrl(COVER) },
      { name: "twitter:image:alt", content: COVER_ALT },
    ],
    links: [{ rel: "canonical", href: "https://srtaserifa.es/publicaciones/treinta-mililitros" }],
  }),
  component: BookPage,
});

function BookPage() {
  return (
    <div className="editorial-page">
      <main className="reading-desk book-desk">
        <nav className="reading-index" aria-label="Autopublicaciones">
          <div className="reading-heading"><a href="/publicaciones">Autopublicaciones ↗</a></div>
          <a className="reading-item" href="/publicaciones/treinta-mililitros" aria-current="page">
            <img src={COVER} alt="" width="52" height="80" />
            <span>Treinta mililitros<small>Disponible en Kindle</small></span>
          </a>
          <div className="reading-item">
            <img src="/covers/disenar-con-inteligencia-artificial.png" alt="" width="52" height="80" />
            <span>Diseñar con inteligencia artificial<small>Próximamente</small></span>
          </div>
        </nav>
        <ColumnGrip initial={32} />
        <article className="book-page">
          <div className="book-copy">
            <nav className="book-breadcrumbs" aria-label="Migas de pan">
              <a href="/publicaciones">Publicaciones</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Treinta mililitros</span>
            </nav>
            <h1>Treinta mililitros</h1>
            <p className="editorial-lede">
              El amor en 23 preparaciones: un libro sobre el café, las historias que aparecen
              alrededor de una taza y las distintas formas de compartir el tiempo.
            </p>
            <div className="flex flex-wrap items-baseline gap-x-5">
              <a
                className="project-button"
                href={TREINTA_MILILITROS_KINDLE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Comprar ebook Kindle en Amazon <span aria-hidden="true">↗</span>
              </a>
              <a className="editorial-link" href="#muestra">
                Leer una muestra
                <span aria-hidden="true" className="ml-1">↓</span>
              </a>
            </div>
          </div>
          <div className="book-cover" aria-label="Portada de Treinta mililitros">
            <img
              src={COVER}
              alt={COVER_ALT}
              width="1084"
              height="1658"
            />
          </div>
          <div className="book-copy-secondary">
            <section className="editorial-prose">
              <h2 className="editorial-kicker">Sinopsis</h2>
              <p>
                Treinta mililitros reúne pequeñas escenas, recuerdos y conversaciones relacionadas con el
                café. Cada preparación abre una historia distinta: una forma de mirar lo cotidiano y
                de quedarse un momento más alrededor de la mesa.
              </p>
            </section>
            <section
              id="muestra"
              className="editorial-prose scroll-mt-24"
              aria-labelledby="muestra-titulo"
            >
              <h2 id="muestra-titulo" className="editorial-kicker">
                Muestra de lectura
              </h2>
              <p>
                <strong>Prólogo: Por qué tomamos lo que tomamos</strong>
              </p>
              {PROLOGUE_EXCERPT.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
            <div className="book-details">
              <p className="editorial-kicker">Datos de interés</p>
              <dl className="book-details-list">
                <div>
                  <dt>Autora</dt>
                  <dd>Núria López</dd>
                </div>
                <div>
                  <dt>Tipo</dt>
                  <dd>Ebook Kindle</dd>
                </div>
                <div>
                  <dt>Contenido</dt>
                  <dd>23 preparaciones</dd>
                </div>
              </dl>
            </div>
          </div>
        </article>
      </main>
      <SiteFooter variant="floating" />
    </div>
  );
}
