import karmaIcon from "@/assets/karma.svg";
import aprendeHistoriaArteMockup from "@/assets/aprende-historia-arte-mockup-home.webp";
import karmaApp from "@/assets/karma-app.png";
import { projects } from "@/data/projects";

type PersonalProject = {
  num: string;
  title: string;
  category: string;
  copy: string[];
  state: string;
  href?: string;
  image: string;
  alt: string;
  isIcon?: boolean;
};

const blindWordsProject = projects.find((project) => project.title === "Blind Words");

export const personalProjects: PersonalProject[] = [
  {
    num: "01",
    title: "Karma Financiero",
    category: "Diseño de producto · UX · Fintech",
    copy: [
      "¿Cómo saber qué es de cada uno, qué se comparte y cuánto queda por pagar?",
      "Diseñé Karma alrededor de espacios compartidos, cada uno con sus participantes y sus acuerdos de reparto. El caso explica cómo esa decisión se convirtió en un flujo para apuntar un gasto y entender el balance.",
    ],
    state: "En construcción",
    href: "/proyectos/karma-financiero",
    image: karmaApp,
    alt: "Pantalla de acceso de Karma Financiero",
  },
  {
    num: "02",
    title: "Aprende Historia del Arte",
    category: "Arquitectura de información · Diseño de contenidos · Educación",
    copy: [
      "Una plataforma gratuita para aprender Historia del Arte. Su navegación permite empezar por una obra o por una época y seguir aprendiendo a partir de lo que te llama la atención.",
    ],
    state: "Activo",
    href: "/proyectos/aprende-historia-del-arte",
    image: aprendeHistoriaArteMockup,
    alt: "Portada actual de Aprende Historia del Arte en una tablet sobre un asiento naranja",
  },
  blindWordsProject
    ? {
        num: "03",
        title: blindWordsProject.title,
        category: "Investigación · Accesibilidad · Tipografía",
        copy: [
          "¿Puede una misma pieza leerse con los ojos y con las manos? Una investigación que conecta el alfabeto latino y el braille mediante tipografía, pruebas de relieve y prototipos editoriales.",
        ],
        state: "Finalizado",
        href: "/proyectos/blind-words",
        image: blindWordsProject.image,
        alt: blindWordsProject.alt,
      }
    : {
        num: "03",
        title: "Blind Words",
        category: "Contenido pendiente de completar",
        copy: ["Descripción pendiente de completar."],
        state: "Contenido pendiente de completar",
        image: karmaIcon,
        alt: "",
        isIcon: !blindWordsProject,
      },
];
