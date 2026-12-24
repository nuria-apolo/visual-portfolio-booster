import { useEffect, useRef } from "react";

export function useFallingTags<T extends HTMLElement = HTMLDivElement>(areas = false) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const field = ref.current;
    const card = areas ? field : field?.parentElement;
    if (!field || !card) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const tags = Array.from(field.querySelectorAll<HTMLElement>(areas ? "a" : ".construction-tag"));
    let disposed = false;
    let stop = () => {};

    const start = async () => {
      if (motion.matches || document.documentElement.hasAttribute("data-reduce")) return;
      const [{ default: Matter }] = await Promise.all([import("matter-js"), document.fonts.ready]);
      if (disposed || motion.matches || document.documentElement.hasAttribute("data-reduce")) return;
      const { Bodies, Body, Composite, Engine } = Matter;
      let frame = 0;
      let events = new AbortController();
      function drop() {
        if (!field || !card) return;
        cancelAnimationFrame(frame);
        events.abort();
        events = new AbortController();
        const { signal } = events;
        const box = field.getBoundingClientRect();
        const bounds = card.getBoundingClientRect();
        const stacked = !areas && getComputedStyle(card).gridTemplateColumns.split(" ").length === 1;
        const left = stacked ? bounds.left + card.clientLeft - box.left : 0;
        const right = bounds.left + card.clientLeft + card.clientWidth - box.left;
        const ceiling = bounds.top + card.clientTop - box.top;
        const floor = ceiling + card.clientHeight;
        const width = right - left;
        field.style.clipPath = `inset(${ceiling}px ${box.width-right}px ${box.height-floor}px ${left}px)`;
        field.dataset.physics = "on";
        const engine = Engine.create({ enableSleeping: true, positionIterations: 10 });
        engine.gravity.y = 1.65;
        const wall = { isStatic: true, restitution: 0.42 };
        Composite.add(engine.world, [
          Bodies.rectangle(left + width/2, floor + 30, width + 120, 60, wall),
          Bodies.rectangle(left - 30, ceiling + card.clientHeight/2, 60, card.clientHeight + 400, wall),
          Bodies.rectangle(right + 30, ceiling + card.clientHeight/2, 60, card.clientHeight + 400, wall),
        ]);
        const pieces = tags.map((tag, index) => {
          const w = tag.offsetWidth, h = tag.offsetHeight;
          const style = getComputedStyle(tag);
          const fraction = areas ? ((index * 5) % tags.length + .5) / tags.length : (parseFloat(style.getPropertyValue("--pile-x")) + 50) / 100;
          const x = left + w/2 + fraction * (width - w);
          const body = Bodies.rectangle(x, ceiling - Math.hypot(w, h)/2, w, h, {
            chamfer: { radius: h * (tag.classList.contains("construction-tag-icon") ? .25 : .49) },
            restitution: .53, friction: .46, frictionAir: .009,
          });
          Body.setAngle(body, (areas ? (index % 2 ? 30 : -30) : parseFloat(style.getPropertyValue("--tag-r"))) * Math.PI / 360);
          Body.setVelocity(body, { x: (Math.random() - .5) * 3, y: 1 });
          Body.setAngularVelocity(body, (Math.random() - .5) * .045);
          return { tag, body, w, h, pill: areas || tag.classList.contains("construction-tag-pill") };
        });
        // Fixed steps keep impacts consistent across screen refresh rates.
        let previous = performance.now(), elapsed = 0, tick = 0, count = 0;
        let until = 720;
        let drag: { piece: typeof pieces[number]; id: number; x: number; y: number;
          startX: number; startY: number; dx: number; dy: number; active: boolean } | undefined;
        let suppressClick = false;
        field.addEventListener("dragstart", e => e.preventDefault(), { signal });
        field.addEventListener("pointerdown", e => {
          if (!e.isPrimary || e.button !== 0 || drag || !(e.target instanceof Element)) return;
          suppressClick = false;
          const piece = pieces.find(p => p.tag.contains(e.target as Node));
          if (!piece) return;
          const rect = field.getBoundingClientRect();
          drag = { piece, id: e.pointerId, startX: e.clientX, startY: e.clientY,
            x: piece.body.position.x, y: piece.body.position.y,
            dx: piece.body.position.x + rect.left - e.clientX,
            dy: piece.body.position.y + rect.top - e.clientY, active: false };
          // Capture on the link itself so an ordinary tap still navigates.
          (e.target.closest("a") ?? piece.tag).setPointerCapture(e.pointerId);
        }, { signal });
        field.addEventListener("pointermove", e => {
          if (!drag || drag.id !== e.pointerId) return;
          if (!drag.active && Math.hypot(e.clientX-drag.startX, e.clientY-drag.startY) < 6) return;
          drag.active = true;
          suppressClick = true;
          drag.piece.tag.dataset.dragging = "true";
          const rect = field.getBoundingClientRect();
          drag.x = e.clientX - rect.left + drag.dx;
          drag.y = e.clientY - rect.top + drag.dy;
          if (!frame) {
            previous = performance.now();
            frame = requestAnimationFrame(animate);
          }
        }, { signal });
        const release = (e: PointerEvent) => {
          if (!drag || drag.id !== e.pointerId) return;
          delete drag.piece.tag.dataset.dragging;
          drag = undefined;
          until = tick + 720;
        };
        field.addEventListener("pointerup", release, { signal });
        field.addEventListener("pointercancel", release, { signal });
        field.addEventListener("lostpointercapture", release, { signal });
        field.addEventListener("click", e => {
          if (suppressClick && e.detail) {
            e.preventDefault();
            e.stopPropagation();
            suppressClick = false;
          }
        }, { signal, capture: true });
        signal.addEventListener("abort", () => {
          if (drag) delete drag.piece.tag.dataset.dragging;
        });
        function animate(now: number) {
          frame = 0;
          elapsed += Math.min(64, now - previous);
          previous = now;
          while (elapsed >= 1000/60) {
            if (count < pieces.length && tick % 10 === 0) {
              Composite.add(engine.world, pieces[count++].body);
            }
            if (drag?.active) {
              const { body } = drag.piece;
              Matter.Sleeping.set(body, false);
              const halfW = (body.bounds.max.x - body.bounds.min.x) / 2;
              const halfH = (body.bounds.max.y - body.bounds.min.y) / 2;
              const x = Math.max(left + halfW, Math.min(right - halfW, drag.x));
              const y = Math.max((stacked ? 0 : ceiling) + halfH, Math.min(floor - halfH, drag.y));
              // Drive velocity, not position, so neighbouring bodies still collide.
              Body.setVelocity(body, Matter.Vector.mult(
                { x: x - body.position.x, y: y - body.position.y },
                Math.min(.38, 15 / Math.max(1, Math.hypot(x-body.position.x, y-body.position.y)))
              ));
              Body.setAngularVelocity(body, body.angularVelocity * .7);
            }
            Engine.update(engine, 1000/60);
            // Keep labels readable while allowing icons to tumble freely.
            for (const { body, pill } of pieces) {
              if (!pill || body.isSleeping) continue;
              const tilt = Math.abs(body.angle);
              if (tilt > 1.15 && body.angle * body.angularVelocity > 0) {
                Body.setAngularVelocity(body, -body.angularVelocity * .35);
              }
              if (tilt > 1.32) Body.setAngle(body, Math.sign(body.angle) * 1.32);
            }
            elapsed -= 1000/60;
            tick++;
          }
          for (const { tag, body, w, h } of pieces) {
            // On narrow screens the falling pieces pass behind the introduction.
            tag.style.opacity = stacked ? String(Math.min(1, Math.max(.15, .15 + body.position.y / h))) : "";
            tag.style.transform = `translate(${body.position.x-w/2}px,${body.position.y-h/2}px) rotate(${body.angle}rad)`;
          }
          if (drag?.active || (tick < until && (count < pieces.length || pieces.some(p => !p.body.isSleeping)))) {
            frame = requestAnimationFrame(animate);
          }
        }
        frame = requestAnimationFrame(animate);
      }
      const observer = new ResizeObserver(drop);
      const watchSize = () => {
        observer.observe(card);
        if (field !== card) observer.observe(field);
      };
      const visibility = areas ? new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        visibility?.disconnect();
        watchSize();
      }) : null;
      if (visibility) visibility.observe(field);
      else watchSize();
      stop = () => {
        visibility?.disconnect();
        observer.disconnect();
        cancelAnimationFrame(frame);
        events.abort();
        delete field.dataset.physics;
        field.style.removeProperty("clip-path");
        tags.forEach(tag => {
          tag.style.removeProperty("transform");
          tag.style.removeProperty("opacity");
        });
      };
    };
    function reset() { stop(); void start(); }
    void start();
    window.addEventListener("serifa-motion", reset);
    motion.addEventListener("change", reset);
    return () => {
      disposed = true;
      stop();
      window.removeEventListener("serifa-motion", reset);
      motion.removeEventListener("change", reset);
    };
  }, [areas]);
  return ref;
}
