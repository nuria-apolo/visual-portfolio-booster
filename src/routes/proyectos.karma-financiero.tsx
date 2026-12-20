import { createFileRoute } from "@tanstack/react-router";
import { KarmaFinancieroCaseStudy } from "@/components/KarmaFinancieroCaseStudy";
import karmaApp from "@/assets/karma-app.png";
import { absoluteAssetUrl } from "@/lib/seo";

export const Route = createFileRoute("/proyectos/karma-financiero")({
  head: () => ({
    meta: [
      { title: "Karma Financiero: app de gastos en pareja | Srta Serifa" },
      {
        name: "description",
        content:
          "Karma Financiero ordena ingresos, gastos y objetivos compartidos sin hojas de cálculo ni discusiones. Caso de producto de Núria López, Srta Serifa.",
      },
      { property: "og:title", content: "Karma Financiero: app de gastos en pareja | Srta Serifa" },
      { name: "twitter:title", content: "Karma Financiero: app de gastos en pareja | Srta Serifa" },
      {
        property: "og:description",
        content:
          "Karma Financiero ordena ingresos, gastos y objetivos compartidos sin hojas de cálculo ni discusiones. Caso de producto de Núria López, Srta Serifa.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://srtaserifa.es/proyectos/karma-financiero" },
      { property: "og:image", content: absoluteAssetUrl(karmaApp) },
    ],
    links: [{ rel: "canonical", href: "https://srtaserifa.es/proyectos/karma-financiero" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          "@id": "https://srtaserifa.es/proyectos/karma-financiero#software",
          name: "Karma Financiero",
          description:
            "Karma Financiero ordena ingresos, gastos y objetivos compartidos sin hojas de cálculo ni discusiones. Caso de producto de Núria López, Srta Serifa.",
          applicationCategory: "FinanceApplication",
          operatingSystem: "Web",
          creator: { "@id": "https://srtaserifa.es/sobre-mi#nuria-lopez" },
          url: "https://srtaserifa.es/proyectos/karma-financiero",
          keywords: ["Brand Systems", "Digital Product", "Fintech"],
        }),
      },
    ],
  }),
  component: KarmaFinancieroPage,
});

function KarmaFinancieroPage() {
  return <KarmaFinancieroCaseStudy />;
}
