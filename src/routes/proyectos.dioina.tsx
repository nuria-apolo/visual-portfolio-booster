import { createFileRoute } from "@tanstack/react-router";
import { ArchiveGallery } from "@/components/ArchiveGallery";
import { CaseCover } from "@/components/CaseStory";
import { SiteFooter } from "@/components/SiteFooter";
import { absoluteAssetUrl } from "@/lib/seo";
import { useEffect, useState } from "react";
import "@/components/dioina.css";
import notes from "@/assets/dioina/0.webp";
import comparison from "@/assets/dioina/1.webp";
import nameplate from "@/assets/dioina/2.webp";
import cr from "@/assets/dioina/3.webp";
import proverb from "@/assets/dioina/4.webp";
import show from "@/assets/dioina/5.webp";
import poster from "@/assets/dioina/6.webp";
import leaflet from "@/assets/dioina/muvim.webp";

const title = "Dioína · Prueba la tipografía | Srta Serifa";
const description = "Escribe con Dioína, una tipografía para titulares inspirada en Bodoni y Didot. De los primeros bocetos al MuVIM y TypoMad.";
const url = absoluteAssetUrl("/proyectos/dioina");
const image = absoluteAssetUrl(cr);

export const Route = createFileRoute("/proyectos/dioina")({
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
      "@context": "https://schema.org", "@type": "VisualArtwork", name: "Dioína",
      description, image, url, artform: "Diseño tipográfico",
      creator: { "@id": absoluteAssetUrl("/sobre-mi#nuria-lopez") },
    }) }],
  }),
  component: Dioina,
});

const chapters = [
  {
    title: "Tres maneras de dibujar una a",
    text: "En mi cuaderno del verano de 2014 hay una a que ocupa casi una página. Al lado anoté dos referentes, Bodoni y Didot, y un propósito para la segunda versión de Dioína. Quería abrir más el ojo de la letra y ver cómo se leía en pantalla.",
    photos: [
      { src: notes, size: [1500, 1060] as const, alt: "Cuaderno abierto con bocetos y anotaciones de la versión 2.0 de Dioína" },
      { src: comparison, size: [1500, 1060] as const, alt: "Comparación de la a minúscula en Bodoni, Didot y Dioína" },
    ],
  },
  {
    title: "Lo que pasa entre dos letras",
    text: "Me interesaba lo que ocurría al juntar una letra con otra. En «crio», por ejemplo, la curva de la c sube, dibuja un bucle y acaba en la r. Es una de las ligaduras que exploré para los titulares.",
    photos: [
      { src: proverb, size: [800, 500] as const, alt: "Prueba de composición del refrán Quien se va sin ser echado, vuelve sin ser llamado" },
      { src: nameplate, size: [1500, 1060] as const, alt: "El nombre Dioina en blanco sobre fondo pardo" },
      { src: poster, size: [2200, 1238] as const, alt: "Cartel rojo de Dioína con el alfabeto, los números y las ligaduras en blanco" },
    ],
  },
  {
    title: "Cada letra cuenta una historia",
    text: "En 2014, Dioína formó parte de «Cada letra cuenta una historia. Diseño de tipografía en España desde 1990», en el MuVIM de València. En la foto de la sala, entre el público, se alcanza a ver el cartel rojo. Dioína también participó en TypoMad, en Madrid.",
    photos: [
      { src: show, size: [2048, 1366] as const, alt: "Visitantes ante los carteles tipográficos del MuVIM, con Dioína en la fila inferior" },
      { src: leaflet, size: [1686, 1208] as const, alt: "Folleto de Cada letra cuenta una historia en el MuVIM, 2014" },
    ],
  },
];

const sample = "Cada letra cuenta una historia";
function Tester() {
  const [text, setText] = useState(sample);
  const [initialSize, setInitialSize] = useState(96);
  const [customSize, setSize] = useState<number>();
  useEffect(() => {
    const fit = () => setInitialSize(Math.min(96, Math.max(32, Math.round(window.innerWidth / 10))));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);
  const size = customSize ?? initialSize;
  const [spacing, setSpacing] = useState(0);
  const [red, setRed] = useState(true);
  return (
    <section className="ks-panel dio-test" id="probar" aria-label="Probador de Dioína">
      <div className="dio-tools">
        <label>Tamaño · {size} px
          <input type="range" min="24" max="180" value={size} onChange={e => setSize(+e.target.value)} />
        </label>
        <label>Espaciado · {spacing}%
          <input type="range" min="-5" max="20" value={spacing} onChange={e => setSpacing(+e.target.value)} />
        </label>
        <button aria-pressed={red} onClick={() => setRed(!red)}>Invertir color</button>
        <button onClick={() => { setSize(undefined); setSpacing(0); setText(sample); setRed(true); }}>Restablecer</button>
      </div>
      <textarea className="dio-sample" aria-label="Escribe aquí con Dioína" data-red={red}
        style={{ fontSize: size, letterSpacing: spacing / 100 + "em" }}
        value={text} onChange={e => setText(e.target.value)} spellCheck={false}
        onFocus={e => { if (text === sample) e.target.select(); }} placeholder="Escribe aquí" />
      <small>Escribe sobre la muestra para probar Dioína Free. Esta versión no activa las ligaduras del cartel.</small>
    </section>
  );
}

function Dioina() {
  return (
    <>
      <main className="ks-story dioina">
        <CaseCover title="Dioína" image={cr}
          alt="La palabra crio en Dioína con la ligadura entre la c y la r"
          summary="Una moderna display ideal para títulos y frases con jolgorio. Así presenté Dioína en su cartel. La diseñé pensando en esas pocas palabras que, por su tamaño, te dejan ver hasta el último remate.&#10;&#10;Dioína participó en «Cada letra cuenta una historia», en el MuVIM de València, y en TypoMad, en Madrid."
          facts={[["Diseño", "Nuria López"], ["Estilo", "Serif display"], ["Exposiciones", "MuVIM y TypoMad"]]}
          action={["Probar Dioína ↓", "#probar"]} />
        <Tester />
        <ArchiveGallery chapters={chapters} />
        <nav className="ks-panel ks-next" aria-label="Más proyectos">
          <a href="/proyectos#archivo">← Volver al archivo</a>
          <a href="/proyectos/dulces-conventos">Dulces Conventos →</a>
        </nav>
      </main>
      <SiteFooter variant="floating" />
    </>
  );
}
