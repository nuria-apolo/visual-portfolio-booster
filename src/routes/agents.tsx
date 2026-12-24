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
        <PortfolioText markdown={markdown} />
      </main>
      <SiteFooter variant="floating" />
    </div>
  );
}

// The portfolio uses headings, paragraphs, bullet lists and inline links.
function inlineLinks(text: string) {
  return text.split(/(\[[^\]]+\]\((?:https:\/\/|mailto:)[^)]+\))/g).map((part, i) => {
    const link = part.match(/^\[(.+)\]\((.+)\)$/);
    return link ? <a key={i} href={link[2]} className="underline underline-offset-4">{link[1]}</a> : part.replace(/ $/, "\u00a0").replace(/^ /, "\u00a0");
  });
}

function PortfolioText({ markdown }: { markdown: string }) {
  return markdown.trim().split(/^##? /m).filter(Boolean).map((section) => {
    const [title, ...blocks] = section.trim().split(/\n\n+/);
    return (
      <section key={title} className="mt-4 grid gap-5 rounded-3xl bg-white p-6 md:grid-cols-[1fr_2fr] md:p-12">
        <h2>{title}</h2>
        <div className="max-w-[68ch] space-y-4 leading-relaxed [overflow-wrap:anywhere]">
          {blocks.map((block, i) => block.startsWith("- ") ? (
            <ul key={i} className="list-disc space-y-3 pl-5">
              {block.split(/\n- /).map((item, j) => <li key={j}>{inlineLinks(item.replace(/^- /, ""))}</li>)}
            </ul>
          ) : <p key={i}>{inlineLinks(block)}</p>)}
        </div>
      </section>
    );
  });
}
