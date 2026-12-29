import { createFileRoute } from "@tanstack/react-router";
import { ArchiveGallery } from "@/components/ArchiveGallery";
import { CaseCover } from "@/components/CaseStory";
import { SiteFooter } from "@/components/SiteFooter";
import { absoluteAssetUrl } from "@/lib/seo";
import mark from "@/assets/protestad/0-protestad.jpg";
import cover from "@/assets/protestad/1-protestad.jpg";
import bottle from "@/assets/protestad/2-protestad.jpg";
import tag from "@/assets/protestad/3-protestad.jpg";
import unwrapped from "@/assets/protestad/4-protestad.jpg";
import poster from "@/assets/protestad/5-protestad.jpg";
import back from "@/assets/protestad/6-protestad.jpg";
import cross from "@/assets/protestad/7-protestad.jpg";
import cloth from "@/assets/protestad/8-protestad.jpg";
import animation from "@/assets/protestad/protestad.gif";

const title = "Protestad! · Packaging de vino | Srta Serifa";
const description = "Protestad! nace como crítica a la Ley Mordaza. Una botella vendada, una palabra tachada y un vino que invita a levantar la voz.";
const url = absoluteAssetUrl("/proyectos/protestad");
const image = absoluteAssetUrl(cover);

export const Route = createFileRoute("/proyectos/protestad")({
  head: () => ({
    meta: [
      { title }, { name: "description", content: description },
      { property: "og:title", content: title }, { property: "og:description", content: description },
      { property: "og:image", content: image }, { property: "og:url", content: url },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title }, { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({
      "@context": "https://schema.org", "@type": "VisualArtwork", name: "Protestad!",
      description, image, url, artform: "Packaging",
      creator: { "@id": absoluteAssetUrl("/sobre-mi#nuria-lopez") },
    }) }],
  }),
  component: Protestad,
});

const chapters = [
  {
    title: "De potestad a protesta",
    text: "Tachamos «Potestad» y, con una erre y una exclamación, la convertimos en una invitación a protestar. Debajo se lee «Levántate, habla y bebe».",
    photos: [
      { src: mark, size: [1500, 1060] as const, alt: "Potestad tachado sobre Protestad! y el lema Levántate, habla y bebe" },
      { src: bottle, size: [1500, 1060] as const, alt: "Botella de vino con etiqueta negra y tarjeta atada al cuello" },
    ],
  },
  {
    title: "Quitar la mordaza",
    text: "Para descubrir el vino hay que quitarle la venda. Debajo aparece una etiqueta negra con una cruz troquelada que deja ver el vidrio. La misma cruz, esta vez en blanco, vuelve a cerrar la boca de la botella.",
    photos: [
      { src: animation, size: [1500, 1060] as const, alt: "Animación de la botella de Protestad! al retirar la venda" },
      { src: cloth, size: [1500, 1060] as const, alt: "Mano que envuelve la botella en tela blanca" },
      { src: unwrapped, size: [1500, 1060] as const, alt: "La venda desenrollada al pie de la botella" },
      { src: cross, size: [1500, 1060] as const, alt: "Cruz troquelada en el papel negro que deja ver el vidrio" },
      { src: back, size: [1500, 1060] as const, alt: "Contraetiqueta y tarjeta de Protestad!" },
    ],
  },
  {
    title: "El vino suelta la lengua",
    text: "«El vino suelta la lengua, el vino calla silencios… El vino es la consagración de la libertad». El mensaje que cuelga del cuello de la botella se convierte en cartel.",
    photos: [
      { src: tag, size: [1500, 1060] as const, alt: "Botella tumbada con el manifiesto impreso en la tarjeta" },
      { src: poster, size: [1500, 1060] as const, alt: "Cartel con el manifiesto de Protestad!" },
    ],
  },
];

function Protestad() {
  return (
    <>
      <main className="ks-story protestad">
        <CaseCover title="Protestad!" image={cover}
          alt="Botella de Protestad! envuelta en una venda blanca con hilo rojo"
          summary="Protestad (que no potestad) nace como crítica a la Ley Mordaza. ¿Y qué mejor manera de hablar de libertad de expresión que con un vino que nos suelta la lengua?&#10;&#10;Aquí poco importan el año de la cosecha o la variedad de la uva. Lo que nos interesa es esa potestad que nos da el vino para desinhibirnos, protestar y exigir."
          facts={[["Publicado en Domestika", "2015"], ["Proyecto", "Vino tinto"], ["Diseño", "Identidad y packaging"]]}
          action={["Ver el packaging ↓", "#galeria"]} />
        <ArchiveGallery chapters={chapters} />
        <nav className="ks-panel ks-next" aria-label="Más proyectos">
          <a href="/proyectos#archivo">← Volver al archivo</a>
          <a href="/proyectos/albarizo">Albarizo →</a>
        </nav>
      </main>
      <SiteFooter variant="floating" />
    </>
  );
}
