import { createFileRoute } from "@tanstack/react-router";
import { ArchiveGallery } from "@/components/ArchiveGallery";
import { CaseCover } from "@/components/CaseStory";
import { SiteFooter } from "@/components/SiteFooter";
import { absoluteAssetUrl } from "@/lib/seo";
import shop from "@/assets/dulces-conventos/0.webp";
import logo from "@/assets/dulces-conventos/1.webp";
import stamp from "@/assets/dulces-conventos/2.webp";
import cards from "@/assets/dulces-conventos/3.webp";
import menu from "@/assets/dulces-conventos/4.webp";
import bags from "@/assets/dulces-conventos/5.webp";
import kraft from "@/assets/dulces-conventos/6.webp";
import letter from "@/assets/dulces-conventos/7.webp";
import figs from "@/assets/dulces-conventos/8.webp";
import boxes from "@/assets/dulces-conventos/9.webp";
import wrap from "@/assets/dulces-conventos/10.webp";
import bottle from "@/assets/dulces-conventos/11.webp";
import shopping from "@/assets/dulces-conventos/12.webp";

const title = "Dulces Conventos · Identidad y packaging | Srta Serifa";
const description = "De la boca al cielo. Identidad y packaging para seis productos de repostería conventual de Cádiz, en el taller de Pati Núñez.";
const url = absoluteAssetUrl("/proyectos/dulces-conventos");
const image = absoluteAssetUrl(bags);

export const Route = createFileRoute("/proyectos/dulces-conventos")({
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
      "@context": "https://schema.org", "@type": "VisualArtwork", name: "Dulces Conventos",
      description, image, url, artform: "Packaging",
      creator: { "@id": absoluteAssetUrl("/sobre-mi#nuria-lopez") },
    }) }],
  }),
  component: DulcesConventos,
});

const chapters = [
  {
    title: "De la boca al cielo",
    text: "¿Qué hace falta para subir al cielo? Un par de alas. Las dibujamos de un solo trazo cada una y las pusimos sobre el nombre. En el papel de envolver las repetimos del derecho y del revés.",
    photos: [
      { src: logo, size: [1800, 1200] as const, alt: "Alas y logotipo de Dulces Conventos en golpe seco" },
      { src: cards, size: [1920, 1440] as const, alt: "Tarjetas blancas con el lema De la boca al cielo" },
      { src: stamp, size: [1920, 1440] as const, alt: "Sello ovalado en tinta amarilla con la invitación Por el amor de Dios, pruébanos" },
      { src: wrap, size: [1920, 1920] as const, alt: "Papel de envolver con las alas, el nombre y el lema" },
    ],
  },
  {
    title: "Seis tentaciones",
    text: "Reservamos el color para el nombre de cada producto y su precinto. Así, incluso con la bolsa cerrada, el amarillo delata a los roscos de limón y el azul a los huesos de santos. En la etiqueta, bajo la ilustración, se lee qué convento los elabora y dónde está.",
    photos: [
      { src: menu, size: [1920, 1200] as const, alt: "Tarjetón con las seis variedades y sus ilustraciones al estilo de un grabado" },
      { src: bottle, size: [1920, 1440] as const, alt: "Botella de rompope de Dulces Conventos en un estuche de madera abierto" },
      { src: letter, size: [1920, 2409] as const, alt: "Botellas de rompope junto a una tarjeta firmada por sor María Isabel" },
      { src: boxes, size: [1305, 839] as const, alt: "Cajas de bolitas de coco y huesos de santos" },
      { src: figs, size: [1000, 667] as const, alt: "Tarros de higos al licor con precinto rosa e higos en la tapa" },
    ],
  },
  {
    title: "Por el amor de Dios, pruébanos",
    text: "En las bolsas pedimos por favor que nos prueben. Y por si a alguien le entra un remordimiento al cruzar la puerta, en la fachada le recordamos que el cielo puede esperar.",
    photos: [
      { src: shop, size: [1920, 1440] as const, alt: "Fachada verde de Dulces Conventos con toldo rosa" },
      { src: kraft, size: [1231, 860] as const, alt: "Bolsas de papel kraft con el mensaje impreso en blanco" },
      { src: shopping, size: [1920, 1280] as const, alt: "Dos caras de la bolsa blanca con la marca y la frase Por el amor de Dios, pruébanos" },
    ],
  },
];

function DulcesConventos() {
  return (
    <>
      <main className="ks-story dulces-conventos">
        <CaseCover title="Dulces Conventos" image={bags}
          alt="Bolsas de roscos de limón y huesos de santos con sus precintos"
          summary="Dulces Conventos nace de un workshop de Pati Núñez. El reto era diseñar la identidad y el packaging para cinco conventos de clausura de Cádiz que se asociaban para vender sus productos bajo una misma marca.&#10;&#10;Ahí todo es gloria bendita. Literalmente, porque los dulces están hechos por «manos santas» para el disfrute del paladar. Delicatessen que rozan lo pecaminoso, pero hasta un límite admitido por toda religión."
          facts={[["Fecha", "Mayo de 2019"], ["Diseño", "Identidad y packaging"], ["Autoría", "Nuria"]]}
          action={["Ver el packaging ↓", "#galeria"]} />
        <ArchiveGallery chapters={chapters} />
        <nav className="ks-panel ks-next" aria-label="Más proyectos">
          <a href="/proyectos#archivo">← Volver al archivo</a>
          <a href="/proyectos/protestad">Protestad! →</a>
        </nav>
      </main>
      <SiteFooter variant="floating" />
    </>
  );
}
