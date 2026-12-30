import { useEffect, useRef, useState } from "react";
import { Check, Volume2, VolumeX, Moon, Sun, RotateCcw, SlidersHorizontal, X } from "lucide-react";
import "./view-settings.css";

const tones = [
  ["Gris", "#f0f0f0"],
  ["Mantequilla", "#fff2bd"],
  ["Melocotón", "#ffddca"],
  ["Rosa", "#f9ddec"],
  ["Lavanda", "#e6deff"],
  ["Cielo", "#d9edff"],
  ["Menta", "#d5f3e5"],
] as const;
const accessOptions = { contrast: "Aumentar contraste", underline: "Subrayar enlaces", reduce: "Reducir movimiento" };
const defaults = { contrast: false, underline: false, reduce: false };
const key = "serifa-view-v1";
const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

export function ViewSettings() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [access, setAccess] = useState(defaults);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [volume, setVolume] = useState(0);
  const previousVolume = useRef(30);
  function changeVolume(value: number) {
    if (value) previousVolume.current = value;
    setVolume(value);
    window.dispatchEvent(new CustomEvent("serifa-volume", {detail:value}));
  }
  const [tone, setTone] = useState(0);
  const [width, setWidth] = useState(0);
  const [bounds, setBounds] = useState({ min: 0, max: 0 });
  useEffect(() => {
    function measure() {
      const max = Math.min(1800, document.documentElement.clientWidth - 48);
      setBounds({ min: Math.max(940, Math.round(max * 0.72)), max });
    }
    measure();
    window.addEventListener("resize", measure);
    try {
      setVolume(clamp(Number(localStorage.getItem("serifa-volume")) || 0, 0, 100));
      const saved = JSON.parse(localStorage.getItem(key) || "{}");
      setAccess({ contrast: saved.contrast === true, underline: saved.underline === true, reduce: saved.reduce === true });
      setDark(saved.dark === true);
      if (Number.isInteger(saved.tone) && tones[saved.tone]) setTone(saved.tone);
      if (Number.isFinite(saved.width)) setWidth(saved.width);
    } catch {}
    return () => window.removeEventListener("resize", measure);
  }, []);
  const adjustable = bounds.max > bounds.min + 50;
  const current = clamp(width || Math.min(1460, bounds.max), bounds.min, bounds.max);
  useEffect(() => {
    if (!bounds.max) return;
    const body = document.body;
    body.toggleAttribute("data-night", dark);
    if (tone)
      body.style.setProperty(
        "--portfolio-canvas",
        dark
          ? ["", "#373222", "#3d2c25", "#392634", "#302940", "#1e3041", "#19352e"][tone]
          : tones[tone][1],
      );
    if (adjustable && width) body.style.setProperty("--view-width", current + "px");
    try {
      if (width || tone || dark || Object.values(access).some(Boolean)) localStorage.setItem(key, JSON.stringify({ tone, width, dark, ...access }));
      else localStorage.removeItem(key);
    } catch {}
    return () => {
      body.style.removeProperty("--portfolio-canvas");
      body.style.removeProperty("--view-width");
      body.removeAttribute("data-night");
    };
  }, [bounds.max, current, adjustable, tone, width, dark, access]);
  useEffect(() => {
    if (!bounds.max) return;
    for (const [option, enabled] of Object.entries(access)) {
      document.documentElement.toggleAttribute("data-" + option, enabled);
    }
    document.documentElement.setAttribute("data-view-ready", "");
    return () => document.documentElement.removeAttribute("data-view-ready");
  }, [access, bounds.max]);
  useEffect(() => {
    if (bounds.max) window.dispatchEvent(new Event("serifa-motion"));
  }, [access.reduce, !!bounds.max]);
  useEffect(() => {
    if (!open) return;
    function outside(e: PointerEvent) {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <div
      ref={root}
      className="view-settings"
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        type="button"
        ref={trigger}
        className="view-trigger"
        aria-label="Personalizar vista"
        title="Personalizar vista"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={18} /> : <SlidersHorizontal size={18} />}
      </button>
      {open && (
        <section aria-label="Personalizar vista" className="view-panel">
          <div className="view-row">
            <strong>Apariencia</strong>
            <button
              type="button"
              title="Restablecer vista"
              aria-label="Restablecer vista"
              onClick={() => {
                setWidth(0);
                setTone(0);
                setDark(false);
                setAccess(defaults);
                changeVolume(0);
                window.dispatchEvent(new Event("serifa-reset"));
              }}
            >
              <RotateCcw size={17} />
            </button>
          </div>
          <div className="view-modes">
            <button type="button" aria-pressed={!dark} onClick={() => setDark(false)}>
              <Sun size={16} /> Claro
            </button>
            <button type="button" aria-pressed={dark} onClick={() => setDark(true)}>
              <Moon size={16} /> Oscuro
            </button>
          </div>
          <span>Color de fondo</span>
          <div className="view-tones">
            {tones.map(([name, color], i) => (
              <button
                type="button"
                key={name}
                title={name}
                aria-label={name}
                aria-pressed={tone === i}
                style={{ background: color }}
                onClick={() => setTone(i)}
              >
                {tone === i && <Check size={16} />}
              </button>
            ))}
          </div>
          {adjustable && (
            <label>
              <span className="view-row">
                Ancho de página <small>{width ? current + " px" : "Automático"}</small>
              </span>
              <input
                type="range"
                min={bounds.min}
                max={bounds.max}
                value={current}
                onChange={(e) => setWidth(+e.target.value)}
              />
            </label>
          )}
          <div className="sound-control">
            <button type="button" aria-label="Sonidos de interacción" aria-pressed={volume > 0}
              onClick={() => changeVolume(volume ? 0 : previousVolume.current)}>
              {volume ? <Volume2 size={17}/> : <VolumeX size={17}/>}
            </button>
            <label htmlFor="serifa-volume">Sonido</label>
            <input id="serifa-volume" type="range" min="0" max="100" value={volume}
              onChange={e => changeVolume(+e.target.value)}/>
            <small>{volume}%</small>
          </div>
          <button type="button" className="access-open" aria-haspopup="dialog" onClick={() => {
            setOpen(false);
            dialog.current?.showModal();
          }}>Accesibilidad <span aria-hidden="true">↗</span></button>
        </section>
      )}
      <dialog ref={dialog} className="access-dialog" aria-labelledby="access-title" onClose={() => trigger.current?.focus()}>
        <div className="view-row">
          <strong id="access-title">Accesibilidad</strong>
          <button type="button" aria-label="Cerrar accesibilidad" onClick={() => dialog.current?.close()}><X size={18}/></button>
        </div>
        {(Object.keys(accessOptions) as (keyof typeof defaults)[]).map(option => (
          <label key={option}>
            <input type="checkbox" checked={access[option]} onChange={event => setAccess({...access, [option]:event.target.checked})}/>
            {accessOptions[option]}
          </label>
        ))}
        <a href="/legal#accesibilidad" onClick={() => dialog.current?.close()}>Declaración de accesibilidad ↗</a>
      </dialog>
      {adjustable &&
        [-1, 1].map((side) => (
          <div
            key={side}
            aria-hidden="true"
            className={"view-grip " + (side === 1 ? "right-grip" : "left-grip")}
            onDoubleClick={() => setWidth(0)}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              e.currentTarget.dataset.start = String(
                (root.current?.closest(".portfolio-shell")?.clientWidth || current) -
                  2 * side * e.clientX,
              );
            }}
            onPointerMove={(e) => {
              if (e.currentTarget.hasPointerCapture(e.pointerId))
                setWidth(
                  clamp(
                    Math.round(Number(e.currentTarget.dataset.start) + 2 * side * e.clientX),
                    bounds.min,
                    bounds.max,
                  ),
                );
            }}
          />
        ))}
    </div>
  );
}

export function ColumnGrip({ initial }: { initial: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(initial);
  const min = initial - 9,
    max = initial + 8;
  useEffect(() => {
    const reset = () => setValue(initial);
    window.addEventListener("serifa-reset", reset);
    return () => window.removeEventListener("serifa-reset", reset);
  }, [initial]);
  useEffect(() => {
    const parent = ref.current!.parentElement!;
    if (value !== initial) parent.style.setProperty("--split", value + "%");
    return () => {
      parent.style.removeProperty("--split");
    };
  }, [initial, value]);
  return (
    <div
      ref={ref}
      className="column-grip"
      role="separator"
      aria-label="Ajustar columnas"
      aria-orientation="vertical"
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      tabIndex={0}
      title="Arrastra para ajustar · Doble clic para restablecer"
      onKeyDown={(e) => {
        if (["ArrowLeft", "ArrowRight", "Home"].includes(e.key)) {
          e.preventDefault();
          setValue(
            e.key === "Home" ? initial : clamp(value + (e.key === "ArrowLeft" ? -1 : 1), min, max),
          );
        }
      }}
      onDoubleClick={() => setValue(initial)}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        const box = e.currentTarget.parentElement!.getBoundingClientRect();
        e.currentTarget.dataset.offset = String(e.clientX - box.left - (value * box.width) / 100);
      }}
      onPointerMove={(e) => {
        if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
        const box = e.currentTarget.parentElement!.getBoundingClientRect();
        setValue(
          clamp(
            Math.round(
              ((e.clientX - box.left - Number(e.currentTarget.dataset.offset)) * 1000) / box.width,
            ) / 10,
            min,
            max,
          ),
        );
      }}
    />
  );
}
