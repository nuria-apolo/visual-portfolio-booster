import { ProjectImage } from "@/components/ProjectImage";
import { ChartNoAxesCombined } from "lucide-react";
import codexIcon from "@/assets/codex-icon.png";
import "./aprende-arte-case-details.css";

const site = "https://aprendehistoriadelarte.es";
const assets = "/proyectos/aprende-historia-del-arte";

const tools = [
  {
    name: "Codex",
    role: "Diseño, código e iteración",
    icon: <ProjectImage className="about-skill-icon about-skill-image" src={codexIcon} alt="" />,
  },
  {
    name: "Search Console",
    role: "Visibilidad en Google",
    icon: (
      <span className="about-skill-icon arte-tool-icon" aria-hidden="true">
        <ChartNoAxesCombined size={24} strokeWidth={1.8} />
      </span>
    ),
  },
];

export function AprendeArteTools() {
  return (
    <section className="arte-case-tools" aria-labelledby="arte-case-tools-title">
      <h3 id="arte-case-tools-title">Herramientas del proyecto</h3>
      <ul className="about-skills-grid" role="list">
        {tools.map(({ name, role, icon }) => (
          <li className="about-skill-card" key={name}>
            {icon}
            <span>
              <strong>{name}</strong>
              <small>{role}</small>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

const routes = [
  {
    goal: "Tengo una pregunta",
    label: "Asistente en portada",
    path: "/",
    next: "Preguntas sugeridas o consulta libre",
  },
  {
    goal: "Quiero situarme",
    label: "Línea del tiempo",
    path: "/linea-del-tiempo",
    next: "Época → obras y acontecimientos → lección",
  },
  {
    goal: "Busco algo concreto",
    label: "Explora el arte",
    path: "/explora-el-arte",
    next: "Obras, artistas, movimientos y técnicas",
  },
  {
    goal: "Estoy estudiando",
    label: "Índice de consulta",
    path: "/indice",
    next: "Lecciones por tema y guías para preparar la PAU",
  },
  {
    goal: "Quiero leer qué está pasando",
    label: "Actualidad",
    path: "/actualidad",
    next: "Noticia → contexto y fuentes → archivo",
  },
];

export function AprendeArteMap() {
  return (
    <figure className="arte-case-map">
      <figcaption>Mapa de navegación</figcaption>
      <a className="arte-case-map-root" href={site}>
        Aprende Historia del Arte ↗
      </a>
      <ul>
        {routes.map(({ goal, label, path, next }) => (
          <li key={label}>
            <span>{goal}</span>
            <a href={`${site}${path}`}>{label} ↗</a>
            <small>{next}</small>
          </li>
        ))}
      </ul>
    </figure>
  );
}

export function AprendeArteCapture({
  name,
  alt,
  caption,
  path,
}: {
  name: string;
  alt: string;
  caption: string;
  path: string;
}) {
  const src = `${assets}/${name}.webp`;

  return (
    <figure className="arte-case-capture">
      <a href={src} aria-label={`Ampliar captura: ${caption}`} target="_blank" rel="noreferrer">
        <ProjectImage src={src} alt={alt} width={1440} height={930} loading="lazy" decoding="async" />
      </a>
      <figcaption>
        <span>{caption}</span>
        <a href={`${site}${path}`}>Ver en la web ↗</a>
      </figcaption>
    </figure>
  );
}

const searchMetrics = [
  ["Impresiones", "610", "23.499", "+22.889"],
  ["Clics", "14", "363", "+349"],
  ["CTR", "2,3 %", "1,5 %", "−0,8 pp"],
  ["Posición media", "16,4", "7,6", "−8,8"],
];

export function AprendeArteSearchResults() {
  return (
    <figure className="arte-case-search">
      <figcaption id="arte-case-search-caption">
        Google Search Console · Búsqueda web · Dos periodos de 28 días en 2026
      </figcaption>
      <table aria-labelledby="arte-case-search-caption">
        <thead>
          <tr>
            <th scope="col">Métrica</th>
            <th scope="col">
              Arranque
              <br />
              <time dateTime="2026-08-04">4 ago</time> – <time dateTime="2026-08-31">31 ago</time>
            </th>
            <th scope="col">
              Últimos datos
              <br />
              <time dateTime="2026-10-29">29 oct</time> – <time dateTime="2026-11-25">25 nov</time>
            </th>
            <th scope="col">Cambio</th>
          </tr>
        </thead>
        <tbody>
          {searchMetrics.map(([label, before, after, change]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              <td>{before}</td>
              <td>{after}</td>
              <td>{change}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
