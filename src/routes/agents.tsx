import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter } from "@/components/SiteFooter";
import { getAgentDocument } from "@/lib/agent-content";

export const Route = createFileRoute("/agents")({
  loader: () => getAgentDocument("/")!.markdown,
  head: () => ({
    meta: [{ title: "Portfolio en Markdown para agentes | Srta Serifa" }],
    links: [
      { rel: "canonical", href: "https://srtaserifa.es/agents" },
      { rel: "alternate", type: "text/markdown", href: "/srtaserifa.md" },
    ],
  }),
  component: Agents,
});

function Agents() {
  const markdown = Route.useLoaderData();
  return (
    <div className="editorial-page">
      <main>
        <header className="contact-heading">
          <div>
            <nav className="book-breadcrumbs" aria-label="Migas de pan">
              <a href="/">Inicio</a> / <span aria-current="page">Para agentes</span>
            </nav>
            <h1>srtaserifa.md</h1>
            <p className="mt-4 max-w-lg">Mi portfolio en texto. Puedes descargarlo o pasarle el enlace a tu asistente de IA para consultar mis proyectos, servicios y artículos.</p>
          </div>
          <div className="about-hero-actions">
            <a className="about-hero-button" href="/srtaserifa.md" download>Descargar .md ↓</a>
            <a className="about-hero-button" href="/llms.txt">Índice de la web ↗</a>
          </div>
        </header>
        <section aria-label="Contenido del archivo Markdown" className="mt-4 rounded-3xl bg-white p-6 md:p-12">
          <pre className="mx-auto max-w-[85ch] whitespace-pre-wrap text-sm leading-6 [overflow-wrap:anywhere]">{markdown}</pre>
        </section>
      </main>
      <SiteFooter variant="floating" />
    </div>
  );
}
