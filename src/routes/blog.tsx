import { NewsSignup } from "@/components/NewsSignup";
import { PostGrid, TopicFilters } from "@/components/PostGrid";
import { articleFilters, blogFilters } from "@/data/blogFilters";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { articles } from "@/data/articles";
import { absoluteAssetUrl, HOME_OG_IMAGE, SITE_URL } from "@/lib/seo";

const TITLE = "Blog de diseño, branding y producto digital | Srta Serifa";
const DESCRIPTION =
  "Artículos y criterio de Núria López, Head of Design, sobre estrategia de marca, sistemas, producto digital e inteligencia artificial aplicada.";
const BLOG_URL = `${SITE_URL}/blog`;
const AUTHOR_ID = `${SITE_URL}/sobre-mi#nuria-lopez`;
const BLOG_TOPICS = [
  "Estrategia de marca",
  "Sistemas de marca y producto",
  "IA, tecnología y criterio",
] as const;

const ARTICLES_PER_PAGE = 8;

export const Route = createFileRoute("/blog")({
  validateSearch: (search): { categoria?: string } => ({
    categoria: blogFilters.find(({ label }) => label === search.categoria)?.label,
  }),
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: BLOG_URL },
      { property: "og:image", content: absoluteAssetUrl(HOME_OG_IMAGE) },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: absoluteAssetUrl(HOME_OG_IMAGE) },
    ],
    links: [{ rel: "canonical", href: BLOG_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Blog",
              "@id": `${BLOG_URL}#blog`,
              name: "Blog de Srta Serifa",
              description: DESCRIPTION,
              url: BLOG_URL,
              inLanguage: "es-ES",
              author: { "@id": AUTHOR_ID },
              about: BLOG_TOPICS,
              blogPost: articles.map((article) => ({
                "@type": "BlogPosting",
                "@id": `${SITE_URL}/publicaciones/${article.slug}#article`,
                headline: article.title,
                url: `${SITE_URL}/publicaciones/${article.slug}`,
                datePublished: article.publishedAt,
                dateModified: article.updatedAt ?? article.publishedAt,
                author: { "@id": AUTHOR_ID },
              })),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
                { "@type": "ListItem", position: 2, name: "Blog", item: BLOG_URL },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: BlogIndexPage,
});

function BlogIndexPage() {
  const activeFilter = Route.useSearch().categoria ?? null;
  const navigate = Route.useNavigate();
  const setActiveFilter = (categoria: string | null) =>
    void navigate({ search: { categoria: categoria ?? undefined }, resetScroll: false, replace: true });
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const normalizedQuery = normalizeSearchText(searchQuery.trim());
  const searchTerms = normalizedQuery.split(/\s+/).filter(Boolean);
  const visibleArticles = articles.filter((article) => {
    const matchesFilter = activeFilter
      ? articleFilters[article.slug]?.includes(activeFilter)
      : true;
    const searchableContent = normalizeSearchText(
      [
        article.title,
        article.excerpt,
        article.category,
        article.keywords.join(" "),
        articleFilters[article.slug]?.join(" ") ?? "",
      ].join(" "),
    );
    const matchesSearch = searchTerms.every((term) => searchableContent.includes(term));

    return matchesFilter && matchesSearch;
  });
  const goToPage = (page: number) => {
    setCurrentPage(page);
    const results = document.getElementById("blog-results");
    results?.focus({ preventScroll: true });
    results?.scrollIntoView({ block: "start" });
  };
  const totalPages = Math.max(1, Math.ceil(visibleArticles.length / ARTICLES_PER_PAGE));
  const paginatedArticles = visibleArticles.slice(
    (currentPage - 1) * ARTICLES_PER_PAGE,
    currentPage * ARTICLES_PER_PAGE,
  );

  const resetArchive = () => {
    setSearchQuery("");
    setActiveFilter(null);
    setCurrentPage(1);
  };

  return (
    <div className="editorial-page blog-library">
      <main>
        <section className="editorial-hero posts-hero">
          <div>
            <nav className="book-breadcrumbs publications-breadcrumbs" aria-label="Migas de pan">
              <a href="/">Inicio</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Blog</span>
            </nav>
            <h1>Ideas para diseñar,<br /> pensar y construir.</h1>
          </div>
          <NewsSignup blog />
        </section>
        <section className="blog-catalog" aria-label="Archivo de artículos">
          <div className="blog-tools">
            <TopicFilters topic={activeFilter ?? ""} setTopic={value => {
              setActiveFilter(value || null);
              setCurrentPage(1);
            }} />
            <input type="search" placeholder="Buscar" aria-label="Buscar artículos"
              value={searchQuery} onChange={event => {
                setSearchQuery(event.target.value);
                setCurrentPage(1);
              }} />
          </div>
          <p id="blog-results" className="sr-only" tabIndex={-1}>Artículos, página {currentPage}</p>
          {paginatedArticles.length ? (
            <PostGrid heading="h2" selection={paginatedArticles} topic={activeFilter ?? ""} />
          ) : (
            <div className="blog-index-empty" role="status">
              <p className="editorial-kicker">Sin coincidencias</p>
              <h2>No hay artículos que encajen con esta búsqueda.</h2>
              <p>Prueba otra palabra o vuelve a consultar el archivo completo.</p>
              <button type="button" onClick={resetArchive}>
                Ver todos los artículos
              </button>
            </div>
          )}

          {visibleArticles.length >= ARTICLES_PER_PAGE ? (
            <nav className="blog-index-pagination" aria-label="Paginación de artículos">
              <button
                type="button"
                aria-label="Página anterior"
                disabled={currentPage === 1}
                onClick={() => goToPage(currentPage - 1)}
              >
                ←
              </button>
              {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
                <button
                  className={page === currentPage ? "is-active" : ""}
                  type="button"
                  aria-current={page === currentPage ? "page" : undefined}
                  key={page}
                  onClick={() => goToPage(page)}
                >
                  {String(page).padStart(2, "0")}
                </button>
              ))}
              <button
                type="button"
                aria-label="Página siguiente"
                disabled={currentPage === totalPages}
                onClick={() => goToPage(currentPage + 1)}
              >
                →
              </button>
            </nav>
          ) : null}
        </section>

        <section className="blog-index-authority" aria-labelledby="blog-index-guide-title">
          <div className="blog-index-guide-intro">
            <div>
              <p className="editorial-kicker">El criterio detrás del blog</p>
              <h2 id="blog-index-guide-title">
                Ideas nacidas de conectar marca, producto y tecnología en proyectos reales.
              </h2>
            </div>
            <div className="blog-index-guide-copy">
              <p>
                Soy Núria López, Head of Design en Apolo. Escribo desde la práctica de definir una
                dirección, convertirla en sistemas y acompañar a equipos que necesitan decidir qué
                merece ser diseñado y construido.
              </p>
              <div className="blog-index-guide-links">
                <a href="/rol">Conocer mi experiencia ↗</a>
                <a href="/servicios">Ver cómo lo aplico ↗</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter variant="floating" />
    </div>
  );
}

function normalizeSearchText(value: string) {
  return value
    .toLocaleLowerCase("es")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}
