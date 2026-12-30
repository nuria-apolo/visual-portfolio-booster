import { ProjectImage } from "@/components/ProjectImage";
import { useFallingTags } from "@/components/useFallingTags";
import { CasePreview } from "@/components/CasePreview";
import { ProjectActivity } from "@/components/ProjectActivity";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import karmaApp from "@/assets/karma-app.png";
import potestadPackaging from "@/assets/potestad-packaging-2018.png";
import extravagantBranding from "@/assets/extravagant-branding-2020.png";
import dioinaType from "@/assets/dioina/3.webp";
import dulcesConventos from "@/assets/dulces-conventos/5.webp";
import rhmAsesores from "@/assets/rhm/07.webp";
import woManCampaign from "@/assets/wo-man-campana-2022.png";
import casitaMontessoriNubes from "@/assets/casita-montessori-nubes-identidad-web-2025.png";
import porvera54 from "@/assets/porvera-54/04.webp";
import pasenYPiquen from "@/assets/pasen-y-piquen-identidad-web-2025.png";
import projecty from "@/assets/projecty/02.webp";
import daysOfType from "@/assets/36-days-of-type-ilustracion-2015.png";
import cuerpos from "@/assets/cuerpos-que-se-miran/archivo.webp";
import albarizo from "@/assets/albarizo/lunas.png";
import bocapalo from "@/assets/bocapalo-identidad-2016.png";
import infierno from "@/assets/divina-comedia/infierno.webp";
import { personalProjects } from "@/data/featured-projects";

import { SiteFooter } from "@/components/SiteFooter";
import { absoluteAssetUrl } from "@/lib/seo";

const TITLE = "Proyectos de UX, producto digital y marca | Srta Serifa";
const DESCRIPTION =
  "Casos de diseño de producto, experiencia de usuario y accesibilidad de Núria López, junto a un archivo de proyectos de identidad, marca y diseño editorial.";

const workAreas = [
  ["Estrategia", "#faca42", "/branding-estrategico"],
  ["Sistemas", "#f5f5f5", "/diseno-imagen-corporativa"],
  ["IA", "#d5f380", "/consultoria-inteligencia-artificial"],
  ["Branding", "#f58258", "/branding-estrategico"],
  ["Marca", "#78d8a8", "/diseno-imagen-corporativa"],
  ["Dirección", "#edbadc", "/consultoria-de-diseno"],
  ["Identidad", "#c5b2fb", "/diseno-imagen-corporativa"],
  ["Producto", "#9dceff", "/desarrollo-web-empresas#diseno-ux"],
] as const;


const archiveFilters = [
  { label: "Todas", tone: "all" },
  { label: "Identidad", tone: "identity" },
  { label: "Branding", tone: "branding" },
  { label: "Packaging", tone: "packaging" },
  { label: "Tipografía", tone: "typography" },
  { label: "Editorial", tone: "editorial" },
  { label: "Digital", tone: "digital" },
  { label: "Campaña", tone: "campaign" },
  { label: "Ilustración", tone: "illustration" },
] as const;

type ArchiveFilter = (typeof archiveFilters)[number]["label"];
type ArchiveArea = Exclude<ArchiveFilter, "Todas">;

type ArchiveProject = {
  contain?: boolean;
  href?: string;
  title: string;
  type: string;
  year?: string;
  image: string;
  alt: string;
  areas: ArchiveArea[];
};

const archiveProjects: ArchiveProject[] = [
  {
    title: "Protestad!",
    href: "/proyectos/protestad",
    type: "Packaging",
    year: "2015",
    image: potestadPackaging,
    alt: "Botella de Protestad! envuelta en tejido blanco con costuras rojas",
    areas: ["Packaging"],
  },
  {
    title: "Extravagant",
    type: "Branding",
    year: "2020",
    image: extravagantBranding,
    href: "/proyectos/extravagant",
    alt: "Identidad de Extravagant sobre una fotografía de cinco mujeres",
    areas: ["Branding", "Packaging", "Editorial", "Digital"],
  },
  {
    title: "Dioína type",
    type: "Tipografía",
    year: "2015",
    image: dioinaType,
    href: "/proyectos/dioina",
    alt: "La palabra crio en Dioína con la ligadura entre la c y la r",
    areas: ["Tipografía"],
  },
  {
    title: "Dulces Conventos",
    type: "Branding + packaging",
    year: "2019",
    image: dulcesConventos,
    href: "/proyectos/dulces-conventos",
    alt: "Bolsas de roscos de limón y huesos de santos con sus precintos",
    areas: ["Branding", "Packaging"],
  },
  {
    title: "Grupo RHM",
    type: "Branding + digital",
    year: "2016",
    href: "/proyectos/grupo-rhm",
    image: rhmAsesores,
    alt: "Aplicación de la identidad de Grupo RHM en un soporte publicitario urbano",
    areas: ["Branding", "Digital"],
  },
  {
    title: "Wo=man",
    type: "Campaña",
    year: "2022",
    image: woManCampaign,
    alt: "Gráfica amarilla y negra de la campaña Wo=man para el 8 de marzo",
    areas: ["Campaña"],
  },
  {
    title: "Casita Montessori Nubes",
    type: "Identidad + web",
    year: "2025",
    image: casitaMontessoriNubes,
    alt: "Identidad de Casita Montessori Nubes en blanco sobre fondo azul claro",
    areas: ["Identidad", "Digital"],
  },
  {
    title: "Porvera 54",
    type: "Editorial",
    year: "2014",
    href: "/proyectos/porvera-54",
    image: porvera54,
    alt: "Porvera 54, una a roja sobre una página negra del libro",
    areas: ["Editorial"],
  },
  {
    title: "Pasen y piquen",
    type: "Identidad + web",
    year: "2025",
    image: pasenYPiquen,
    alt: "Símbolo naranja de Pasen y piquen sobre fondo crema",
    areas: ["Identidad", "Digital"],
  },
  {
    title: "Projecty",
    type: "Identidad + naming",
    year: "2018",
    href: "/proyectos/projecty",
    image: projecty,
    alt: "Aplicaciones de la identidad de Projecty en blanco y violeta",
    areas: ["Identidad"],
  },
  {
    title: "36 days of type",
    type: "Ilustración",
    year: "2015",
    image: daysOfType,
    alt: "Ilustración de la letra J para 36 days of type",
    areas: ["Tipografía", "Ilustración"],
  },
  {
    title: "Albarizo",
    href: "/proyectos/albarizo",
    type: "Packaging",
    year: "2013",
    image: albarizo,
    contain: true,
    alt: "Las tres lunas de Albarizo en rosa, negro y granate",
    areas: ["Packaging", "Identidad", "Ilustración"],
  },
  {
    title: "Bocapalo",
    type: "Identidad",
    year: "2016",
    image: bocapalo,
    alt: "Aplicación web de la identidad de Bocapalo en blanco y negro",
    areas: ["Identidad"],
  },
  {
    title: "Divina comedia",
    href: "/proyectos/divina-comedia",
    type: "Diseño de cubiertas",
    image: infierno,
    alt: "Paraguas cerrado con un tenedor a modo de tridente",
    areas: ["Editorial", "Tipografía"],
  },
  {
    title: "Cuerpos que [se] miran",
    href: "/proyectos/cuerpos-que-se-miran",
    type: "Identidad expositiva",
    year: "2017",
    image: cuerpos,
    alt: "Tríptico de la exposición con el título compuesto en Blind Words",
    areas: ["Identidad", "Tipografía", "Editorial"],
  },
];

export const Route = createFileRoute("/proyectos/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://srtaserifa.es/proyectos" },
      { property: "og:image", content: absoluteAssetUrl(karmaApp) },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "https://srtaserifa.es/proyectos" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": "https://srtaserifa.es/proyectos#collection",
          name: TITLE,
          description: DESCRIPTION,
          url: "https://srtaserifa.es/proyectos",
          creator: { "@id": "https://srtaserifa.es/sobre-mi#nuria-lopez" },
          abstract:
            "Núria López crea proyectos propios relacionados con brand systems, digital products, identidad, investigación y tecnología.",
          keywords: [
            "Brand Systems",
            "Digital Products",
            "Identidad",
            "Investigación",
            "Tecnología",
          ],
          about: {
            "@type": "Person",
            "@id": "https://srtaserifa.es/sobre-mi#nuria-lopez",
            name: "Núria López",
            alternateName: "Srtaserifa",
          },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                item: {
                  "@type": "SoftwareApplication",
                  "@id": "https://srtaserifa.es/proyectos/karma-financiero#software",
                  name: "Karma Financiero",
                  description:
                    "Producto digital personal para gestionar dinero compartido y mejorar las conversaciones sobre gastos.",
                  applicationCategory: "FinanceApplication",
                  operatingSystem: "Web",
                  creator: { "@id": "https://srtaserifa.es/sobre-mi#nuria-lopez" },
                  url: "https://srtaserifa.es/proyectos/karma-financiero",
                },
              },
              {
                "@type": "ListItem",
                position: 2,
                item: {
                  "@type": "SoftwareApplication",
                  "@id": "https://srtaserifa.es/proyectos/aprende-historia-del-arte#software",
                  name: "Aprende Historia del Arte",
                  description:
                    "Plataforma digital para aprender Historia del Arte de una forma clara, cercana y fácil de explorar.",
                  applicationCategory: "EducationalApplication",
                  operatingSystem: "Web",
                  creator: { "@id": "https://srtaserifa.es/sobre-mi#nuria-lopez" },
                  url: "https://srtaserifa.es/proyectos/aprende-historia-del-arte",
                },
              },
              {
                "@type": "ListItem",
                position: 3,
                item: {
                  "@type": "CreativeWork",
                  "@id": "https://srtaserifa.es/proyectos/blind-words#creative-work",
                  name: "Blind Words",
                  description:
                    "Investigación tipográfica sobre identidad, accesibilidad y tacto que dio lugar a un sistema que hace convivir el alfabeto latino y el braille.",
                  creator: { "@id": "https://srtaserifa.es/sobre-mi#nuria-lopez" },
                  url: "https://srtaserifa.es/proyectos/blind-words",
                },
              },
            ],
          },
        }),
      },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const workField = useFallingTags<HTMLElement>(true);
  const [archiveFilter, setArchiveFilter] = useState<ArchiveFilter>("Todas");

  const visibleArchiveProjects =
    archiveFilter === "Todas"
      ? archiveProjects
      : archiveProjects.filter((project) => project.areas.includes(archiveFilter));

  return (
    <div className="projects-page">
      <div className="projects-shell">
        <main className="projects-main">
          <header className="project-showcase">
            <div className="projects-hero-copy">
              <nav className="book-breadcrumbs projects-breadcrumbs" aria-label="Migas de pan">
                <a href="/">Inicio</a>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Proyectos</span>
              </nav>
              <h1 className="project-page-title">Diseñar productos y experiencias</h1>
              <p className="projects-hero-description">
                Aquí encontrarás una selección de proyectos con los que exploro el branding,
                la identidad y la tipografía, además de ideas que construyo desde cero.
                Lo de menos es la herramienta. Lo que prima es la idea.
              </p>
            </div>
            <ProjectActivity />
          </header>

          <section aria-labelledby="projects-selected-title" className="selected-cases">
            <h2 id="projects-selected-title">Casos seleccionados</h2>
            {personalProjects.map(project => {
              return (
                <article key={project.num} id={`proyecto-${project.num}`} className="selected-case">
                  <CasePreview project={project} />
                </article>
              );
            })}
          </section>
          <section id="archivo" className="projects-archive scroll-mt-24" aria-labelledby="projects-archive-title">
            <div className="projects-gallery-heading projects-archive-heading">
              <h2 id="projects-archive-title">ARCHIVO</h2>
              <div
                className="projects-archive-filters"
                role="group"
                aria-label="Filtrar proyectos de archivo por área"
              >
                {archiveFilters.map((filter) => (
                  <button
                    key={filter.label}
                    type="button"
                    className={`projects-archive-filter projects-archive-filter-${filter.tone}${archiveFilter === filter.label ? " is-active" : ""}`}
                    aria-pressed={archiveFilter === filter.label}
                    aria-controls="projects-archive-grid"
                    onClick={() => setArchiveFilter(filter.label)}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="projects-archive-grid" id="projects-archive-grid" aria-live="polite">
              {visibleArchiveProjects.map((project) => (
                <article className="projects-archive-card relative" key={`${project.title}-${project.year}`}>
                  <div className="projects-archive-media" data-contained={project.contain}>
                    <ProjectImage sizes="(max-width: 800px) 100vw, 33vw" src={project.image} alt={project.alt} loading="lazy"
                      style={project.image === dioinaType ? { objectFit: "contain", backgroundColor: "#6c5d57" } : project.image === dulcesConventos ? { objectPosition: "19% center" } : undefined}
                    />
                  </div>
                  <div className="projects-archive-copy">
                    <p className="project-eyebrow">
                      {project.type}{project.year && ` · ${project.year}`}
                    </p>
                    <h3>{project.href ? (
                      <a href={project.href} className="after:absolute after:inset-0">
                        {project.title} <span aria-hidden="true">↗</span>
                      </a>
                    ) : project.title}</h3>
                  </div>
                </article>
              ))}
            </div>
          </section>
          <section className="projects-expertise" aria-labelledby="projects-expertise-title">
            <div>
              <p className="editorial-kicker">Áreas de trabajo</p>
              <h2 id="projects-expertise-title">Ey, también<br /> trabajo por aquí.</h2>
            </div>
            <p className="work-intro">
              El diseño rara vez ocurre dentro de una sola disciplina. Estrategia, sistemas, IA,
              branding, marca, dirección, identidad y producto forman parte de una misma práctica.
              Son distintos puntos de entrada para pensar, diseñar y construir.
            </p>
            <nav ref={workField} className="work-tags" aria-label="Áreas de especialización">
              {workAreas.map(([label, color, href]) => (
                <a key={label} href={href} style={{ backgroundColor: color }}>{label}</a>
              ))}
            </nav>
          </section>
        </main>

        <SiteFooter variant="floating" />
      </div>
    </div>
  );
}
