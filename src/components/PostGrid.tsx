import { ArticleArt } from "./ArticleArt";
import { articleFilters } from "@/data/blogFilters";
import portraitNuria from "@/assets/portrait-nuria-drawing-small.jpg";
import noteMark from "@/assets/note-mark.png";
import { expertiseTags } from "@/data/expertise";
import type { articles } from "@/data/articles";
const postDate = new Intl.DateTimeFormat("es-ES", { dateStyle: "medium", timeZone: "UTC" });

export function NoteSignup() {
  return (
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
  );
}

const topics = expertiseTags.map(tag => tag.label === "Sistemas" ? { ...tag, color: "bg-[#858589]" } : tag);

export function TopicFilters({ topic, setTopic }: { topic: string; setTopic: (value: string) => void }) {
  return (
    <div className="posts-filters" role="group" aria-label="Filtrar artículos por tema">
      {topics.map(({label, color}) => (
        <button type="button" key={label} aria-pressed={topic === label}
          onClick={() => setTopic(topic === label ? "" : label)}>
          <span aria-hidden="true" className={color} />{label}
        </button>
      ))}
    </div>
  );
}

export function topicColor(label: string) {
  return topics.find(tag => tag.label === label)?.color;
}

export function PostGrid({ selection, topic, tinted = false, heading: Heading = "h3" }: {
  selection: typeof articles;
  topic: string;
  tinted?: boolean;
  heading?: "h2" | "h3";
}) {
  return (
    <div className="posts-results" aria-live="polite">
      {selection.map((article) => {
        const label = topic || articleFilters[article.slug]?.[0];
        const color = topicColor(label);
        const query = topic && tinted ? `?categoria=${encodeURIComponent(topic)}` : "";
        return (
          <a className="post-pick" key={article.slug} href={`/publicaciones/${article.slug}${query}`}>
            {tinted ? <ArticleArt article={article} color={color} /> : (
              <div className="pick-art" style={{ backgroundImage: `url("${article.coverImage}")` }}>
                <img src={article.coverImage} alt={article.coverAlt} loading="lazy" />
              </div>
            )}
            <div className="pick-text">
              <div className="pick-meta">
                <span><i className={color} />{article.category}</span>
                <time dateTime={article.publishedAt}>{postDate.format(new Date(article.publishedAt))}</time>
              </div>
              <Heading className="pick-title">{article.title}</Heading>
              <div className="pick-author"><img src={portraitNuria} alt="" /> Núria López · {article.readingTime}</div>
            </div>
          </a>
        );
      })}
    </div>
  );
}
