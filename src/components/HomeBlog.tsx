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
                <img key={slug} alt="" loading="lazy" src={`/blog-miniaturas/${slug}.webp`} />
              ))}
              <span>{slugs.length} {slugs.length === 1 ? "artículo" : "artículos"}</span>
            </span>
            {label}
          </Link>
        ))}
      </div>
    </section>
  );
}
