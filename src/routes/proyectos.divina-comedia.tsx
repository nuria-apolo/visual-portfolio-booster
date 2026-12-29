import { createFileRoute } from "@tanstack/react-router";
import { ArchiveGallery } from "@/components/ArchiveGallery";
import { CaseCover } from "@/components/CaseStory";
import { SiteFooter } from "@/components/SiteFooter";
import { absoluteAssetUrl } from "@/lib/seo";
import cover from "@/assets/divina-comedia/infierno.webp";
import original from "@/assets/divina-comedia/1.webp";
import fork from "@/assets/divina-comedia/2.webp";
import paradise from "@/assets/divina-comedia/3.webp";
import sky from "@/assets/divina-comedia/4.webp";
import back from "@/assets/divina-comedia/5.webp";
import purgatory from "@/assets/divina-comedia/6.webp";
import visa from "@/assets/divina-comedia/7.webp";
import collection from "@/assets/divina-comedia/8.webp";
import spines from "@/assets/divina-comedia/9.webp";
import symbols from "@/assets/divina-comedia/simbolos.webp";

const title = "Divina comedia · Diseño de cubiertas | Srta Serifa";
const description = "Tres cubiertas para la Divina comedia de Dante Alighieri. Un paraguas, un visado y una nube trazan el viaje del Infierno al Paraíso.";
const url = absoluteAssetUrl("/proyectos/divina-comedia");
const image = absoluteAssetUrl(cover);

export const Route = createFileRoute("/proyectos/divina-comedia")({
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
      "@context": "https://schema.org", "@type": "VisualArtwork", name: "Divina comedia",
      description, image, url, artform: "Diseño editorial",
      creator: { "@id": absoluteAssetUrl("/sobre-mi#nuria-lopez") },
    }) }],
  }),
  component: DivinaComedia,
});

const chapters = [
  {
    title: "Infierno",
    text: "¿Dónde esconder un tridente? En el mango de un paraguas. Al seguir los pliegues de la tela hacia abajo, la mirada acaba en las tres puntas de un tenedor.",
    photos: [
      { src: original, size: [1500, 1060] as const, alt: "Cubierta original de Infierno con el título en rojo y el sello de Alianza Editorial" },
      { src: fork, size: [1500, 1060] as const, alt: "Detalle del tenedor junto al título Infierno en rojo" },
      { src: symbols, size: [1500, 1060] as const, alt: "Tres símbolos en negro sobre blanco, una nube, un tridente y una hostia con las letras JHS" },
    ],
  },
  {
    title: "Purgatorio",
    text: "Para hablar de la espera elegí una etiqueta de viaje. Lleva escrita a mano una sola palabra, «visado». El círculo que asoma por la esquina vuelve a aparecer en el siguiente volumen.",
    photos: [
      { src: purgatory, size: [1500, 1060] as const, alt: "Cubierta de Purgatorio con una etiqueta de visado atada con un cordel" },
      { src: visa, size: [1500, 1060] as const, alt: "Detalle de la textura circular y del subtítulo en ocre" },
    ],
  },
  {
    title: "Paraíso",
    text: "Aquí el círculo ya se ve entero. Dejé que sus bordes se confundieran con las nubes y subí el título a la parte alta de la cubierta, con Paraíso en azul claro.",
    photos: [
      { src: paradise, size: [1500, 1060] as const, alt: "Cubierta de Paraíso con una forma circular entre nubes" },
      { src: sky, size: [1500, 1060] as const, alt: "Detalle del título en negro y azul sobre las nubes" },
    ],
  },
  {
    title: "Los tres volúmenes",
    text: "Reservé el color para el nombre de cada parte y una pequeña franja al pie del lomo. Así, incluso de canto, se distingue cada libro de la colección.",
    photos: [
      { src: collection, size: [1500, 1060] as const, alt: "Las tres cubiertas de la Divina comedia juntas" },
      { src: spines, size: [1500, 1060] as const, alt: "Los libros superpuestos con sus lomos en azul, ocre y rojo" },
      { src: back, size: [1500, 1060] as const, alt: "Contracubierta blanca y lomo de Paraíso con el sello en azul" },
    ],
  },
];

function DivinaComedia() {
  return (
    <>
      <main className="ks-story divina-comedia">
        <CaseCover title="Divina comedia" image={cover}
          alt="Infierno de Dante Alighieri, con un paraguas que termina en tridente"
          summary="Un paraguas cerrado, una etiqueta y una nube. Para llevar el viaje de Dante a tres cubiertas, busqué los símbolos de cada etapa en objetos cotidianos."
          facts={[["Obra", "Divina comedia"], ["Autor", "Dante Alighieri"], ["Mi rol", "Diseño de cubiertas"]]}
          action={["Ver la colección ↓", "#galeria"]} />
        <ArchiveGallery chapters={chapters} />
        <nav className="ks-panel ks-next" aria-label="Más proyectos">
          <a href="/proyectos#archivo">← Volver al archivo</a>
          <a href="/proyectos/cuerpos-que-se-miran">Cuerpos que [se] miran →</a>
        </nav>
      </main>
      <SiteFooter variant="floating" />
    </>
  );
}
