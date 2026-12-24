import karma from "@/assets/karma-home.jpg";
import art from "@/assets/aprende-historia-arte-mockup-home.webp";
import blind from "@/assets/blind-words-case/blind-01-retouched.webp";
import coffee from "@/assets/treinta-home.jpg";

const previews = {
  "/proyectos/karma-financiero": {
    image: karma, tone: "lime", tags: ["Pareja", "Fintech", "Balance", "UX"],
    story: "Diseñé una app para que las parejas vean cuánto aporta cada persona y qué parte de sus ingresos dedica a los gastos comunes.",
    details: "Diseño de producto · Experiencia de usuario · Finanzas en pareja · IA",
  },
  "/proyectos/aprende-historia-del-arte": {
    image: art, tone: "peach", tags: ["Obras", "Épocas", "Atlas", "Museos"],
    story: "Organicé la historia del arte para que puedas empezar por un cuadro y descubrir qué ocurría a su alrededor cuando se pintó.",
    details: "Arquitectura de información · Diseño de contenidos · Educación · IA",
  },
  "/proyectos/blind-words": {
    image: blind, tone: "lilac", tags: ["Braille", "Papel", "Relieve", "Tacto"],
    story: "Probé distintos relieves hasta encontrar una forma de leer la misma página con los ojos y con las manos.",
    details: "Investigación · Tipografía · Accesibilidad · Diseño editorial",
  },
  "/publicaciones/treinta-mililitros": {
    image: coffee, tone: "sky", tags: ["Café", "Amor", "Relatos", "Papel"],
    story: "Conté una historia de amor a través de 23 maneras de preparar café.",
    details: "Autopublicación · Ilustración · Diseño editorial",
  },
};

export function CasePreview({ project, duplicate = false }: {
  project: { href?: string; title: string; image: string; category: string };
  duplicate?: boolean;
}) {
  const item = previews[project.href as keyof typeof previews];
  const Title = duplicate ? "div" : "h3";
  return (
    <>
      <div aria-hidden="true" className={`case-stage ${item?.tone ?? ""}`}>
        {item?.tags.map(tag => <span key={tag}>{tag}</span>)}
        <img src={item?.image ?? project.image} alt="" draggable={false} loading="lazy" />
      </div>
      <Title className="case-name">{project.title} ↗</Title>
      <p className="case-story">{item?.story}</p>
      <div className="case-fields">{item?.details ?? project.category}</div>
    </>
  );
}
