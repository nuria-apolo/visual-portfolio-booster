import { useEffect, useRef, useState, type CSSProperties } from "react";

// Título, autoría o sello, resumen, papel, tinta, ancho y alto del lomo y portada.
const books = [
  ["Logo Modernism", "Jens Müller y R. Roger Remington", "¿Cuánto se puede quitar de un dibujo antes de que deje de reconocerse? Este archivo de marcas modernas reúne círculos, letras y símbolos para comparar cómo distintos diseñadores resolvieron el mismo problema.", "#df3927", "white", 59, 271, "logo-modernism"],
  ["Big Type", "Counter-Print", "Aquí las letras hacen el trabajo de la imagen. Una colección de identidades y piezas gráficas en las que el tamaño y el peso de la tipografía cambian el tono del mensaje.", "#ffe512", "#003d43", 51, 253, "big-type"],
  ["Soviet Logos", "Rokas Sutkaitis", "Una colección de logotipos soviéticos que invita a mirar cómo se representaban fábricas, instituciones y productos en una economía planificada. Fíjate en cómo una inicial se convierte en una herramienta.", "#efe5cf", "#111", 44, 162, "soviet-logos"],
  ["The Process Is the Inspiration", "House Industries", "El estudio abre sus archivos para contar de dónde salen sus tipografías y objetos. Entre bocetos, rótulos y piezas terminadas se ve cómo una afición puede acabar dando forma a un proyecto.", "#312721", "#ffe4a0", 51, 248, "house-industries"],
  ["Drawing Attention", "Victionary", "¿Qué le aporta una ilustración a una marca? Los proyectos del libro permiten seguir un mismo lenguaje de dibujo desde el envase hasta el escaparate.", "#ad3029", "white", 35, 223, "drawing-attention"],
  ["Sunday Suns", "Tad Carpenter", "Cada domingo, Tad Carpenter se propone hacer un sol. Cambia la técnica, el material o el punto de vista y vuelve a empezar. El libro recoge las posibilidades que aparecen al repetir una consigna tan sencilla.", "#ff7040", "#542116", 43, 211, "sunday-suns"],
  ["Logo Beginnings", "Jens Müller", "Un recorrido por los primeros pasos de la identidad gráfica moderna. Al comparar marcas antiguas con otras que todavía reconocemos, se descubre qué detalles han sobrevivido a décadas de rediseños.", "#004e98", "white", 62, 278, "logo-beginnings"],
  ["Trademarks & Symbols of the World 2", "Yasaburo Kuwayama", "Un repertorio internacional de marcas y símbolos. Ver tantos signos juntos permite comparar cómo cambia la lectura de una figura al variar el contorno, el ritmo o el espacio vacío.", "#e3eaf1", "#17212f", 55, 259, "trademarks-2"],
  ["日本ジュースクロニクル", "Nihon Natsukashii Taizen · equipo editorial", "Una crónica de las bebidas japonesas a través de sus envases. Botellas, latas y etiquetas cuentan cómo han cambiado los gustos y la forma de representar un sabor.", "#006747", "#fff4a7", 25, 187, "juice-chronicle"],
  ["Los elementos del diseño", "Timothy Samara", "Un manual para entender cómo se relacionan texto, imagen, color y espacio. Sus ejemplos ayudan a detectar por qué una composición resulta clara y otra se hace difícil de leer.", "#fcf4da", "#272219", 39, 240, "elementos"],
  ["Diseño gráfico. Nuevos fundamentos", "Ellen Lupton y Jennifer Cole Phillips", "Ejercicios visuales para explorar la escala, las capas, la textura y el ritmo. Una invitación a cambiar una sola variable y observar qué ocurre con el conjunto.", "#eee9df", "#111", 41, 231, "nuevos-fundamentos"],
  ["¿Quieres publicar una revista?", "Angharad Lewis", "Desde encontrar lectores hasta decidir cómo distribuir cada número, este libro recorre las decisiones editoriales, económicas y de diseño que sostienen una revista independiente.", "#edc2c7", "#392024", 33, 224, "revista"],
  ["Diseño, maquetación y composición", "David Dabner", "Una guía práctica para organizar una página. Recorre las decisiones que dirigen la mirada del lector, desde la elección de una retícula hasta el contraste entre titulares y texto.", "#ffb54d", "#381e14", 32, 217, "maquetacion"],
  ["Design School", "Steven Heller y Lita Talarico", "Una selección de ejercicios planteados en escuelas de diseño de distintos países. Cada encargo se puede leer como un reto propio antes de ver cómo lo resolvieron los estudiantes.", "#ae1736", "white", 41, 247, "design-school"],
  ["Typography Essentials", "Ina Saltz", "Un recorrido de la letra a la página. Los ejemplos muestran cómo el espaciado, la longitud de línea y la jerarquía afectan tanto a la lectura como a la personalidad de un texto.", "#ffdf36", "#222", 38, 248, "typography-essentials"],
  ["Crear iconos", "Felix Sockwell y Emily Potts", "El paso del boceto a un símbolo que se entiende a tamaño diminuto. Los ejemplos muestran cómo unos pocos cambios en el trazo pueden cambiar lo que leemos en un icono.", "#eee9de", "#b52d29", 34, 249, "crear-iconos"],
  ["Pensar con imágenes", "Enric Jardí", "¿Cómo entendemos una metáfora visual sin que nadie nos la explique? Jardí analiza imágenes que juegan con nuestras expectativas y con lo que ya sabemos del mundo.", "#afc8cf", "#182830", 35, 213, "pensar-con-imagenes"],
  ["La sintaxis de la imagen", "Donis A. Dondis", "Una introducción al lenguaje visual que explica cómo percibimos el equilibrio, la tensión y el contraste. Sirve para poner palabras a lo que ocurre cuando una imagen nos llama la atención.", "#d58a45", "#211914", 44, 236, "sintaxis"],
  ["¿Cómo nacen los objetos?", "Bruno Munari", "Munari desmonta el proceso de diseñar en pasos que se pueden probar y revisar. Incluso preparar arroz verde le sirve para explicar cómo pasar de un problema a una solución.", "#20232e", "white", 53, 241, "objetos"],
  ["Designpedia", "Juan Gasca y Rafael Zaragoza", "Un repertorio de herramientas para investigar, generar ideas y probarlas. Se puede consultar según el momento del proyecto, desde entender a las personas hasta construir un primer prototipo.", "#262626", "white", 48, 225, "designpedia"],
  ["Un velero bergantín", "Luis García Montero", "¿Qué aprendemos cuando leemos un poema? García Montero defiende el lugar de la literatura en la educación y en la vida cotidiana. Leer nos permite ensayar otras maneras de mirar el mundo y de estar en él.", "#0965ab", "#ffcf64", 34, 214, "velero"],
  ["Diseñador / Ciudadano", "Milton Glaser", "En cuatro lecciones breves, Glaser se pregunta por la responsabilidad de quien diseña. ¿Qué encargos aceptarías? ¿Dónde pondrías el límite si tu trabajo pudiera convencer a alguien de algo en lo que tú no crees?", "#da213f", "white", 38, 228, "ciudadano"],
  ["Diseño desde Marte", "Cris Busquets", "Un manual para entender el oficio de diseñar productos digitales. Busquets recorre el trabajo que hay detrás de una interfaz, desde las primeras preguntas sobre el problema hasta la conversación con el equipo que va a construirla.", "#a23e30", "white", 44, 249, "marte"],
  ["Idea, producto y negocio", "Justo Hidalgo", "Una idea puede resolver un problema y aun así quedarse por el camino. Hidalgo explica cómo averiguar si merece la pena desarrollarla, convertirla en un producto y encontrar una forma de sostenerlo en el tiempo.", "#302776", "white", 39, 236, "idea-producto"],
  ["El diseño como storytelling", "Ellen Lupton", "¿Qué hace que quieras pasar una página o seguir explorando una pantalla? Lupton traslada recursos narrativos como el ritmo, la sorpresa y la tensión al diseño de objetos, espacios y experiencias.", "#181818", "white", 47, 253, "storytelling"],
  ["Good Services", "Lou Downe", "Pedir una cita puede llevar segundos. Cambiarla quizá exija tres llamadas. Downe propone quince principios para diseñar servicios que funcionen de principio a fin, incluso cuando algo sale mal.", "#ff5961", "#171717", 42, 226, "good-services"],
  ["Don’t Make Me Think, Revisited", "Steve Krug", "Cuando entramos en una web solemos buscar una pista que nos diga dónde pulsar. Krug explica cómo hacer que esas pistas sean claras y cómo detectar las dudas observando a otras personas usar la interfaz.", "#822a24", "white", 39, 220, "krug"],
] as const;

export function BioBooks() {
  const shelf = useRef<HTMLDivElement>(null);
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(false);

  useEffect(() => {
    const row = shelf.current!;
    const update = () => {
      setCanGoBack(row.scrollLeft > 1);
      setCanGoForward(row.scrollLeft + row.clientWidth < row.scrollWidth - 1);
    };
    const observer = new ResizeObserver(update);
    observer.observe(row);
    row.addEventListener("scroll", update);
    return () => {
      observer.disconnect();
      row.removeEventListener("scroll", update);
    };
  }, []);

  function move(direction: number) {
    const row = shelf.current!;
    row.scrollBy({ left: direction * row.clientWidth * 0.8 });
  }

  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const [title, author, summary, , , , , cover] = books[index ?? 0];

  return (
    <section id="mis-recomendaciones" className="bio-books" aria-labelledby="books-title">
      <div className="books-heading">
        <h2 id="books-title">Mis recomendaciones</h2>
        {(canGoBack || canGoForward) && (
          <div className="photo-controls">
            <button type="button" aria-label="Libros anteriores" disabled={!canGoBack} onClick={() => move(-1)}>←</button>
            <button type="button" aria-label="Libros siguientes" disabled={!canGoForward} onClick={() => move(1)}>→</button>
          </div>
        )}
      </div>
      <div className="book-shelf" ref={shelf}>
        <div className="book-row">
          {books.map(([name, , , color, ink, width, height], i) => (
            <button key={name} type="button" className="book-spine" aria-haspopup="dialog"
              onClick={() => {
                setIndex(i);
                dialog.current?.showModal();
              }}
              style={{
                "--paper": color, color: ink, flex: width, height: height / 3 + "%",
                "--type": Math.min(width * .55, height / (name.length * .62 + 4)) / 9 + "cqw",
              } as CSSProperties}>
              <span>{name}</span>
              <small aria-hidden="true">{["✳", "●", "✦", "◐", "✺"][i % 5]}</small>
            </button>
          ))}
        </div>
      </div>
      <dialog ref={dialog} className="book-note" onClose={() => setIndex(null)} aria-labelledby="book-name" aria-describedby="book-summary"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}>
        <div>
          <button type="button" aria-label="Cerrar ficha" onClick={() => dialog.current?.close()}>×</button>
          {index !== null && (
            <img key={cover} src={`/libros-bio/${cover}.webp`} alt={`Portada de ${title}`} />
          )}
          <h3 id="book-name">{title}</h3>
          <p>{author}</p>
          <p id="book-summary">{summary}</p>
        </div>
      </dialog>
    </section>
  );
}
