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
    images: [balance, spending, identity, karma],
    tags: ["Diseño de producto", "Finanzas en pareja"],
    ai: true,
    story: "Diseñé una app para que las parejas vean cuánto aporta cada persona y qué parte de sus ingresos dedica a los gastos comunes.",
  },
  "/proyectos/aprende-historia-del-arte": {
    images: [interfaceArt, art, museum, tablet],
    tags: ["Educación", "Arquitectura de información"],
    ai: true,
    story: "Organicé la historia del arte para que puedas empezar por un cuadro y descubrir qué ocurría a su alrededor cuando se pintó.",
  },
  "/proyectos/blind-words": {
    images: [blind, hands, relief, book],
    tags: ["Tipografía", "Accesibilidad"],
    ai: false,
    story: "Probé distintos relieves hasta encontrar una forma de leer la misma página con los ojos y con las manos.",
  },
};

export function CasePreview({ project }: { project: { href?: string; title: string } }) {
  const item = galleries[project.href as keyof typeof galleries];
  if (!item) return (
    <div className="book-preview">
      <div aria-hidden="true" className="case-stage sky">
        {["Café", "Amor", "Relatos", "Papel"].map(tag => <span key={tag}>{tag}</span>)}
        <img src={coffee} alt="" draggable={false} loading="lazy" />
      </div>
      <h3 className="case-name">{project.title} ↗</h3>
      <p className="case-story">Conté una historia de amor a través de 23 maneras de preparar café.</p>
      <div className="case-fields">Autopublicación · Ilustración · Diseño editorial</div>
    </div>
  );
  return (
    <>
      <div className="case-summary">
        <div>
          <div className="case-heading">
            <h3>{project.title}</h3>
            {item.ai && <span className="case-ai">✦ Proyecto con IA</span>}
          </div>
          <div className="case-topics">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        </div>
        <p>{item.story}</p>
        <span className="case-more">↗ Más</span>
      </div>
      <div className="case-strip">
        {item.images.map(src => (
          <span key={src}><img src={src} alt="" draggable={false} loading="lazy" /></span>
        ))}
      </div>
    </>
  );
}
