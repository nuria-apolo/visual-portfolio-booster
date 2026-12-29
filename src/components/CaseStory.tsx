import { ProjectImage } from "@/components/ProjectImage";
import { CalendarDays, UserRound, Layers, ArrowUpRight } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import "./case-story.css";
export function Shot({ src, caption }: { src: string; caption: string }) {
  return (
    <figure>
      <ProjectImage src={src} alt={caption} loading="lazy" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function Decision({
  id,
  label,
  title,
  children,
}: {
  id: string;
  label: string;
  title: string;
  children: string;
}) {
  return (
    <section id={id} className="ks-panel ks-decision">
      <div>
        <span>{label}</span>
        <h2>{title}</h2>
      </div>
      <p>{children}</p>
    </section>
  );
}

type CasePoint = { label: string; text: string; target: string };

export function CaseOverview({ points }: { points: [CasePoint, CasePoint, CasePoint] }) {
  return (
    <nav className="ks-panel case-overview" aria-label="Resumen del proyecto">
      {points.map(({ label, text, target }) => (
        <a key={target} href={"#" + target}>
          <span>{label} <span aria-hidden="true">↓</span></span>
          {text}
        </a>
      ))}
    </nav>
  );
}

type CoverProps = {
  title: string;
  image: string;
  alt: string;
  summary: string;
  facts: [string, string][];
  action: [string, string];
};

const icons = [CalendarDays, UserRound, Layers, ArrowUpRight];

export function CaseCover({ title, image, alt, summary, facts, action }: CoverProps) {
  return (
    <header className="story-cover" id="intro">
      <ProjectImage src={image} alt={alt} loading="eager" fetchPriority="high" />
      <div className="ks-panel story-lead">
        <a href="/proyectos">← Proyectos</a>
        <h1>{title}</h1>
        <p>{summary}</p>
      </div>
      <dl>
        {[...facts, action].map(([label, value], i) => {
          const Icon = icons[i];
          return (
            <div className="ks-panel" key={label}>
              <dt><Icon size={20} strokeWidth={1.5} aria-hidden="true" />{i === 3 ? "Explorar" : label}</dt>
              <dd>{i === 3 ? <a href={value}>{label}</a> : value}</dd>
            </div>
          );
        })}
      </dl>
    </header>
  );
}

export function CaseReader({ chapters, children }: { chapters: string[][]; children: ReactNode }) {
  const [active, setActive] = useState("resumen");
  const links = [["resumen", "Resumen"], ...chapters];
  useEffect(() => {
    const sections = chapters.map(([id]) => document.getElementById(id));
    const update = () => {
      let current = "resumen";
      for (const section of sections) {
        if (section && section.getBoundingClientRect().top <= Math.max(130, innerHeight * .3)) current = section.id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [chapters]);
  return (
    <div className="story-reader">
      <nav aria-label="Índice del caso">
        {links.map(([id, label]) => (
          <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined}>{label}</a>
        ))}
      </nav>
      <div className="story-content" id="resumen">{children}</div>
    </div>
  );
}
