import { useEffect, useId, useRef, useState } from "react";
import portraitNuria from "@/assets/portrait-nuria-drawing.jpg";

// Overlap the pencil strokes so the last pass uncovers the entire illustration.
const colorPasses = Array.from({ length: 10 }, (_, band) => {
  const x = band * 104;
  const path = Array.from({ length: 180 }, (_, i) => {
    const right = i % 2;
    const px = x + right * 125 + 9 * Math.sin(i * 3.8 + band);
    const py = i * 8 - 68 - right * 42;
    return (i ? "L" : "M") + px.toFixed(1) + " " + py;
  }).join(" ");
  return { path, delay: 850 + Math.abs(band - 4.5) * 145 + band * 17 };
});

export function AnimatedBioPortrait() {
  const figure = useRef<HTMLElement>(null);
  const maskId = useId();
  const [drawing, setDrawing] = useState(0);

  useEffect(() => {
    const element = figure.current;
    if (!element || !window.IntersectionObserver) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setDrawing((previous) => previous || 1);
      },
      { threshold: 0.3 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className="bio-drawing" ref={figure}>
      <div className="bio-drawing-image">
        <img
          src={portraitNuria}
          alt="Retrato ilustrado de Núria López con gafas y jersey amarillo"
          width={1023}
          height={1280}
        />
        {drawing > 0 && (
          <svg
            key={drawing}
            className="bio-drawing-sketch"
            viewBox="0 0 1023 1280"
            preserveAspectRatio="xMidYMin slice"
            aria-hidden="true"
          >
            <defs>
              <mask id={maskId}>
                <rect width="1023" height="1280" fill="#fff" />
                <g className="bio-drawing-reveal" fill="none" stroke="#000" strokeLinecap="round">
                  {colorPasses.map(({ path, delay }) => (
                    <path
                      key={delay}
                      d={path}
                      pathLength="100"
                      strokeWidth="33"
                      strokeLinejoin="round"
                      style={{ animationDelay: delay + "ms" }}
                    />
                  ))}
                </g>
              </mask>
            </defs>
            <rect
              className="bio-drawing-paper"
              width="1023"
              height="1280"
              fill="#fff"
              mask={`url(#${maskId})`}
            />
            <g
              className="bio-drawing-lines"
              fill="none"
              stroke="#204ab4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <g className="bio-drawing-outline" strokeWidth="4">
                <path
                  pathLength="100"
                  d="M203 659 C258 561 256 437 302 304 C337 199 411 105 477 129 C500 108 548 118 583 140 C675 178 718 297 741 391 C774 523 780 583 807 652"
                />
                <path
                  pathLength="100"
                  d="M490 179 C452 192 430 243 407 303 C381 367 366 425 403 502 C436 555 485 577 519 585 C557 598 606 542 625 505 C646 465 654 406 648 360 C638 267 565 193 521 196"
                />
                <path
                  pathLength="100"
                  d="M206 652 C132 686 113 741 97 831 C77 955 62 1088 43 1260 M805 650 C878 689 894 743 914 838 C947 981 950 1106 976 1260"
                />
                <path
                  pathLength="100"
                  d="M403 497 C424 583 421 630 434 667 C464 686 526 685 565 669 C550 638 553 601 567 558"
                />
              </g>
              <g className="bio-drawing-details" stroke="#995018" strokeWidth="5">
                <path
                  pathLength="100"
                  d="M380 346 C414 328 439 317 479 325 C507 328 534 340 541 356 C542 377 523 413 506 421 C482 434 444 423 432 405 C420 388 412 351 420 340"
                />
                <path
                  pathLength="100"
                  d="M541 353 Q558 341 569 357 C581 338 598 334 626 336 C652 336 680 342 685 351 C676 382 660 415 645 427 C623 439 588 433 575 414 C567 400 561 368 569 357"
                />
                <path
                  pathLength="100"
                  d="M469 472 C506 459 535 481 596 474 C568 505 521 511 489 490 Q477 484 469 472"
                />
              </g>
            </g>
          </svg>
        )}
      </div>
      <a className="bio-role-note" href="/rol" aria-label="Mi rol en Apolo">
        <svg viewBox="0 0 202 108" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <g transform="translate(6 3) rotate(6) skewX(-12)">
            <path d="M7 36L12 4 20 30 33 4 34 36 M42 17L41 34Q41 38 45 34 M43 10l.5 -1 M58 18v18q3-20 10-18 M76 18c-9 0-10 22-2 18s8-20 2-18 M88 3l-2 29q0 7 5 2"/>
            <path d="M104 29q12-5 8-11c-8-5-16 26 0 16 M118 18v18q10-35 10-6 0 9 4 4 M142 37l10-32 6 31 M141 27l18-2 M165 18l-2 30 M165 25c9-18 17 10 0 10 M182 18c-9 0-10 22-2 18s8-20 2-18 M192 4l-2 29q0 6 4 1 M201 18c-8 0-10 22-2 18s8-20 2-18"/>
          </g>
          <path d="M20 79C38 105 93 100 86 76C82 62 57 66 66 75Q78 86 118 60L90 62M118 60L99 84"/>
        </svg>
      </a>
      <button
        type="button"
        className="bio-drawing-replay"
        onClick={() => setDrawing((previous) => previous + 1)}
      >
        <span aria-hidden="true">↻</span> Volver a dibujar
      </button>
    </figure>
  );
}
