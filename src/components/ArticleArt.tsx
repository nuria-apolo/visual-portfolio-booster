import ink from "@/assets/inteligencia-artesanal.webp";
import tokensInk from "@/assets/design-tokens-tinta-v1.png";
import { articleBySlug, type articles } from "@/data/articles";

// Each position is a square in the two-column ink illustration sheet.
const drawings: Record<string, [number, string]> = {
  "posicionamiento-de-marca": [0, "Un ave blanca vuela en sentido contrario a cinco aves negras"],
  "que-es-inteligencia-artificial": [1, "Una lupa revela una huella dactilar en un punto de tinta"],
  "una-interfaz-tambien-es-branding": [2, "Un cursor dibuja una firma caligráfica"],
  "del-brand-system-al-design-system": [3, "Las líneas de un libro abierto se convierten en una escalera"],
  "una-marca-digital-necesita-reglas-no-aplicaciones": [4, "Líneas paralelas se curvan alrededor de un círculo negro"],
  "branding-y-producto-deberian-hablar-mas": [5, "Dos auriculares de teléfono unidos por un cable enredado"],
  "disenar-sistemas-no-pantallas": [6, "Los pliegues de una hoja de papel forman una fila de casas"],
  "que-cambia-la-ia-en-el-trabajo-de-diseno": [7, "Una pluma elige una hoja negra entre muchas hojas blancas"],
};

export function InkDrawing({ slug }: { slug: string }) {
  if (slug === "inteligencia-artesanal" || slug === "design-tokens-que-son") {
    const article = articleBySlug.get(slug)!;
    return <span role="img" aria-label={article.coverAlt} style={{
      backgroundImage: `url(${slug === "design-tokens-que-son" ? tokensInk : ink})`, backgroundSize: "contain", filter: "url(#article-ink)",
    }} />;
  }
  const drawing = drawings[slug];
  if (!drawing) return null;
  const [index, alt] = drawing;
  const backgroundPosition = `${(index % 2) * 100}% ${Math.floor(index / 2) * 100 / 3}%`;
  return <span role="img" aria-label={alt} style={{ backgroundPosition, filter: "url(#article-ink)" }} />;
}

export function ArticleArt({ article, color }: { article: typeof articles[number]; color?: string }) {
  const drawing = drawings[article.slug];
  if (!drawing && article.slug !== "inteligencia-artesanal" && article.slug !== "design-tokens-que-son") return <div className="pick-art"><img src={article.coverImage} alt={article.coverAlt} /></div>;
  return <div className={`article-art ${color}`}><InkDrawing slug={article.slug} /></div>;
}
