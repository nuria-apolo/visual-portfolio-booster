import { createFileRoute } from "@tanstack/react-router";
import { ArchiveGallery } from "@/components/ArchiveGallery";
import { CaseCover } from "@/components/CaseStory";
import { SiteFooter } from "@/components/SiteFooter";
import { absoluteAssetUrl } from "@/lib/seo";
import mark from "@/assets/albarizo/1-albarizo.jpg";
import pattern from "@/assets/albarizo/2-albarizo.jpg";
import labels from "@/assets/albarizo/3-albarizo.jpg";
import moon from "@/assets/albarizo/4-albarizo.jpg";
import detail from "@/assets/albarizo/5-albarizo.jpg";
import family from "@/assets/albarizo/6-albarizo.jpg";
import cover from "@/assets/albarizo/lunas.png";
import bottles from "@/assets/albarizo/7-albarizo.jpg";
import back from "@/assets/albarizo/8-albarizo.jpg";
import bags from "@/assets/albarizo/9-albarizo.jpg";

const title = "Albarizo · Identidad y packaging de vino | Srta Serifa";
const description = "Identidad visual y packaging de Albarizo. El suelo del viñedo da nombre al vino y las fases de la luna distinguen las etiquetas del rosado, el blanco y el tinto.";
const url = absoluteAssetUrl("/proyectos/albarizo");
const image = absoluteAssetUrl(cover);

export const Route = createFileRoute("/proyectos/albarizo")({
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
      "@context": "https://schema.org", "@type": "VisualArtwork", name: "Albarizo",
      description, image, url, dateCreated: "2013", artform: "Packaging",
      creator: { "@id": absoluteAssetUrl("/sobre-mi#nuria-lopez") },
    }) }],
  }),
  component: Albarizo,
});

const chapters = [
  {
    title: "Una luna para cada vino",
    text: "Al rosado le di la luna llena. Para el blanco la reduje a la mitad y para el tinto dejé apenas un arco. Al juntar las tres botellas, la luna mengua y el blanco del papel gana terreno.",
    photos: [
      { src: family, alt: "Las tres botellas de Albarizo con sus etiquetas de frente" },
      { src: labels, alt: "Detalle de los nombres Llena Rosada, Cuarto Menguante Blanca y Menguante Tinto" },
      { src: moon, alt: "Las tres fases lunares con la luna granate del tinto en primer plano" },
    ],
  },
  {
    title: "La tierra en mitad de la luna",
    text: "El nombre de la tierra atraviesa la luna. Abrí una franja en la ilustración para que las letras finas de Albarizo se leyeran entre tantos cráteres.",
    photos: [
      { src: mark, alt: "Identidad de Albarizo Cultura Biológica en blanco y negro" },
      { src: bottles, alt: "Detalle de la marca en la parte superior de la etiqueta de Menguante Tinto" },
    ],
  },
  {
    title: "Al girar la botella",
    text: "En la contraetiqueta aparecen las tres fases juntas, en miniatura. Solo una lleva el color del vino que tienes en la mano. Debajo se leen los detalles de elaboración y la nota de cata.",
    photos: [
      { src: detail, alt: "Luna menguante destacada en la contraetiqueta del tinto" },
      { src: back, alt: "Contraetiquetas de los tres vinos con la información de elaboración y cata" },
    ],
  },
  {
    title: "Dos caras para una bolsa",
    text: "En una cara de la bolsa dejé la luna y el logotipo rodeados de blanco. En la otra repetí el nombre en diagonal hasta cubrir el papel de borde a borde.",
    photos: [
      { src: pattern, alt: "Trama diagonal de letras blancas sobre fondo negro" },
      { src: bags, alt: "Bolsas de Albarizo con la trama tipográfica y la luna menguante" },
    ],
  },
];

function Albarizo() {
  return (
    <>
      <main className="ks-story albarizo">
        <CaseCover title="Albarizo" image={cover}
          alt="Luna llena rosa, media luna negra y luna menguante granate con textura de grabado"
          summary="El nombre de Albarizo estaba a ras de suelo, en la tierra donde crece la vid. Para diseñar las etiquetas miré al cielo. El calendario lunar del cultivo biodinámico me dio la idea de dibujar una luna distinta para cada vino."
          facts={[["Año", "2013"], ["Proyecto académico", "Escuela de Arte Jerez"], ["Tutora", "Marta Villoslada"]]}
          action={["Ver las etiquetas ↓", "#galeria"]} />
        <ArchiveGallery chapters={chapters} />
        <nav className="ks-panel ks-next" aria-label="Más proyectos">
          <a href="/proyectos#archivo">← Volver al archivo</a>
          <a href="/proyectos/blind-words">Blind Words →</a>
        </nav>
      </main>
      <SiteFooter variant="floating" />
    </>
  );
}
