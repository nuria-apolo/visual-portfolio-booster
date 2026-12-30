import { createFileRoute } from "@tanstack/react-router";
import { ArchiveGallery } from "@/components/ArchiveGallery";
import { CaseCover } from "@/components/CaseStory";
import { SiteFooter } from "@/components/SiteFooter";
import { absoluteAssetUrl } from "@/lib/seo";
import jacket from "@/assets/porvera-54/01.webp";
import dates from "@/assets/porvera-54/02.webp";
import detail from "@/assets/porvera-54/03.webp";
import cover from "@/assets/porvera-54/04.webp";
import prologue from "@/assets/porvera-54/05.webp";
import arch from "@/assets/porvera-54/06.webp";
import minima from "@/assets/porvera-54/07.webp";
import battle from "@/assets/porvera-54/08.webp";
import school from "@/assets/porvera-54/09.webp";
import first from "@/assets/porvera-54/10.webp";
import facade from "@/assets/porvera-54/11.webp";

const title = "Porvera 54 · Diseño editorial para la Escuela de Arte de Jerez | Srta Serifa";
const description = "Propuesta editorial para el libro de Margarita Lozano sobre la historia de la Escuela de Arte de Jerez. La luz del edificio inspira la cubierta y las páginas interiores.";
const url = absoluteAssetUrl("/proyectos/porvera-54");
const image = absoluteAssetUrl(cover);

export const Route = createFileRoute("/proyectos/porvera-54")({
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
      "@context": "https://schema.org", "@type": "VisualArtwork", name: "Porvera 54",
      description, image, url, dateCreated: "2014", artform: "Diseño editorial",
      creator: { "@id": absoluteAssetUrl("/sobre-mi#nuria-lopez") },
    }) }],
  }),
  component: Porvera54,
});

const chapters = [
  {
    title: "Una dirección y tres fechas",
    text: "En la cubierta dejé entrever el pasillo de la escuela por las franjas diagonales. Entre ellas aparecen tres fechas en negro. Para leer el título hay que seguir la misma diagonal, esta vez en rojo.",
    photos: [
      { src: jacket, size: [2200, 1466] as const, alt: "Lomo y cubierta de Porvera 54 con franjas diagonales sobre una fotografía del edificio" },
      { src: dates, size: [2200, 1466] as const, alt: "El título en rojo entre las fechas 1566, 1910 y 2010" },
      { src: detail, size: [2200, 1466] as const, alt: "Detalle del título y el nombre de Margarita Lozano en la cubierta" },
    ],
  },
  {
    title: "El rojo marca la lectura",
    text: "En el prólogo, una E fina abre la primera columna. Unas páginas más adelante, el rojo ocupa una ilustración entera y el año 1340 se lee de un vistazo. Entre esos dos extremos, usé el color para destacar títulos y citas.",
    photos: [
      { src: prologue, size: [2200, 1466] as const, alt: "Prólogo a dos columnas con una E capitular roja" },
      { src: minima, size: [2200, 1466] as const, alt: "Doble página de Los Mínimos con una cita en rojo sobre la fotografía" },
      { src: battle, size: [1500, 1060] as const, alt: "Miniatura de una batalla en rojo con el año 1340 en negro" },
    ],
  },
  {
    title: "Volver a la escuela",
    text: "En las páginas dedicadas al edificio, las fotografías ganan espacio. La diagonal de la cubierta reaparece sobre el arco y, al final, une dos vistas de la fachada en una misma página.",
    photos: [
      { src: arch, size: [2200, 1466] as const, alt: "Arco del edificio en blanco y negro atravesado por una franja roja" },
      { src: first, size: [1500, 1060] as const, alt: "La primera escuela, con texto a dos columnas y una fotografía junto al pliegue" },
      { src: school, size: [1500, 1060] as const, alt: "La Escuela de Arte hoy, con una fotografía del arco de la calle Ídolos" },
      { src: facade, size: [1500, 1060] as const, alt: "Fachada de la escuela en los años sesenta con dos fotografías unidas en diagonal" },
    ],
  },
];

function Porvera54() {
  return (
    <>
      <main className="ks-story">
        <CaseCover title="Porvera 54" image={cover}
          alt="Una a minúscula roja sobre la página negra dedicada a la palabra arte"
          summary="En el número 54 de la calle Porvera está la Escuela de Arte de Jerez, donde estudié. Margarita Lozano investigó y escribió la historia de sus más de cien años. Para diseñar el libro partí de la luz que entra en el edificio y del contraste que deja en sus pasillos. En esa luz también veía algo de quienes pasamos por sus aulas."
          facts={[["Año", "2014"], ["Proyecto académico", "Escuela de Arte de Jerez"], ["Tutora", "Paqui Salguero"]]}
          action={["Ver el libro ↓", "#galeria"]} />
        <ArchiveGallery chapters={chapters} />
        <nav className="ks-panel ks-next" aria-label="Más proyectos">
          <a href="/proyectos#archivo">← Volver al archivo</a>
          <a href="/proyectos/dioina">Dioína →</a>
        </nav>
      </main>
      <SiteFooter variant="floating" />
    </>
  );
}
