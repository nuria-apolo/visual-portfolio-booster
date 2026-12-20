import { useRef, useState } from "react";
import cafe from "@/assets/bio-fotos/cafe.webp";
import ventana from "@/assets/bio-fotos/ventana.webp";
import bebe from "@/assets/bio-fotos/bebe.webp";
import cascos from "@/assets/bio-fotos/cascos.webp";
import gato from "@/assets/bio-fotos/gato.webp";
import paseo from "@/assets/bio-fotos/paseo.webp";
import sushi from "@/assets/bio-fotos/sushi.webp";
import anden from "@/assets/bio-fotos/anden.webp";

const photos = [
  [gato, "Gato naranja estirando la pata sobre la cama", "Mi gata se llama Leia, como la princesa", "#7241d8"],
  [ventana, "Una calle soleada vista desde el estudio", "Soy astronauta en Apolo", "#1661cf"],
  [cafe, "Mi rincón del café", "Me encanta el café", "#96451d"],
  [bebe, "Pies de bebé sobre el regazo", "Soy mamá de dos nenes preciosos", "#b72165"],
  [cascos, "Dos cascos de moto frente al mar", "Soy motorista (de paquete)", "#147050"],
  [paseo, "Paseo en pareja entre las dunas", "Un paseo en buena compañía", "#245abd"],
  [sushi, "Sushi para compartir", "Me encanta el sushi", "#bd3918"],
  [anden, "Con el carrito en el andén 9¾", "¡Me encanta Harry Potter!", "#713dae"],
];

export function BioPhotos() {
  const [selected, select] = useState<string | null>(null);
  const rail = useRef<HTMLDivElement>(null);
  const drag = useRef<number | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  function move(direction: number) {
    const row = rail.current;
    if (!row) return;
    const step = (row.children[1] as HTMLElement).offsetLeft - (row.children[0] as HTMLElement).offsetLeft;
    row.scrollBy({ left: direction * step });
  }

  return (
    <section id="fuera-del-portatil" className="bio-photos" aria-labelledby="about-closing-title">
      <span>Cuando cierro el portátil</span>
      <div className="photo-heading">
        <h2 id="about-closing-title">Sigo diseñando,<br /> pero de otra manera.</h2>
        <div className="photo-controls">
          <span>Arrastra las fotos</span>
          <button type="button" aria-label="Foto anterior" disabled={edges.start} onClick={() => move(-1)}>←</button>
          <button type="button" aria-label="Foto siguiente" disabled={edges.end} onClick={() => move(1)}>→</button>
        </div>
      </div>
      <div
        ref={rail}
        className="photo-rail"
        tabIndex={0}
        role="group"
        aria-label="Fotos personales. Usa las flechas para desplazarte."
        onScroll={({ currentTarget: row }) => {
          select(null);
          const start = row.scrollLeft <= 1;
          const end = row.scrollLeft + row.clientWidth >= row.scrollWidth - 1;
          if (start !== edges.start || end !== edges.end) setEdges({ start, end });
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") select(null);
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          move(event.key === "ArrowRight" ? 1 : -1);
        }}
        onPointerDown={(event) => {
          if (event.pointerType !== "mouse" || event.button !== 0) return;
          const row = event.currentTarget;
          drag.current = event.clientX + row.scrollLeft;
          row.setPointerCapture(event.pointerId);
          row.classList.add("dragging");
        }}
        onPointerMove={(event) => {
          if (drag.current !== null) event.currentTarget.scrollLeft = drag.current - event.clientX;
        }}
        onLostPointerCapture={(event) => {
          drag.current = null;
          event.currentTarget.classList.remove("dragging");
        }}
      >
        {photos.map(([src, alt, comment, color]) => (
          <button
            key={src}
            type="button"
            className="photo-card"
            aria-pressed={selected === src}
            onClick={() => select(selected === src ? null : src)}
            onBlur={() => select(null)}
          >
            <img src={src} alt={alt} loading="lazy" draggable={false} />
            <span className="photo-note" style={{ backgroundColor: color }}>
              <svg aria-hidden="true" viewBox="0 0 24 26" fill={color} stroke="white" strokeWidth="1.6" strokeLinejoin="round">
                <path d="M2 2 22 15 12 16 7 24Z" />
              </svg>
              {comment}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
