import { createFileRoute } from "@tanstack/react-router";
import brailleMotion from "@/assets/cuerpos-que-se-miran/cuerpos-braille.gif";
import detailImage from "@/assets/cuerpos-que-se-miran/cuerpos-detail.webp";
import heroImage from "@/assets/cuerpos-que-se-miran/cuerpos-hero.gif";
import posterOne from "@/assets/cuerpos-que-se-miran/cuerpos-poster-01.webp";
import posterTwo from "@/assets/cuerpos-que-se-miran/cuerpos-poster-02.webp";
import { ArchiveGallery } from "@/components/ArchiveGallery";
import { CaseCover } from "@/components/CaseStory";
import room from "@/assets/cuerpos-que-se-miran/sala.webp";
import invitation from "@/assets/cuerpos-que-se-miran/invitacion.webp";
import inside from "@/assets/cuerpos-que-se-miran/interior.webp";
import leaflet from "@/assets/cuerpos-que-se-miran/triptico.webp";
import badge from "@/assets/cuerpos-que-se-miran/acreditacion.webp";
import { SiteFooter } from "@/components/SiteFooter";
import { absoluteAssetUrl } from "@/lib/seo";

const pageTitle = "Cuerpos que se miran: identidad expositiva | Srta Serifa";
const pageDescription =
  "Identidad visual para Cuerpos que se miran, una exposición de Arte Actual FLACSO que utiliza el sistema tipográfico de Blind Words para cuestionar los estereotipos sobre discapacidad.";

export const Route = createFileRoute("/proyectos/cuerpos-que-se-miran")({
  head: () => ({
    meta: [
      { title: pageTitle },
      { name: "description", content: pageDescription },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: pageDescription },
      { property: "og:type", content: "website" },
      {
        property: "og:url",
        content: "https://srtaserifa.es/proyectos/cuerpos-que-se-miran",
      },
      { property: "og:image", content: absoluteAssetUrl(heroImage) },
      {
        property: "og:image:alt",
        content: "Identidad visual de la exposición Cuerpos que se miran",
      },
      { name: "twitter:title", content: pageTitle },
      { name: "twitter:description", content: pageDescription },
      { name: "twitter:image", content: absoluteAssetUrl(heroImage) },
      {
        name: "twitter:image:alt",
        content: "Identidad visual de la exposición Cuerpos que se miran",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://srtaserifa.es/proyectos/cuerpos-que-se-miran",
      },
    ],
  }),
  component: CuerposQueSeMiranPage,
});

function CuerposQueSeMiranPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: "Cuerpos que [se] miran",
    description: pageDescription,
    creator: {
      "@type": "Person",
      name: "Núria López",
      url: "https://srtaserifa.es/sobre-mi",
    },
    dateCreated: "2017",
    about: ["Diseño gráfico", "Tipografía", "Accesibilidad", "Identidad expositiva"],
    url: "https://srtaserifa.es/proyectos/cuerpos-que-se-miran",
  };

  return (
    <>
      <main className="ks-story">
        <CaseCover title="Cuerpos que [se] miran" image={leaflet}
          alt="Tríptico abierto con el título en tres líneas y el «se» entre corchetes"
          summary="¿Quién mira a quién? Para esta exposición sobre las representaciones de la discapacidad, llevé las letras de Blind Words del papel a la entrada de la sala."
          facts={[["Cliente", "Arte Actual FLACSO"], ["Lugar y año", "Quito · 2017"], ["Mi rol", "Identidad visual y diseño editorial"]]}
          action={["Ver las piezas ↓", "#galeria"]} />
        <ArchiveGallery chapters={chapters} />
        <nav className="ks-panel ks-next" aria-label="Más proyectos">
          <a href="/proyectos#archivo">← Volver al archivo</a>
          <a href="https://www.behance.net/gallery/52859373/Cuerpos-que-se-miran">Ver en Behance ↗</a>
          <a href="/proyectos/blind-words">Descubrir la tipografía Blind Words →</a>
        </nav>
      </main>
      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      <SiteFooter variant="floating" />
    </>
  );
}

const chapters = [
  {
    title: "Dos lecturas del título",
    text: "Los corchetes permiten leer «Cuerpos que miran» y «Cuerpos que se miran». En las letras de Blind Words, los trazos del alfabeto latino dejan a la vista los puntos de la matriz braille.",
    photos: [
      { src: heroImage, size: [1400, 671] as const, alt: "El título en blanco sobre imágenes de la muestra" },
      { src: brailleMotion, size: [1920, 980] as const, alt: "Los puntos de la matriz braille se unen para formar las letras del título" },
      { src: detailImage, size: [1800, 1200] as const, alt: "Detalle de los puntos en relieve sobre el papel" },
    ],
  },
  {
    title: "Del punto al cartel",
    text: "Amplié los remates redondos de las letras y los uní con curvas. Al superponerlas, las zonas de encuentro se oscurecen. Un giro de la figura da lugar al segundo cartel.",
    photos: [
      { src: posterOne, size: [1800, 1125] as const, alt: "Cartel con cuatro curvas grises y extremos circulares en diagonal" },
      { src: posterTwo, size: [1800, 1125] as const, alt: "Segunda versión del cartel con los extremos en cruz" },
    ],
  },
  {
    title: "La exposición en papel",
    text: "En la invitación, el título comparte espacio con los créditos. Al desplegar el tríptico, una franja de imágenes recorre los pliegues y los números conectan cada obra con la biografía de su autor.",
    photos: [
      { src: invitation, size: [2000, 1250] as const, alt: "Invitación con fechas, artistas y créditos de la exposición" },
      { src: inside, size: [2000, 1500] as const, alt: "Interior del tríptico con las obras numeradas y las biografías" },
    ],
  },
  {
    title: "A la entrada de la sala",
    text: "En la pared, el título se lee por encima de los hombros del público. En cada acreditación, las curvas rodean un retrato. La muestra, con curaduría de Paulina León y Karina Marín, se celebró en Arte Actual FLACSO, Quito, del 30 de mayo al 21 de julio de 2017.",
    photos: [
      { src: room, size: [2000, 1125] as const, alt: "Visitantes junto al título de la exposición en la entrada de Arte Actual FLACSO" },
      { src: badge, size: [2000, 1250] as const, alt: "Acreditación de David Hevey con retrato circular" },
    ],
  },
];
