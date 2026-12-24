import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useRef, useState } from "react";
import karma from "@/assets/karma-home.jpg";
import art from "@/assets/aprende-historia-arte-mockup-home.webp";
import blind from "@/assets/blind-words-case/blind-01-retouched.webp";
import coffee from "@/assets/treinta-home.jpg";

import balance from "@/assets/karma-detail-balance.jpg";
import spending from "@/assets/karma-product-in-use-v2.webp";
import identity from "@/assets/karma-brand-system.jpg";
import museum from "@/assets/aprende-historia-arte-project.png";
import interfaceArt from "@/assets/aprende-historia-arte-interface.png";
import tablet from "@/assets/aprende-historia-arte-photo.png";
import relief from "@/assets/blind-words-case/blind-04-retouched.webp";
import book from "@/assets/blind-words-case/blind-06-retouched.webp";
import hands from "@/assets/blind-words-case/blind-08-retouched.webp";

const galleries = {
  "/proyectos/karma-financiero": {
    image: karma, tone: "lime", chips: ["Pareja", "Fintech", "Balance", "UX"],
    images: [[spending, "Balance de la pareja en el móvil"], [identity, "Sistema visual de Karma"], [karma, "Registro de gastos en pareja"], [balance, "Detalle de las aportaciones"]],
    palette: "karma",
    tags: ["Diseño de producto", "Finanzas en pareja"],
    ai: true,
    story: "Diseñé una app para que las parejas vean cuánto aporta cada persona y qué parte de sus ingresos dedica a los gastos comunes.",
  },
  "/proyectos/aprende-historia-del-arte": {
    image: art, tone: "peach", chips: ["Obras", "Épocas", "Atlas", "Museos"],
    images: [[art, "Inicio de Aprende Historia del Arte"], [museum, "Ilustración del museo"], [tablet, "Consulta desde una tableta"], [interfaceArt, "Buscador de obras"]],
    palette: "arte",
    tags: ["Educación", "Arquitectura de información"],
    ai: true,
    story: "Organicé la historia del arte para que puedas empezar por un cuadro y descubrir qué ocurría a su alrededor cuando se pintó.",
  },
  "/proyectos/blind-words": {
    image: blind, tone: "lilac", chips: ["Braille", "Papel", "Relieve", "Tacto"],
    images: [[hands, "Lectura táctil de Blind Words"], [relief, "Detalle de los puntos en relieve"], [book, "Encuadernación y páginas interiores"], [blind, "Composición tipográfica"]],
    palette: "blind",
    tags: ["Tipografía", "Accesibilidad"],
    ai: false,
    story: "Probé distintos relieves hasta encontrar una forma de leer la misma página con los ojos y con las manos.",
  },
};

type PreviewProject = { href?: string; title: string };
type Gallery = (typeof galleries)[keyof typeof galleries];

function Topics({ item }: { item: Gallery }) {
  return (
    <ul className="case-topics" data-palette={item.palette} aria-label="Áreas del proyecto">
      {item.tags.map(tag => <li key={tag}>{tag}</li>)}
    </ul>
  );
}

export function HomeCaseCard({ project }: { project: PreviewProject }) {
  const item = galleries[project.href as keyof typeof galleries];
  const chips = item?.chips ?? ["Café", "Amor", "Relatos", "Papel"];
  return (
    <a className="portfolio-card" href={project.href}>
      <div aria-hidden="true" className={`case-stage ${item?.tone ?? "sky"}`}>
        {chips.map(tag => <span key={tag}>{tag}</span>)}
        <img src={item?.image ?? coffee} alt="" draggable={false} loading="lazy" />
      </div>
      <h3 className="case-name">{project.title} ↗</h3>
      <p className="case-story">{item?.story ?? "Conté una historia de amor a través de 23 maneras de preparar café."}</p>
      {item ? <Topics item={item} /> : <div className="case-fields">Autopublicación · Ilustración · Diseño editorial</div>}
    </a>
  );
}

export function CasePreview({ project }: { project: PreviewProject }) {
  const item = galleries[project.href as keyof typeof galleries];
  if (!item) return <a href={project.href}>{project.title}</a>;
  return (
    <>
      <a className="case-summary" href={project.href}>
        <div>
          <div className="case-heading">
            <h3>{project.title}</h3>
            {item.ai && <span className="case-ai">✦ Proyecto con IA</span>}
          </div>
          <Topics item={item} />
        </div>
        <p>{item.story}</p>
        <span className="case-more">↗ Más</span>
      </a>
      <CaseGallery images={item.images} title={project.title} />
    </>
  );
}

function CaseGallery({ images, title }: { images: string[][]; title: string }) {
  const [viewport, api] = useEmblaCarousel({ loop: true, align: "center", watchFocus: false });
  const [active, setActive] = useState(0);
  const viewer = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!api) return;
    const sync = () => {
      const index = api.selectedScrollSnap();
      setActive(index);
      if (api.rootNode().contains(document.activeElement)) {
        api.slideNodes()[index]?.focus({ preventScroll: true });
      }
    };
    sync();
    api.on("select", sync).on("reInit", sync);
    const node = api.rootNode();
    let last = -Infinity;
    function wheel(event: WheelEvent) {
      if (event.ctrlKey || !event.cancelable || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      if (performance.now() - last < 420) return;
      last = performance.now();
      if (event.deltaX > 0) api?.scrollNext(reduced());
      else api?.scrollPrev(reduced());
    }
    node.addEventListener("wheel", wheel, { passive: false });
    return () => {
      api.off("select", sync).off("reInit", sync);
      node.removeEventListener("wheel", wheel);
    };
  }, [api]);

  function reduced() {
    return document.documentElement.hasAttribute("data-reduce") || matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  const controls = (
    <div className="gallery-controls">
      <button type="button" aria-label="Imagen anterior" onClick={() => api?.scrollPrev(reduced())}>←</button>
      <span aria-live="polite">{active + 1} / {images.length}</span>
      <button type="button" aria-label="Imagen siguiente" onClick={() => api?.scrollNext(reduced())}>→</button>
    </div>
  );

  return (
    <div className="case-gallery" role="group" aria-label={`Imágenes de ${title}`}
      onKeyDown={event => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.stopPropagation();
        event.preventDefault();
        if (event.key === "ArrowRight") api?.scrollNext(reduced());
        else api?.scrollPrev(reduced());
      }}>
      <div ref={viewport} className="gallery-window">
        <div className="case-strip">
          {images.map(([src, alt], i) => (
            <button type="button" key={src} tabIndex={active === i ? 0 : -1}
              aria-current={active === i} aria-label={`${active === i ? "Ampliar" : "Ver"} ${alt}`}
              onClick={() => active === i ? viewer.current?.showModal() : api?.scrollTo(i, reduced())}>
              <img src={src} alt={alt} draggable={false} loading="lazy" />
            </button>
          ))}
        </div>
      </div>
      {controls}
      <dialog ref={viewer} onClose={() => api?.slideNodes()[api.selectedScrollSnap()]?.focus({ preventScroll: true })} aria-label={title} className="gallery-lightbox">
        <button type="button" aria-label="Cerrar imagen" onClick={() => viewer.current?.close()}>×</button>
        <img src={images[active][0]} alt={images[active][1]} loading="lazy" />
        {controls}
      </dialog>
    </div>
  );
}
