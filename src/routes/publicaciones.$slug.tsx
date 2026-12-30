import { ColumnGrip } from "@/components/ViewSettings";
import { ArticleArt } from "@/components/ArticleArt";
import { PostGrid, topicColor } from "@/components/PostGrid";
import { articleFilters } from "@/data/blogFilters";
import portrait from "@/assets/portrait-nuria-drawing-small.jpg";
import { createFileRoute } from "@tanstack/react-router";
import { type ReactNode } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { articleBySlug, articles } from "@/data/articles";
import { absoluteAssetUrl } from "@/lib/seo";

const BASE_URL = "https://srtaserifa.es";
const AUTHOR_ID = `${BASE_URL}/sobre-mi#nuria-lopez`;
const PUBLISHER_ID = `${BASE_URL}/#organization`;

function renderInlineLinks(text: string): ReactNode[] {
  return text.split(/(\[[^\]]+\]\(\/[^)]+\))/g).map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\((\/[^)]+)\)$/);
    if (!match) return part;
    return (
      <a href={match[2]} key={`${match[2]}-${index}`}>
        {match[1]}
      </a>
    );
  });
}

export const Route = createFileRoute("/publicaciones/$slug")({
  validateSearch: (search): { categoria?: string } => ({
    categoria: typeof search.categoria === "string" ? search.categoria : undefined,
  }),
  head: ({ params }) => {
    const article = articleBySlug.get(params.slug);
    if (!article) return {};

    const articleUrl = `${BASE_URL}/publicaciones/${article.slug}`;
    const modifiedAt = article.updatedAt ?? article.publishedAt;

    return {
      meta: [
        { title: article.seoTitle },
        { name: "description", content: article.description },
        { name: "keywords", content: article.keywords.join(", ") },
        { property: "og:title", content: article.seoTitle },
        { property: "og:description", content: article.description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: articleUrl },
        { property: "og:locale", content: "es_ES" },
        {
          property: "og:image",
          content: absoluteAssetUrl(article.coverImage),
        },
        { property: "og:image:alt", content: article.coverAlt },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: absoluteAssetUrl(article.coverImage) },
        { name: "twitter:image:alt", content: article.coverAlt },
        { property: "article:published_time", content: `${article.publishedAt}T09:00:00+02:00` },
        { property: "article:modified_time", content: `${modifiedAt}T09:00:00+02:00` },
        { property: "article:author", content: "Núria López" },
        { property: "article:section", content: article.category },
        { name: "twitter:title", content: article.seoTitle },
        { name: "twitter:description", content: article.description },
      ],
      links: [{ rel: "canonical", href: articleUrl }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "BlogPosting",
                "@id": `${articleUrl}#article`,
                headline: article.title,
                description: article.description,
                inLanguage: "es-ES",
                datePublished: `${article.publishedAt}T09:00:00+02:00`,
                dateModified: `${modifiedAt}T09:00:00+02:00`,
                author: { "@id": AUTHOR_ID },
                publisher: { "@id": PUBLISHER_ID },
                mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl },
                about: article.keywords,
                keywords: article.keywords.join(", "),
                image: {
                  "@type": "ImageObject",
                  url: absoluteAssetUrl(article.coverImage),
                  caption: article.coverAlt,
                  width: article.slug === "design-tokens-que-son" ? 1254 : 1730,
                  height: article.slug === "design-tokens-que-son" ? 1254 : 909,
                },
                isPartOf: {
                  "@type": "Blog",
                  "@id": `${BASE_URL}/blog#blog`,
                  name: "Blog de Srta Serifa",
                  url: `${BASE_URL}/blog`,
                },
              },
              {
                "@type": "Person",
                "@id": AUTHOR_ID,
                name: "Núria López",
                alternateName: "Srtaserifa",
                url: `${BASE_URL}/sobre-mi`,
              },
              {
                "@type": "Organization",
                "@id": PUBLISHER_ID,
                name: "Srta Serifa",
                url: `${BASE_URL}/`,
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Inicio", item: BASE_URL },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "Blog",
                    item: `${BASE_URL}/blog`,
                  },
                  {
                    "@type": "ListItem",
                    position: 3,
                    name: article.title,
                    item: articleUrl,
                  },
                ],
              },
              {
                "@type": "FAQPage",
                mainEntity: article.faq.map((item) => ({
                  "@type": "Question",
                  name: item.question,
                  acceptedAnswer: { "@type": "Answer", text: item.answer },
                })),
              },
            ],
          }),
        },
      ],
    };
  },
  component: ArticlePage,
});

function ArticlePage() {
  const { slug } = Route.useParams();
  const { categoria } = Route.useSearch();
  const filters = articleFilters[slug] ?? [];
  const active = categoria && filters.includes(categoria) ? categoria : "";
  const color = topicColor(active || filters[0]);
  const blogUrl = active ? `/blog?categoria=${encodeURIComponent(active)}` : "/blog";
  const article = articleBySlug.get(slug);
  if (!article) return null;

  const relatedArticles = article.relatedSlugs
    .map((slug) => articleBySlug.get(slug))
    .filter((relatedArticle): relatedArticle is (typeof articles)[number] =>
      Boolean(relatedArticle),
    );

  return (
    <div className="editorial-page">
      <main>
        <div className="reading-desk">
          <nav className="reading-index" aria-label="Artículos del blog">
            <div className="reading-heading"><a href={blogUrl}>Blog ↗</a><span>{articles.length} artículos</span></div>
            {articles.map(item=>(
              <a className="reading-item" key={item.slug} href={`/publicaciones/${item.slug}`} aria-current={item.slug===slug?"page":undefined}>
                <ArticleArt article={item} color={topicColor(articleFilters[item.slug][0])}/>
                <span>{item.title}<small>{`${item.readingTime} de lectura`}</small></span>
              </a>
            ))}
          </nav>
          <ColumnGrip initial={32}/>
          <article className="article-page">
          <header className="article-hero">
            <div className="article-intro">
              <nav className="book-breadcrumbs article-breadcrumbs" aria-label="Migas de pan">
                <a href="/">Inicio</a>
                <span aria-hidden="true">/</span>
                <a href={blogUrl}>Blog</a>
              </nav>
              <div className="pick-meta">
                <span className={color}><i aria-hidden="true" />{article.category}</span>
                <time dateTime={article.publishedAt}>
                  {new Date(article.publishedAt).toLocaleDateString("es-ES", { dateStyle: "long", timeZone: "UTC" })}
                </time>
              </div>
              <h1>{article.title}</h1>
              <p className="article-excerpt">{article.excerpt}</p>
              <a className="pick-author" href="/sobre-mi"><img src={portrait} alt="" />Núria López · {article.readingTime}</a>
            </div>

            <ArticleArt article={article} color={color} />
          </header>

          <div className="article-layout">
            <div className="article-content">
              {article.sections.map((section) => (
                <section key={section.heading} className="article-section">
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{renderInlineLinks(paragraph)}</p>
                  ))}
                  {section.comparison ? (
                    <div
                      className="article-comparison-grid"
                      aria-label="Comparación de conceptos"
                    >
                      {section.comparison.map((item) => (
                        <div className="article-comparison-card" key={item.eyebrow}>
                          <p className="editorial-kicker">{item.eyebrow}</p>
                          <h3>{item.title}</h3>
                          <p>{item.description}</p>
                          <ul>
                            {item.points.map((point) => (
                              <li key={point}>{point}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </section>
              ))}
              <section className="article-faq" aria-labelledby="article-faq-title">
                <h2 id="article-faq-title" className="editorial-kicker">Preguntas frecuentes</h2>
                <div className="article-faq-list">
                  {article.faq.map((item) => (
                    <details className="article-faq-item" key={item.question}>
                      <summary>
                        <span>{item.question}</span>
                        <span className="unified-faq-icon" aria-hidden="true" />
                      </summary>
                      <p>{item.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            </div>
          </div>

          <section className="article-related" aria-labelledby="article-related-title">
            <p className="editorial-kicker">Seguir leyendo</p>
            <h2 id="article-related-title">Más sobre diseño, marca y sistemas</h2>
            <PostGrid selection={relatedArticles} topic="" />
            <a className="return-blog" href={blogUrl}>← Volver al blog</a>
          </section>
        </article>
        </div>
      </main>
      <SiteFooter variant="floating" />
    </div>
  );
}
