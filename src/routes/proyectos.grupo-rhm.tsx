import { createFileRoute } from "@tanstack/react-router";
import { ArchiveGallery } from "@/components/ArchiveGallery";
import { CaseCover } from "@/components/CaseStory";
import { SiteFooter } from "@/components/SiteFooter";
import { absoluteAssetUrl } from "@/lib/seo";
import logo from "@/assets/rhm/00.webp";
import handshake from "@/assets/rhm/01.webp";
import tube from "@/assets/rhm/02.webp";
import stationery from "@/assets/rhm/03.webp";
import manual from "@/assets/rhm/04.webp";
import sign from "@/assets/rhm/05.webp";
import stamp from "@/assets/rhm/06.webp";
import cover from "@/assets/rhm/07.webp";
import posters from "@/assets/rhm/08.webp";
import motion from "@/assets/rhm/motion.webp";
import tablets from "@/assets/rhm/10.webp";
import desktop from "@/assets/rhm/11.webp";

const title = "Grupo RHM · Identidad visual y diseño web | Srta Serifa";
const description = "Identidad visual para Grupo RHM, asesoría jurídica. Un apretón de manos da forma al símbolo y a las tramas de la papelería. La campaña «tú.» llega a la calle y a la web.";
const url = absoluteAssetUrl("/proyectos/grupo-rhm");
const image = absoluteAssetUrl(cover);

export const Route = createFileRoute("/proyectos/grupo-rhm")({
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
      "@context": "https://schema.org", "@type": "VisualArtwork", name: "Grupo RHM",
      description, image, url, datePublished: "2016", artform: "Identidad visual",
      creator: { "@id": absoluteAssetUrl("/sobre-mi#nuria-lopez") },
    }) }],
  }),
  component: GrupoRHM,
});

const chapters = [
  {
    title: "Un cuarto de vuelta",
    text: "Al girar el apretón de manos, las muñecas quedan en vertical y el dibujo se estrecha. Así cabe junto a las tres letras de rhm y deja sitio para el nombre de cada servicio.",
    photos: [
      { src: handshake, size: [2000, 1250] as const, alt: "Apretón de manos en azul sobre fondo blanco" },
      { src: motion, size: [1600, 1000] as const, alt: "Animación del apretón de manos de RHM" },
      { src: logo, size: [1500, 1060] as const, alt: "Logotipo de RHM con las manos en vertical junto a las tres letras minúsculas" },
    ],
  },
  {
    title: "De la tarjeta a la fachada",
    text: "En las tarjetas y el papel de carta, las manos firman junto al nombre. En la cubierta del manual se enlazan unas con otras hasta formar una trama que envuelve también los documentos.",
    photos: [
      { src: stationery, size: [1500, 1147] as const, alt: "Tarjetas, papel de carta y libreta con la trama de manos" },
      { src: manual, size: [1500, 1313] as const, alt: "Carpeta azul y páginas del manual de identidad visual" },
      { src: tube, size: [1500, 1000] as const, alt: "Tubo de cartón con etiqueta de RHM y papel estampado" },
      { src: stamp, size: [1413, 1060] as const, alt: "Sello de madera e impresiones en cuatro colores" },
      { src: sign, size: [1500, 1125] as const, alt: "Rótulo luminoso de RHM Asesoría Jurídica en la fachada" },
    ],
  },
  {
    title: "Tú, con punto",
    text: "Quería que la asesoría se sintiera cercana desde el primer cartel. Por eso elegí retratos en primer plano y el «tú.» para hablar directamente a quien los mira. En la web, los colores de la campaña identifican a cada persona del equipo.",
    photos: [
      { src: posters, size: [1500, 1052] as const, alt: "Retratos de la campaña «tú.» con franjas verdes y moradas" },
      { src: tablets, size: [1500, 900] as const, alt: "Páginas de la asesoría y fichas del equipo en tabletas" },
      { src: desktop, size: [1500, 1061] as const, alt: "Portada de la web de RHM en móvil y escritorio" },
    ],
  },
];

function GrupoRHM() {
  return (
    <>
      <main className="ks-story">
        <CaseCover title="Grupo RHM" image={cover}
          alt="Cartel de la campaña «tú.» de Grupo RHM con una madre y su bebé en un soporte urbano"
          summary="¿Cómo se dibuja un acuerdo? Para la identidad de Grupo RHM, una asesoría jurídica, partí del gesto que tantas veces lo cierra. Dos personas se dan la mano."
          facts={[["Publicado", "2016"], ["Sector", "Asesoría jurídica"], ["Trabajo", "Identidad visual y diseño web"]]}
          action={["Ver la identidad ↓", "#galeria"]} />
        <ArchiveGallery chapters={chapters} />
        <nav className="ks-panel ks-next" aria-label="Más proyectos">
          <a href="/proyectos#archivo">← Volver al archivo</a>
          <a href="/proyectos/projecty">Projecty →</a>
        </nav>
      </main>
      <SiteFooter variant="floating" />
    </>
  );
}
