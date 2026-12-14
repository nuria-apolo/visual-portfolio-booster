import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter } from "@/components/SiteFooter";
import { TREINTA_MILILITROS_KINDLE_URL } from "@/data/treinta-mililitros";
import { absoluteAssetUrl, HOME_OG_IMAGE } from "@/lib/seo";

const TITLE = "30 mililitros — Núria López · Srta Serifa";
const DESCRIPTION = "30 mililitros, una publicación de Núria López bajo el sello Srta Serifa.";

export const Route = createFileRoute("/publicaciones/treinta-mililitros")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "book" },
      { property: "og:url", content: "https://srtaserifa.es/publicaciones/treinta-mililitros" },
      { property: "og:image", content: absoluteAssetUrl(HOME_OG_IMAGE) },
    ],
    links: [{ rel: "canonical", href: "https://srtaserifa.es/publicaciones/treinta-mililitros" }],
  }),
  component: BookPage,
});

function BookPage() {
  return (
    <div className="editorial-page">
      <header className="editorial-header">
        <a
          href="/publicaciones"
          className="book-close-button"
          aria-label="Cerrar ficha y volver a Publicaciones"
        >
          <span aria-hidden="true">×</span>
        </a>
      </header>
      <main>
        <article className="book-page">
          <div className="book-copy">
            <nav className="book-breadcrumbs" aria-label="Migas de pan">
              <a href="/publicaciones">Publicaciones</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">30 mililitros</span>
            </nav>
            <h1>30 mililitros</h1>
            <p className="editorial-lede">
              El amor en 23 preparaciones: un libro sobre el café, las historias que aparecen
              alrededor de una taza y las distintas formas de compartir el tiempo.
            </p>
            <a
              className="project-button"
              href={TREINTA_MILILITROS_KINDLE_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Comprar ebook Kindle en Amazon <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="book-cover" aria-label="Portada de Treinta mililitros">
            <img
              src="/covers/treinta-mililitros-amazon.png"
              alt="Portada de Treinta mililitros, de Núria López"
              width="1084"
              height="1658"
            />
          </div>
          <div className="book-copy-secondary">
            <section className="editorial-prose">
              <h2 className="editorial-kicker">Sinopsis</h2>
              <p>
                30 mililitros reúne pequeñas escenas, recuerdos y conversaciones relacionadas con el
                café. Cada preparación abre una historia distinta: una forma de mirar lo cotidiano y
                de quedarse un momento más alrededor de la mesa.
              </p>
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
