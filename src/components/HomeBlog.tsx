import { InkDrawing } from "./ArticleArt";
import { topicColor } from "./PostGrid";
import { Link } from "@tanstack/react-router";
import { articleFilters, blogFilters } from "@/data/blogFilters";

const folders = blogFilters
  .filter(({ tone }) => tone !== "brand" && tone !== "direction")
  .map(({ label }) => ({
    label,
    slugs: Object.keys(articleFilters).filter((slug) => articleFilters[slug].includes(label)),
  }));

export function HomeBlog() {
  return (
    <section id="blog-home" className="home-blog" aria-labelledby="home-blog-title">
      <header>
        <Link to="/blog">BLOG</Link>
        <h2 id="home-blog-title">Ideas para diseñar,<br /> pensar y construir.</h2>
      </header>
      <div className="blog-folders">
        {folders.map(({ label, slugs }) => (
          <Link key={label} to="/blog" search={{ categoria: label }}>
            <span className="blog-folder">
              {slugs.slice(0, 3).map((slug) => (
                <span key={slug} aria-hidden="true" className={`article-art ${topicColor(label)}`}>
                  <InkDrawing slug={slug} />
                </span>
              ))}
              <span className="folder-count">{slugs.length} {slugs.length === 1 ? "artículo" : "artículos"}</span>
            </span>
            <span className="folder-label"><i aria-hidden="true" className={topicColor(label)} />{label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
