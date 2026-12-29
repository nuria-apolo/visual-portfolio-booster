import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useRef, useState } from "react";
import karma from "@/assets/karma-home.jpg";
import art from "@/assets/aprende-historia-arte-mockup-home.webp";
import blind from "@/assets/blind-words-case/blind-01-retouched.webp";
import tactile from "@/assets/blind-words-case/blind-05-retouched.webp";
import coffee from "@/assets/treinta-home.jpg";

import historyPanel from "@/assets/karma-gallery-reference.png";
import group from "@/assets/karma-gastos-compartidos-grupo.png";
import identity from "@/assets/karma.svg";
import museum from "@/assets/aprende-historia-arte-project.png";
import interfaceArt from "@/assets/aprende-historia-arte-interface.png";
import tablet from "@/assets/aprende-historia-arte-photo.png";
import relief from "@/assets/blind-words-case/blind-04-retouched.webp";
import book from "@/assets/blind-words-case/blind-06-retouched.webp";
import hands from "@/assets/blind-words-case/blind-08-retouched.webp";

import karmaPreview from "@/assets/case-previews/karma.webp";
import historyPanelPreview from "@/assets/case-previews/historyPanel.webp";
import groupPreview from "@/assets/case-previews/group.webp";
import artPreview from "@/assets/case-previews/art.webp";
import museumPreview from "@/assets/case-previews/museum.webp";
import tabletPreview from "@/assets/case-previews/tablet.webp";
import interfaceArtPreview from "@/assets/case-previews/interfaceArt.webp";

const previews: Record<string, string> = {
  [karma]: karmaPreview,
  [historyPanel]: historyPanelPreview,
  [group]: groupPreview,
  [art]: artPreview,
  [museum]: museumPreview,
  [tablet]: tabletPreview,
  [interfaceArt]: interfaceArtPreview,
};

const galleries = {
  "/proyectos/karma-financiero": {
    image: karma,
    images: [
      [karma, "Registro de gastos en pareja"],
      [historyPanel, "Historial reciente y desglose de gastos e ingresos"],
      [group, "Cuatro amigos consultan sus móviles"],
      [identity, "Símbolo de Karma Financiero"],
    ],
    palette: "karma",
    tags: ["Diseño de producto", "Finanzas en pareja"],
    ai: true,
    story: "Diseñé una app para que las parejas vean cuánto aporta cada persona y qué parte de sus ingresos dedica a los gastos comunes.",
  },
  "/proyectos/aprende-historia-del-arte": {
    image: art,
    images: [[art, "Inicio de Aprende Historia del Arte"], [museum, "Ilustración del museo"], [tablet, "Consulta desde una tableta"], [interfaceArt, "Buscador de obras"]],
    palette: "arte",
    tags: ["Educación", "Arquitectura de información"],
    ai: true,
    story: "Organicé la historia del arte para que puedas empezar por un cuadro y descubrir qué ocurría a su alrededor cuando se pintó.",
  },
  "/proyectos/blind-words": {
    image: tactile,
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
  return (
    <a className="portfolio-card" href={project.href}>
      <div className="case-cover">
        <img src={item?.image ?? coffee} alt="" draggable={false} loading="lazy" />
        {item?.ai && <span className="case-ai"><span aria-hidden="true">✦</span> Proyecto con IA</span>}
      </div>
      <h3 className="case-title">{project.title}</h3>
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

function GalleryImage({ src, alt, enlarged = false }: { src: string; alt: string; enlarged?: boolean }) {
  const url = enlarged ? src : previews[src] ?? src;
  const priority = enlarged || src === karma;
  if (src === historyPanel) {
    return (
      <svg className="karma-panel" viewBox="429 185 393 368" role="img" aria-label={alt}>
        <image href={url} width="1618" height="632" />
      </svg>
    );
  }
  return <img className={src === identity ? "karma-mark" : undefined} src={url} alt={alt} draggable={false} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} />;
}

function CaseGallery({ images, title }: { images: string[][]; title: string }) {
  const isKarma = images[0][0] === karma;
  const [viewport, api] = useEmblaCarousel({
    loop: true,
    watchFocus: false,
    breakpoints: isKarma ? {
      "(min-width: 781px)": {
        loop: false,
        containScroll: false,
        align: (width, slide, index) => (width - slide) * index / (images.length - 1),
      },
    } : {},
  });
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const viewer = useRef<HTMLDialogElement>(null);

  // Embla disables looping when the other three slides cannot fill the viewport.
  const move = useCallback((step: number) => {
    if (!api) return;
    const target = (api.selectedScrollSnap() + step + images.length) % images.length;
    api.scrollTo(target, reduced());
  }, [api, images.length]);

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
      if (event.deltaX > 0) move(1);
      else move(-1);
    }
    node.addEventListener("wheel", wheel, { passive: false });
    return () => {
      api.off("select", sync).off("reInit", sync);
      node.removeEventListener("wheel", wheel);
    };
  }, [api, move]);

  function reduced() {
    return document.documentElement.hasAttribute("data-reduce") || matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  const controls = (
    <div className="gallery-controls">
      <button type="button" aria-label="Imagen anterior" onClick={() => move(-1)}>←</button>
      <span aria-live="polite">{active + 1} / {images.length}</span>
      <button type="button" aria-label="Imagen siguiente" onClick={() => move(1)}>→</button>
    </div>
  );

  return (
    <div className="case-gallery" data-karma={isKarma || undefined} role="group" aria-label={`Imágenes de ${title}`}
      onKeyDown={event => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.stopPropagation();
        event.preventDefault();
        if (event.key === "ArrowRight") move(1);
        else move(-1);
      }}>
      <div ref={viewport} className="gallery-window">
        <div className="case-strip">
          {images.map(([src, alt], i) => (
            <button type="button" key={src} tabIndex={active === i ? 0 : -1}
              aria-current={active === i} aria-label={`${active === i ? "Ampliar" : "Ver"} ${alt}`}
              onClick={() => {
                if (active !== i) return api?.scrollTo(i, reduced());
                setExpanded(true);
                viewer.current?.showModal();
              }}>
              <GalleryImage src={src} alt={alt} />
            </button>
          ))}
        </div>
      </div>
      {controls}
      <dialog ref={viewer} onClose={() => {
        setExpanded(false);
        api?.slideNodes()[api.selectedScrollSnap()]?.focus({ preventScroll: true });
      }} aria-label={title} className="gallery-lightbox">
        <button type="button" aria-label="Cerrar imagen" onClick={() => viewer.current?.close()}>×</button>
        {expanded && <GalleryImage enlarged src={images[active][0]} alt={images[active][1]} />}
        {controls}
      </dialog>
    </div>
  );
}
