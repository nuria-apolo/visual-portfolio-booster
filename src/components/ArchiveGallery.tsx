import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";

type Photo = { src: string; alt: string; fillFrame?: boolean; size?: readonly [number, number] };
type Chapter = { title: string; text: string; photos: Photo[] };

export function ArchiveGallery({ chapters }: { chapters: Chapter[] }) {
  const viewer = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const photos = chapters.flatMap(chapter => chapter.photos);
  const move = (step: number) => setIndex(i => (i + step + photos.length) % photos.length);

  function thumbnail(photo: Photo) {
    const [width, height] = photo.size ?? [1500, 1060];
    return (
      <button type="button" className="relative min-w-0 overflow-hidden rounded-2xl cursor-zoom-in"
        key={photo.src} aria-label={"Ampliar · " + photo.alt}
        style={photo.size ? { flex: width / height } : undefined}
        onClick={() => { setIndex(photos.indexOf(photo)); viewer.current?.showModal(); }}>
        <img src={photo.src} alt={photo.alt} loading="lazy" width={width} height={height}
          className={`${photo.size ? "block rounded-[inherit]" : ""} w-full motion-safe:transition-transform duration-500 hover:scale-[1.025] ${photo.fillFrame ? "h-full object-cover" : ""}`} />
        <Maximize2 aria-hidden="true" size={36} className="absolute right-3 bottom-3 rounded-full bg-white text-black p-2" />
      </button>
    );
  }

  return (
    <>
      {chapters.map(({ title, text, photos: pair }, i) => (
        <section key={title} className="ks-panel archive-chapter" id={i === 0 ? "galeria" : undefined}>
          <div className="grid gap-4 mb-7 md:grid-cols-2">
            <h2>{title}</h2>
            <p className="max-w-[60ch]">{text}</p>
          </div>
          {pair.every(photo => photo.size) ? (
            <div className="grid gap-4">
              {pair.length % 2 === 1 && thumbnail(pair[0])}
              {Array.from({ length: Math.floor(pair.length / 2) }, (_, row) => {
                const start = pair.length % 2 + row * 2;
                return (
                  <div className="grid gap-4 sm:flex" key={pair[start].src}>
                    {pair.slice(start, start + 2).map(thumbnail)}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 sm:[&>button:first-child:nth-last-child(odd)]:col-span-full">
              {pair.map(thumbnail)}
            </div>
          )}
        </section>
      ))}
      <dialog ref={viewer} aria-label="Galería del proyecto" className="gallery-lightbox"
        onKeyDown={event => {
          if (event.key === "ArrowRight") move(1);
          if (event.key === "ArrowLeft") move(-1);
        }}>
        <button type="button" aria-label="Cerrar imagen" onClick={() => viewer.current?.close()}><X /></button>
        <img src={photos[index].src} alt={photos[index].alt} loading="lazy" />
        <div className="gallery-controls">
          <button type="button" aria-label="Imagen anterior" onClick={() => move(-1)}><ArrowLeft /></button>
          <span aria-live="polite">{index + 1} / {photos.length}</span>
          <button type="button" aria-label="Imagen siguiente" onClick={() => move(1)}><ArrowRight /></button>
        </div>
      </dialog>
    </>
  );
}
