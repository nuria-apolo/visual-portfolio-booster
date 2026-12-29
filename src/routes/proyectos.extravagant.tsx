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
const description = "Identidad visual para Extravagant, marca de ropa vegana hecha a mano con algodón de Lebrija. Tipografía a medida, campaña de Aura, packaging y tienda digital.";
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
    title: "Tierra, Ligereza y Algodón",
    text: "Diseñamos una tipografía contundente a medida y la acompañamos con otra de máquina de escribir. Para el color miramos al origen de las prendas. Llamamos a los tres tonos Tierra, Ligereza y Algodón.",
    photos: [
      { src: tags, size: [1920, 1080] as const, alt: "Etiquetas en negro y crudo con la X y el nombre" },
      { src: shirt, size: [1920, 1080] as const, alt: "Camisa clara con etiqueta colgante" },
      { src: cards, size: [1920, 1080] as const, alt: "Anverso y reverso de las tarjetas" },
      { src: stationery, size: [1920, 1080] as const, alt: "Papel de carta y tarjeta de colección" },
      { src: palette, size: [1920, 1080] as const, alt: "Tierra, Ligereza y Algodón sobre un campo de algodón" },
    ],
  },
  {
    title: "Las mujeres de Aura",
    text: "La ropa es unisex. Para la campaña de Aura quisimos dar protagonismo a las mujeres que suelen quedar fuera de los escaparates de moda. En el catálogo, la X del logotipo se amplía hasta ocupar una página y se superpone a los retratos.",
    photos: [
      { src: books, size: [1920, 1080] as const, alt: "Catálogos abiertos de la colección Aura" },
      { src: posters, size: [1920, 1080] as const, alt: "Carteles de Aura con pantalón terracota" },
      { src: campaign, size: [1920, 1080] as const, alt: "Serie de tres carteles de moda" },
      { src: mural, size: [1920, 1080] as const, alt: "Mural de Extravagant sobre fachada de ladrillo" },
      { src: sign, size: [1920, 1080] as const, alt: "Rótulo de la tienda" },
    ],
  },
  {
    title: "El nombre como estampado",
    text: "Nos guardamos la extravagancia para la caja. Repetimos el nombre hasta convertirlo en un estampado que se corta en los bordes. En la bolsa de tela basta con una sola línea.",
    photos: [
      { src: boxes, size: [1920, 1080] as const, alt: "Cajas con trama tipográfica y talla" },
      { src: pattern, size: [1920, 1080] as const, alt: "Trama tipográfica en tonos tierra" },
      { src: bag, size: [1920, 1080] as const, alt: "Bolsa de tela sobre terrazo" },
    ],
  },
  {
    title: "Clothes for you",
    text: "Con el lema «Clothes for you» nos dirigimos a un público internacional. En la tienda, los retratos a pantalla completa se alternan con imágenes más pequeñas que dejan sitio a los detalles de cada prenda.",
    photos: [
      { src: mobile, size: [1920, 1080] as const, alt: "Tres pantallas de la tienda móvil" },
      { src: tablet, size: [1920, 1080] as const, alt: "Catálogo y producto en tableta" },
    ],
  },
];

function Extravagant() {
  return (
    <>
      <main className="ks-story extravagant">
        <CaseCover title="Extravagant" image={cover}
          alt="Retrato de cinco mujeres con el logotipo de Extravagant en blanco"
          summary="¿Y si lo extravagante fuera vestir de un solo color, con ropa ligera y sin logos a la vista? ¿Y si, además, buscas una talla grande? Jugamos con esa ironía para dar identidad a Extravagant, una marca de ropa vegana confeccionada a mano con algodón de Lebrija, en el Bajo Guadalquivir sevillano."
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
