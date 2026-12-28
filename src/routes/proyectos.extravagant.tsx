import { createFileRoute } from "@tanstack/react-router";
import { ArchiveGallery } from "@/components/ArchiveGallery";
import { CaseCover } from "@/components/CaseStory";
import { SiteFooter } from "@/components/SiteFooter";
import { absoluteAssetUrl } from "@/lib/seo";
import posters from "@/assets/extravagant/00.webp";
import stationery from "@/assets/extravagant/01.webp";
import cover from "@/assets/extravagant/02.webp";
import cards from "@/assets/extravagant/03.webp";
import shirt from "@/assets/extravagant/04.webp";
import mural from "@/assets/extravagant/05.webp";
import campaign from "@/assets/extravagant/06.webp";
import tablet from "@/assets/extravagant/07.webp";
import pattern from "@/assets/extravagant/08.webp";
import sign from "@/assets/extravagant/09.webp";
import tags from "@/assets/extravagant/10.webp";
import books from "@/assets/extravagant/11.webp";
import bag from "@/assets/extravagant/12.webp";
import boxes from "@/assets/extravagant/13.webp";
import mobile from "@/assets/extravagant/14.webp";
import palette from "@/assets/extravagant/15.webp";

const title = "Extravagant · Identidad visual de moda | Srta Serifa";
const description = "Identidad visual de Extravagant. La X del logotipo recorre las etiquetas, el packaging, el catálogo y la tienda digital de la colección Aura.";
const url = absoluteAssetUrl("/proyectos/extravagant");
const image = absoluteAssetUrl(cover);

export const Route = createFileRoute("/proyectos/extravagant")({
  head: () => ({
    meta: [
      { title }, { name: "description", content: description },
      { property: "og:title", content: title }, { property: "og:description", content: description },
      { property: "og:image", content: image }, { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title }, { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({
      "@context": "https://schema.org", "@type": "VisualArtwork", name: "Extravagant",
      description, image, url, artform: "Identidad visual",
      creator: { "@id": absoluteAssetUrl("/sobre-mi#nuria-lopez") },
    }) }],
  }),
  component: Extravagant,
});

const chapters = [
  {
    title: "La X de Extravagant",
    text: "Alargué el centro de la X hasta separar sus dos mitades. Así podía sacar la letra del nombre y usarla como firma en una etiqueta. En las tarjetas, en cambio, dejé el nombre completo.",
    photos: [
      { src: tags, alt: "Etiquetas en negro y crudo con la X y el nombre" },
      { src: shirt, alt: "Camisa clara con etiqueta colgante" },
      { src: cards, alt: "Anverso y reverso de las tarjetas" },
      { src: stationery, alt: "Papel de carta y tarjeta de colección" },
      { src: palette, alt: "Tierra, Ligereza y Algodón sobre un campo de algodón" },
    ],
  },
  {
    title: "Aura, en papel y en la calle",
    text: "En el catálogo, la X ocupa una página entera y se superpone a los retratos. En los carteles la reduje a una esquina para dejar que se viera la caída de la tela.",
    photos: [
      { src: books, alt: "Catálogos abiertos de la colección Aura" },
      { src: posters, alt: "Carteles de Aura con pantalón terracota" },
      { src: campaign, alt: "Serie de tres carteles de moda" },
      { src: mural, alt: "Mural de Extravagant sobre fachada de ladrillo" },
      { src: sign, alt: "Rótulo de la tienda" },
    ],
  },
  {
    title: "El nombre como estampado",
    text: "Repetí el nombre en varias líneas y lo corté en los bordes de la caja. En la bolsa de tela lo dejé aparecer una sola vez, centrado entre las costuras.",
    photos: [
      { src: boxes, alt: "Cajas con trama tipográfica y talla" },
      { src: pattern, alt: "Trama tipográfica en tonos tierra" },
      { src: bag, alt: "Bolsa de tela sobre terrazo" },
    ],
  },
  {
    title: "La tienda digital",
    text: "En la pantalla del móvil alterné retratos a todo el ancho con fotografías más pequeñas. En esos márgenes vuelve a aparecer la X, rodeada por el nombre de la marca.",
    photos: [
      { src: mobile, alt: "Tres pantallas de la tienda móvil" },
      { src: tablet, alt: "Catálogo y producto en tableta" },
    ],
  },
];

function Extravagant() {
  return (
    <>
      <main className="ks-story extravagant">
        <CaseCover title="Extravagant" image={cover}
          alt="Retrato de cinco mujeres con el logotipo de Extravagant en blanco"
          summary="¿Cuánto puede estirarse una X sin dejar de leerse? Esa letra fue el punto de partida para diseñar la identidad de Extravagant, desde la etiqueta de una camisa hasta el rótulo de la tienda."
          facts={[["Marca", "Extravagant"], ["Año", "2020"], ["Mi rol", "Identidad visual"]]}
          action={["Ver la colección ↓", "#galeria"]} />
        <ArchiveGallery chapters={chapters} />
        <nav className="ks-panel ks-next" aria-label="Más proyectos">
          <a href="/proyectos#archivo">← Volver al archivo</a>
          <a href="/proyectos/divina-comedia">Divina comedia →</a>
        </nav>
      </main>
      <SiteFooter variant="floating" />
    </>
  );
}
