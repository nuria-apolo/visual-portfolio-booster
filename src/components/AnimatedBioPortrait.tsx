import { useEffect, useId, useRef, useState } from "react";
import portraitNuria from "@/assets/portrait-nuria-drawing.jpg";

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
                  <path
                    pathLength="100"
                    strokeWidth="240"
                    d="M470 174 Q342 227 301 432 T234 838 Q225 1040 314 1270"
                  />
                  <path
                    pathLength="100"
                    strokeWidth="240"
                    d="M514 171 Q654 211 694 446 T749 829 Q791 1030 749 1285"
                  />
                  <path
                    pathLength="100"
                    strokeWidth="340"
                    d="M414 365 Q546 372 609 471 Q478 541 507 675 T509 1260"
                  />
                  <path pathLength="100" strokeWidth="246" d="M248 681 Q124 743 114 944 T92 1290" />
                  <path
                    pathLength="100"
                    strokeWidth="234"
                    d="M791 667 Q887 737 909 958 T936 1280"
                  />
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
