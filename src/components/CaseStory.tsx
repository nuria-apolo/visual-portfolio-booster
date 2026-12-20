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
