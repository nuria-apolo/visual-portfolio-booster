import { createFileRoute } from "@tanstack/react-router";
import aprendeHistoriaArtePhoto from "@/assets/aprende-historia-arte-photo.png";
import {
  AprendeArteCapture,
  AprendeArteMap,
  AprendeArteSearchResults,
  AprendeArteTools,
} from "@/components/AprendeArteCaseDetails";
import { ProjectCaseStudy } from "@/components/ProjectCaseStudy";
import { absoluteAssetUrl } from "@/lib/seo";

export const Route = createFileRoute("/proyectos/aprende-historia-del-arte")({
  head: () => ({
    meta: [
      { title: "Aprende Historia del Arte — Srta Serifa" },
      {
        name: "description",
        content:
          "Una plataforma gratuita para aprender Historia del Arte de una forma más clara, cercana y fácil de explorar.",
      },
      { property: "og:title", content: "Aprende Historia del Arte — Srta Serifa" },
      {
        property: "og:description",
        content:
          "Una plataforma gratuita para aprender Historia del Arte de una forma más clara, cercana y fácil de explorar.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:url",
        content: "https://srtaserifa.es/proyectos/aprende-historia-del-arte",
      },
      { property: "og:image", content: absoluteAssetUrl(aprendeHistoriaArtePhoto) },
    ],
    links: [
      { rel: "canonical", href: "https://srtaserifa.es/proyectos/aprende-historia-del-arte" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          "@id": "https://srtaserifa.es/proyectos/aprende-historia-del-arte#software",
          name: "Aprende Historia del Arte",
          description:
            "Una plataforma gratuita para aprender Historia del Arte de una forma más clara, cercana y fácil de explorar.",
          applicationCategory: "EducationalApplication",
          operatingSystem: "Web",
          creator: { "@id": "https://srtaserifa.es/sobre-mi#nuria-lopez" },
          url: "https://srtaserifa.es/proyectos/aprende-historia-del-arte",
          keywords: ["Digital Product", "Editorial", "Education"],
        }),
      },
    ],
  }),
  component: AprendeHistoriaDelArtePage,
});

function AprendeHistoriaDelArtePage() {
  return (
    <ProjectCaseStudy
      title="Aprende Historia del Arte"
      currentHref="/proyectos/aprende-historia-del-arte"
      category="Arquitectura de información · Diseño de contenidos · Educación"
      state="Activo"
      intro="Una plataforma gratuita para aprender Historia del Arte de una forma más clara, cercana y fácil de explorar."
      heroImage={aprendeHistoriaArtePhoto}
      heroAlt="Aprende Historia del Arte mostrado en una tablet sobre un sillón naranja"
      sections={[
        {
          id: "intro",
          eyebrow: "La pregunta",
          title: "¿Cómo pasas de mirar una obra a entender su contexto?",
          paragraphs: [
            "Diseñé la arquitectura de información, la interfaz y los recorridos de aprendizaje. El proyecto empezó con lecciones y una cronología y fue incorporando un índice visual, recursos para preparar exámenes y una sección editorial de actualidad.",
          ],
        },
        {
          id: "problema",
          eyebrow: "Problema",
          title: "Cada persona llega con una pregunta distinta.",
          paragraphs: [
            "Quien llega buscando un cuadro necesita encontrarlo rápido y entender por qué importa. Quien está estudiando quiere situarlo en una época y compararlo con otras obras. La plataforma tenía que servir para ambas cosas.",
            "La portada también ofrece un punto de partida a quien todavía no sabe qué buscar: una pregunta sugerida o una consulta libre al asistente sobre historia del arte.",
          ],
          detail: (
            <AprendeArteCapture
              name="portada"
              alt="Portada de Aprende Historia del Arte, con un campo de consulta y cuatro preguntas sugeridas"
              caption="Portada · Preguntar o empezar a explorar"
              path="/"
            />
          ),
        },
        {
          id: "busqueda",
          eyebrow: "Arquitectura",
          title: "Una cronología y varias formas de entrar.",
          paragraphs: [
            "La cronología permite orientarse por épocas. El índice visual está organizado por temas y el índice de consulta facilita volver a una lección concreta. La misma plataforma admite una visita de cinco minutos y un recorrido de estudio más largo.",
          ],
          detail: (
            <>
              <AprendeArteMap />
              <AprendeArteCapture
                name="indice-visual"
                alt="Índice visual con entradas por obras, artistas, movimientos y técnicas"
                caption="Explora el arte · Entrar por un tema"
                path="/explora-el-arte"
              />
            </>
          ),
        },
        {
          id: "ideacion",
          eyebrow: "Recorrido",
          title: "De Las Meninas a una lección sobre el Barroco.",
          paragraphs: [
            "En la línea del tiempo, Las Meninas aparece dentro de Barroco y Rococó. La fecha y el comentario breve ayudan a situar la obra. En el mismo bloque aparecen otros ejemplos que permiten empezar a comparar.",
            "Al final del bloque, el enlace a la lección permite profundizar en la época. El recorrido pasa así de una obra concreta a una visión de conjunto, con un primer nivel que puede leerse de un vistazo.",
          ],
          detail: (
            <>
              <AprendeArteCapture
                name="cronologia"
                alt="Atlas visual de la línea del tiempo con accesos a los periodos de la historia del arte"
                caption="Atlas visual · Elegir una época"
                path="/linea-del-tiempo"
              />
              <AprendeArteCapture
                name="recorrido-barroco"
                alt="Bloque Barroco y Rococó, con Las Meninas entre las obras destacadas y un enlace a la lección"
                caption="Barroco y Rococó · De Las Meninas a la lección"
                path="/linea-del-tiempo#barroco"
              />
            </>
          ),
        },
        {
          id: "diseno",
          eyebrow: "Producto",
          title: "Del recorrido de estudio a una revista de actualidad.",
          paragraphs: [
            "Para estudiar, las guías de la PAU agrupan las obras por familias. La de escultura reúne ejemplos y claves para reconocerlos y comentarlos. Actualidad propone otro ritmo: cada noticia abre una pregunta sobre una exposición, una obra o su contexto y enlaza a las fuentes.",
          ],
          detail: (
            <>
              <AprendeArteCapture
                name="pau"
                alt="Guía de esculturas de Historia del Arte para preparar la PAU"
                caption="Preparación de la PAU · Guía de escultura"
                path="/esculturas-historia-del-arte-pau-2026"
              />
              <AprendeArteCapture
                name="actualidad"
                alt="Portada de Actualidad con las noticias recientes de arte, diseño y patrimonio"
                caption="Actualidad · Noticias y archivo editorial"
                path="/actualidad"
              />
            </>
          ),
        },
        {
          id: "codex",
          eyebrow: "Proceso con IA",
          title: "Cómo trabajé con Codex entre diseño, código y contenido.",
          paragraphs: [
            "Usé Codex para pasar de una idea a cambios que podía revisar en el navegador: plantear rutas y componentes, reorganizar contenidos y comprobar la versión publicada. La selección de temas, el enfoque editorial y la aprobación de los cambios seguían siendo decisiones mías.",
            "En octubre abrimos Actualidad y añadimos un archivo paginado con enlaces que se pueden rastrear. En noviembre revisamos las tarjetas de la cronología y, a partir de las consultas que mostraba Search Console, afinamos la entrada de Arte romano y la guía sobre los estilos posteriores al Barroco.",
            "El asistente que aparece en la portada cumple otra función: permite que quien visita la web empiece con su propia pregunta. Codex fue la herramienta que usé para trabajar en el proyecto.",
          ],
          detail: <AprendeArteTools />,
        },
        {
          id: "visibilidad",
          eyebrow: "Visibilidad",
          title: "Del primer mes a ganar visibilidad en Google.",
          paragraphs: [
            "En los primeros 28 días desde el despliegue en el dominio, la web logró 610 impresiones y 14 clics en Google. Entre el 29 de octubre y el 25 de noviembre llegó a 23.499 impresiones y 363 clics, con una posición media que pasó de 16,4 a 7,6.",
            "Entre ambos periodos ampliamos la cronología, abrimos el archivo de Actualidad y revisamos páginas a partir de las consultas de búsqueda. El CTR bajó del 2,3 % al 1,5 %. La comparativa muestra la evolución del dominio durante ese trabajo, sin aislar el efecto de cada cambio.",
          ],
          detail: <AprendeArteSearchResults />,
        },
        {
          id: "aportacion",
          eyebrow: "Aportación",
          title: "Una estructura que puede crecer.",
          paragraphs: [
            "El valor de la arquitectura está en lo que permite hacer cada vez que publico algo. Una nueva guía puede entrar en una ruta de estudio. Una obra puede leerse dentro de su época. Una noticia puede dar pie a volver sobre un movimiento o una técnica.",
          ],
          link: {
            href: "https://aprendehistoriadelarte.es/",
            label: "Visitar Aprende Historia del Arte",
            variant: "button",
          },
        },
      ]}
    />
  );
}
