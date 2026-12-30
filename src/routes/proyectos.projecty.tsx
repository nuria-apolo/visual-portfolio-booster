import { createFileRoute } from "@tanstack/react-router";
import { ArchiveGallery } from "@/components/ArchiveGallery";
import { CaseCover } from "@/components/CaseStory";
import { SiteFooter } from "@/components/SiteFooter";
import { absoluteAssetUrl } from "@/lib/seo";
import carpentry from "@/assets/projecty/01.webp";
import cover from "@/assets/projecty/02.webp";
import envelope from "@/assets/projecty/03.webp";
import card from "@/assets/projecty/04.webp";
import symbol from "@/assets/projecty/05.webp";
import posters from "@/assets/projecty/06.webp";
import pattern from "@/assets/projecty/07.webp";
import motion from "@/assets/projecty/09.gif";
import repeat from "@/assets/projecty/10.webp";

const title = "Projecty · Naming e identidad visual | Srta Serifa";
const description = "Nombre e identidad visual para Projecty Construcciones. Un símbolo de líneas paralelas da forma a las tramas de la papelería, los informes y los carteles.";
const url = absoluteAssetUrl("/proyectos/projecty");
const image = absoluteAssetUrl(cover);

export const Route = createFileRoute("/proyectos/projecty")({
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
      "@context": "https://schema.org", "@type": "VisualArtwork", name: "Projecty",
      description, image, url, dateCreated: "2018", artform: "Identidad visual",
      creator: { "@id": absoluteAssetUrl("/sobre-mi#nuria-lopez") },
    }) }],
  }),
  component: Projecty,
});

const chapters = [
  {
    title: "Un símbolo en dos piezas",
    text: "Dibujé dos piezas iguales con líneas paralelas y giré una de ellas media vuelta. Las esquinas redondeadas quedan enfrentadas. Al repetir el símbolo junto al nombre, aparece una primera trama en diagonal.",
    photos: [
      { src: symbol, size: [1800, 1350] as const, alt: "Repetición diagonal del símbolo y el nombre de Projecty sobre tela violeta" },
      { src: card, size: [1800, 1350] as const, alt: "Tarjeta de visita de Projecty sostenida entre dos dedos" },
    ],
  },
  {
    title: "Cómo se construye la trama",
    text: "Dividí un cuadrado en dos triángulos. En uno, las líneas se doblan en ángulo recto. El otro queda liso. Al girar y juntar los cuadrados, las diagonales forman una espiga que cambia de ritmo según la escala.",
    photos: [
      { src: motion, size: [1800, 1350] as const, alt: "Animación de los módulos geométricos blancos sobre fondo violeta" },
      { src: pattern, size: [1800, 1350] as const, alt: "Detalle de la trama de triángulos y líneas paralelas" },
      { src: repeat, size: [1800, 1350] as const, alt: "Trama violeta y blanca a menor escala, con las piezas dispuestas en espiga" },
    ],
  },
  {
    title: "Del sobre al cartel",
    text: "En el sobre, la trama ocupa apenas el borde inferior. En los carteles la amplié hasta que las líneas llenaron el papel. Para anunciar los oficios, teñí las fotografías de violeta y le di la vuelta a un refrán. «No dejes para mañana lo que otros pueden hacer por ti».",
    photos: [
      { src: posters, size: [1800, 1350] as const, alt: "Serie de carteles con líneas en ángulo y diagonales blancas de textura irregular" },
      { src: envelope, size: [1800, 1350] as const, alt: "Sobre blanco con una franja geométrica violeta en el borde inferior" },
      { src: carpentry, size: [1800, 1350] as const, alt: "Cartel de carpintería con la fotografía de un taller y tarjetas de Projecty" },
    ],
  },
];

function Projecty() {
  return (
    <>
      <main className="ks-story">
        <CaseCover title="Projecty" image={cover}
          alt="Papelería, informe de estado estructural y carteles de Projecty en violeta y blanco"
          summary="¿Qué tienen en común una tarjeta de visita y un informe de estado estructural? Para Projecty, una empresa de construcción, trabajé en el nombre y en una identidad que se reconociera en ambos formatos. Todo empieza con una línea que gira al llegar a una esquina."
          facts={[["Año", "2018"], ["Sector", "Construcción"], ["Trabajo", "Naming e identidad visual"]]}
          action={["Ver la identidad ↓", "#galeria"]} />
        <ArchiveGallery chapters={chapters} />
        <nav className="ks-panel ks-next" aria-label="Más proyectos">
          <a href="/proyectos#archivo">← Volver al archivo</a>
          <a href="/proyectos/porvera-54">Porvera 54 →</a>
        </nav>
      </main>
      <SiteFooter variant="floating" />
    </>
  );
}
