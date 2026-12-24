import "./case-story.css";
export function Shot({ src, caption }: { src: string; caption: string }) {
  return (
    <figure>
      <img src={src} alt={caption} loading="lazy" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function Decision({
  id,
  label,
  title,
  children,
}: {
  id: string;
  label: string;
  title: string;
  children: string;
}) {
  return (
    <section id={id} className="ks-panel ks-decision">
      <div>
        <span>{label}</span>
        <h2>{title}</h2>
      </div>
      <p>{children}</p>
    </section>
  );
}

type CasePoint = { label: string; text: string; target: string };

export function CaseOverview({ points }: { points: [CasePoint, CasePoint, CasePoint] }) {
  return (
    <nav className="ks-panel case-overview" aria-label="Resumen del proyecto">
      {points.map(({ label, text, target }) => (
        <a key={target} href={"#" + target}>
          <span>{label} <span aria-hidden="true">↓</span></span>
          {text}
        </a>
      ))}
    </nav>
  );
}
