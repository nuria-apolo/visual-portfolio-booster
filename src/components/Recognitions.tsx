import { useEffect, useRef } from "react";
import { apoloAwards, awards, mediaMentions, printPublications } from "@/data/recognitions";

const stickers = {
  trophy: (
    <>
      <path fill="#ffc600" d="M16 12H5Q5 29 20 29M40 12H51Q51 29 36 29" />
      <path fill="#ffc600" d="M14 7H42Q42 32 31 34V41H37L40 48H16L19 41H25V34Q14 32 14 7Z" />
      <path d="M19 41H37M20 12v5" stroke="white" />
    </>
  ),
  star: (
    <path
      fill="#c6a9ff"
      d="M25 6Q28 1 31 6L37 17L50 19Q55 20 51 25L42 34L44 47Q45 52 39 50L28 44L16 50Q11 52 12 46L14 34L5 25Q1 20 7 19L19 17Z"
    />
  ),
  speech: (
    <>
      <path
        fill="#4dd8a5"
        d="M16 7H40Q51 7 51 19V29Q51 40 39 40H27L13 50L15 40Q5 39 5 29V19Q5 7 16 7Z"
      />
      <path d="M46 3L49 1M52 9L55 8" />
    </>
  ),
  book: (
    <>
      <path fill="white" d="M9 10H45V46H9Z" />
      <path
        fill="#ff864b"
        d="M10 10Q10 5 16 5H43V39H16Q10 39 10 45ZM10 45Q10 50 16 50H46V45H17V44H43V39H16Q10 39 10 45Z"
      />
      <path d="M16 6V38M35 39V51L39 48L42 51V39" fill="#ffc600" />
    </>
  ),
};

function Sticker({ kind }: { kind: keyof typeof stickers }) {
  const y = kind === "star" ? 27 : kind === "trophy" ? 19 : 21;
  return (
    <svg
      className="recognition-sticker"
      aria-hidden="true"
      viewBox="0 0 56 56"
      fill="none"
      stroke="#181818"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {stickers[kind]}
      <g transform={`translate(28 ${y})`}>
        <path d="M-5 -2v2M5 -2v2M-4 4Q0 9 4 4" />
      </g>
    </svg>
  );
}
const groups = [
  {
    title: "Apolo",
    sticker: "trophy" as const,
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
    sticker: "star" as const,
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
    sticker: "speech" as const,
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
    sticker: "book" as const,
    count: printPublications.length,
    description: "ediciones con Blind Words",
    links: printPublications.map((p) => ({ label: p.title, href: p.href })),
  },
];

export function Recognitions() {
  const grid = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!grid.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("arrived");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.18 },
    );
    for (const card of grid.current.children) observer.observe(card);
    return () => observer.disconnect();
  }, []);
  return (
    <section className="recognitions" aria-labelledby="recognitions-title">
      <h2 id="recognitions-title">Algunos reconocimientos</h2>
      <div ref={grid}>
        {groups.map((group) => (
          <article key={group.title}>
            <h3>{group.title}</h3>
            <strong>
              {group.count}
              <Sticker kind={group.sticker} />
            </strong>
            <span>{group.description}</span>
            <ul>
              {group.links.map((item) => (
                <li key={item.label}>
                  {"href" in item ? (
                    <a
                      href={item.href}
                      {...(/^https?:/.test(item.href) && {
                        target: "_blank",
                        rel: "noopener noreferrer",
                      })}
                    >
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
