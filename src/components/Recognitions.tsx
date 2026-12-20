import { apoloAwards, awards, mediaMentions, printPublications } from "@/data/recognitions";

const groups = [
  {
    title: "Apolo",
    count: apoloAwards.reduce((sum, a) => sum + a.count, 0),
    description: "reconocimientos del equipo",
    links: [
      ...Array.from({ length: 3 }, (_, i) => ({
        label: apoloAwards
          .slice(i * 2, i * 2 + 2)
          .map((a) => a.name + " ×" + a.count)
          .join(" · "),
      })),
      { label: "Mi papel en Apolo", href: "/rol#premios" },
    ],
  },
  {
    title: "Blind Words",
    count: awards.length,
    description: "2 premios y 1 selección como finalista",
    links: [
      { label: "Gaudeamus Projecta · 1.er premio", href: awards[1].href },
      { label: "Premios AAD · Estudiante", href: awards[2].href },
      { label: "Acento G · Finalista", href: awards[0].href },
    ],
  },
  {
    title: "Medios",
    count: mediaMentions.length,
    description: "menciones de Blind Words",
    links: [
      ...mediaMentions.filter((m) =>
        ["Domestika", "Experimenta", "La Criatura Creativa"].includes(m.label),
      ),
      { label: "Ver todas las menciones", href: "/proyectos/blind-words#blind-media-title" },
    ],
  },
  {
    title: "Publicaciones impresas",
    count: printPublications.length,
    description: "ediciones con Blind Words",
    links: printPublications.map((p) => ({ label: p.title, href: p.href })),
  },
];

export function Recognitions() {
  return (
    <section className="recognitions" aria-labelledby="recognitions-title">
      <h2 id="recognitions-title">Algunos reconocimientos</h2>
      <div>
        {groups.map((group) => (
          <article key={group.title}>
            <h3>{group.title}</h3>
            <strong>{group.count}</strong>
            <span>{group.description}</span>
            <ul>
              {group.links.map((item) => (
                <li key={item.label}>
                  {"href" in item ? (
                    <a href={item.href}>
                      {item.label}
                      <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    item.label
                  )}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
