import { useState } from "react";

const sheets = [
  ["01", "Titulares", "Jolgorio", "Una moderna display"],
  ["02", "Ligaduras", "cr  ch  cl", "De una letra a otra"],
  ["03", "Acentos", "ÁÉÍÓÚ", "A Coruña · Cádiz · París"],
  ["04", "Cifras", "1.234,56", "N.º 04  /  12:45  /  28 €"],
  ["05", "Signos", "¿Qué tal?", "¡Muy bien, gracias!"],
];

export function DioinaSpecimen() {
  const [i, change] = useState(0);
  const [num, category, word, caption] = sheets[i];
  return (
    <section className="ks-panel dio-section" id="muestras" aria-label="Espécimen de Dioína Display">
      <nav className="dio-nav" aria-label="Dioína">
        <a href="#muestras">Espécimen</a><a href="#probar">Probador</a>
        <a href="#glifos">Glifos</a><a href="#galeria">Proceso</a>
      </nav>
      <div className="dio-sheet" data-sheet={num} aria-live="polite">
        <div><span>Srta Serifa</span><span>Dioína Display  /  Regular</span></div>
        <strong>{word}</strong>
        <span>{caption}</span>
        <div><span>{category}</span><span>{num} / 05</span></div>
      </div>
      <div className="dio-switch">
        <button aria-label="Lámina anterior" onClick={() => change((i + sheets.length - 1) % sheets.length)}>←</button>
        {sheets.map(([id, label], n) => <button key={id} aria-pressed={i === n} onClick={() => change(n)}>{label}</button>)}
        <button aria-label="Lámina siguiente" onClick={() => change((i + 1) % sheets.length)}>→</button>
      </div>
    </section>
  );
}

const groups = [
  ["Letras", Array.from("ABCDEFGHIJKLMNÑOPQRSTUVWXYZabcdefghijklmnñopqrstuvwxyz")],
  ["Acentos", Array.from("ÁÉÍÓÚÜÀÈÌÒÙÂÊÎÔÛÃÕÇÅÄËÏÖŸĀČĎĚĞŁŇŐŘŠŮŰŽáéíóúüàèìòùâêîôûãõçåäëïöÿāčěğłňőřšůűž")],
  ["Cifras y signos", Array.from("0123456789¼½¾€£¥$%&@#¡!¿?«»“”‘’.,…:;—–()[]{}*†‡←↑→↓↔↕▪▲▼◆●")],
  ["Ligaduras", ["fi","fl","ff","ffi","ffl","cr","ci","ch","cl","ri","im","gt","fj"]],
] as const;

export function DioinaGlyphs() {
  const [tab, select] = useState(3);
  const [glyph, show] = useState("cr");
  return (
    <section className="ks-panel dio-section" id="glifos">
      <h2>Glifos</h2>
      <div className="dio-switch">
        {groups.map(([name, list], n) => <button key={name} aria-pressed={tab === n}
          onClick={() => { select(n); show(list[0]); }}>{name}</button>)}
      </div>
      <div className="dio-grid">
        <div className="dio-detail"><strong>{glyph}</strong>
          <small>{glyph.length > 1 ? glyph.split("").join(" + ") : "U+" + glyph.charCodeAt(0).toString(16).toUpperCase().padStart(4, "0")}</small>
        </div>
        <div className="dio-keys">
          {groups[tab][1].map(char => <button key={char} aria-pressed={char === glyph} onClick={() => show(char)}>{char}</button>)}
        </div>
      </div>
    </section>
  );
}
