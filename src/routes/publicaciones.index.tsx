import { useState } from "react";
import { articleFilters } from "@/data/blogFilters";
import { createFileRoute } from "@tanstack/react-router";
import portraitNuria from "@/assets/portrait-nuria-drawing-small.jpg";
import noteMark from "@/assets/note-mark.png";
import { expertiseTags } from "@/data/expertise";
import { SiteFooter } from "@/components/SiteFooter";
import { articleBySlug, articles } from "@/data/articles";
import { TREINTA_MILILITROS_KINDLE_URL } from "@/data/treinta-mililitros";
import { absoluteAssetUrl, HOME_OG_IMAGE } from "@/lib/seo";

const TITLE = "Publicaciones de diseño, marca y producto digital";
const DESCRIPTION =
  "Libros, notas y ensayos de Núria López sobre diseño, estrategia, sistemas de marca, producto digital, dirección creativa, tecnología e inteligencia artificial.";

const notePosts = [
  {
    issue: "#27",
    title: "La vida no cabe en un briefing",
    subtitle: "Sobre cerrar una temporada sin convertir la vida en otro proyecto",
    date: "3 dic 2026",
    dateTime: "2026-12-03",
    href: "https://srtaserifa.substack.com/p/27-la-vida-no-cabe-en-un-briefing",
  },
  {
    issue: "#26",
    title: "Lo que no quiero automatizar",
    subtitle: "Sobre eficiencia, tecnología y las cosas que quiero seguir haciendo despacio",
    date: "23 nov 2026",
    dateTime: "2026-11-23",
    href: "https://srtaserifa.substack.com/p/26-lo-que-no-quiero-automatizar",
  },
  {
    issue: "#25",
    title: "Diseñar lejos del centro",
    subtitle: "Sobre periferia, acento y todo lo que se ve mejor desde fuera",
    date: "12 nov 2026",
    dateTime: "2026-11-12",
    href: "https://srtaserifa.substack.com/p/25-disenar-lejos-del-centro",
  },
] as const;

const highlights = [
  "que-cambia-la-ia-en-el-trabajo-de-diseno",
  "del-brand-system-al-design-system",
  "posicionamiento-de-marca",
].map(slug => articleBySlug.get(slug)!);

const rankedArticles = [...highlights, ...articles.filter(article => !highlights.includes(article))];
const postDate = new Intl.DateTimeFormat("es-ES", { dateStyle: "medium", timeZone: "UTC" });

export const Route = createFileRoute("/publicaciones/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://srtaserifa.es/publicaciones" },
      { property: "og:image", content: absoluteAssetUrl(HOME_OG_IMAGE) },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "https://srtaserifa.es/publicaciones" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": "https://srtaserifa.es/publicaciones#collection",
          name: TITLE,
          description: DESCRIPTION,
          url: "https://srtaserifa.es/publicaciones",
          inLanguage: "es-ES",
          mainEntity: {
            "@type": "ItemList",
            itemListElement: highlights.map((article, index) => ({
              "@type": "ListItem",
              position: index + 1,
              url: `https://srtaserifa.es/publicaciones/${article.slug}`,
              name: article.title,
            })),
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Inicio", item: "https://srtaserifa.es/" },
            {
              "@type": "ListItem",
              position: 2,
              name: "Publicaciones",
              item: "https://srtaserifa.es/publicaciones",
            },
          ],
        }),
      },
    ],
  }),
  component: PublicationsPage,
});

function PublicationsPage() {
  const [topic, setTopic] = useState("");
  const selection = topic
    ? rankedArticles.filter(article => articleFilters[article.slug]?.includes(topic)).slice(0, 3)
    : highlights;

  return (
    <div className="editorial-page">
      <main>
        <section className="editorial-hero posts-hero">
          <div>
            <nav className="book-breadcrumbs publications-breadcrumbs" aria-label="Migas de pan">
              <a href="/">Inicio</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Publicaciones</span>
            </nav>
            <h1>Lo que escribo y comparto.</h1>
            <p className="publication-hero-body">
              Escribo sobre diseño, marca, producto digital, tecnología y los sistemas que aparecen
              cuando todo empieza a mezclarse.
            </p>
          </div>
          <aside className="posts-signup" aria-label="Suscripción a Note©">
            <div className="posts-signature">
              <img src={portraitNuria} alt="" />
              <img src={noteMark} alt="" />
              <span>Note©</span>
            </div>
            <p>¿Te envío mis próximas notas sobre diseño y tecnología?</p>
            <form action="https://srtaserifa.substack.com/subscribe" method="get" target="_blank" rel="noreferrer">
              <input type="email" name="email" autoComplete="email" required
                placeholder="Tu correo electrónico" aria-label="Tu correo electrónico" aria-describedby="note-confirm" />
              <button type="submit">Suscribirme <span aria-hidden="true">↗</span></button>
            </form>
            <small id="note-confirm">Confirma tu suscripción en Substack.</small>
          </aside>
        </section>
        <section className="publication-layout posts-library" aria-label="Publicaciones y Note©">
          <div className="publication-books">
            <p className="editorial-kicker publication-section-kicker">Mis publicaciones</p>
            <div className="publication-grid">
              <article className="publication-card">
                <a href="/publicaciones/treinta-mililitros" className="publication-card-cover-link">
                  <span className="publication-book-shell">
                    <span className="publication-book-pages" aria-hidden="true" />
                    <span className="publication-book-cover">
                      <img
                        src="/covers/treinta-mililitros-amazon.png"
                        alt="Portada de Treinta mililitros, de Núria López"
                        className="publication-card-cover"
                      />
                    </span>
                  </span>
                </a>
                <a className="book-action" href={TREINTA_MILILITROS_KINDLE_URL} target="_blank" rel="noreferrer">Comprar en Kindle ↗</a>
              </article>

              <article className="publication-card">
                <div className="publication-card-cover-link">
                  <span className="publication-book-shell">
                    <span className="publication-book-pages" aria-hidden="true" />
                    <span className="publication-book-cover">
                      <img
                        src="/covers/disenar-con-inteligencia-artificial.png"
                        alt="Portada de Diseñar con inteligencia artificial, de Núria López"
                        className="publication-card-cover"
                      />
                    </span>
                  </span>
                </div>
                <span className="book-action">Próximamente</span>
              </article>
            </div>
          </div>

          <aside className="note-panel" aria-labelledby="note-panel-title">
            <header className="note-panel-header">
              <img className="note-panel-mark" src={noteMark} alt="" aria-hidden="true" />
              <div>
                <h2 id="note-panel-title">Note©</h2>
              </div>
              <a
                href="https://srtaserifa.substack.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Abrir Note©"
              >
                ↗
              </a>
            </header>
            <p className="note-panel-intro">
              Note© es mi cuaderno abierto. Un espacio para pensar en voz alta. Un lugar donde el
              diseño se escribe y se piensa. Porque escribir también es diseñar: ordenar el
              pensamiento, traducir lo invisible, dar forma a lo que aún no existe.
            </p>
            <div className="latest-notes">
              <p className="note-panel-kicker publication-notes-kicker">Últimas notas</p>
              <div className="note-panel-list">
                {notePosts.map((post) => (
                  <a
                    key={post.title}
                    href={post.href}
                    target="_blank"
                    rel="noreferrer"
                    className="note-panel-row"
                  >
                    <span>{post.issue}</span>
                    <span className="note-panel-row-copy">
                      <strong>{post.title}</strong>
                      <small>{post.subtitle}</small>
                    </span>
                    <time className="note-panel-date" dateTime={post.dateTime}>
                      {post.date}
                    </time>
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </section>
        <section className="posts-picks" aria-labelledby="publication-topics-title">
          <header>
            <h2 id="publication-topics-title">Escribo sobre</h2>
            <a href="/blog">Ver todo el blog ↗</a>
          </header>
          <div className="posts-filters" role="group" aria-label="Filtrar artículos destacados por tema">
            {expertiseTags.map(({label, color}) => (
              <button type="button" key={label} aria-pressed={topic === label}
                onClick={() => setTopic(topic === label ? "" : label)}>
                <span aria-hidden="true" className={color} />{label}
              </button>
            ))}
          </div>
          <div className="posts-results" aria-live="polite">
            {selection.map((article, index) => (
              <a className="post-pick" key={article.slug} href={`/publicaciones/${article.slug}`}>
                <div className="pick-art">
                  <img src={article.coverImage} alt={article.coverAlt} loading="lazy" />
                </div>
                <div className="pick-text">
                  <div className="pick-meta">
                    <span><i className={expertiseTags.find(tag => tag.label === (topic || articleFilters[article.slug]?.[0]))?.color} />{article.category}</span>
                    <time dateTime={article.publishedAt}>{postDate.format(new Date(article.publishedAt))}</time>
                  </div>
                  <h3>{article.title}</h3>
                  {index === 0 && <p>{article.excerpt}</p>}
                  <div className="pick-author"><img src={portraitNuria} alt="" /> Núria López · {article.readingTime}</div>
                  <small>{articleFilters[article.slug]?.map(label => `{\u00a0${label}\u00a0}`).join(" ")}</small>
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter variant="floating" />
    </div>
  );
}
