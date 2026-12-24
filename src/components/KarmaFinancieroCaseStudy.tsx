import { useState } from "react";
import { KarmaIdentityBoard, KarmaComponentsBoard } from "./KarmaVisualBoards";
import karmaProductInUse from "@/assets/karma-product-in-use-v2.webp";
import { SiteFooter } from "@/components/SiteFooter";
import karmaDetailSubscriptions from "@/assets/karma-detail-subscriptions.jpg";
import karmaDetailBalance from "@/assets/karma-detail-balance.jpg";
import icon from "@/assets/karma.svg";
import karmaBusinessBlueprint from "@/assets/karma-business-blueprint.jpg";
import karmaUserJourney from "@/assets/karma-user-journey.jpg";
import karmaIdeationDashboard from "@/assets/karma-ideation-dashboard.png";
import karmaInformationArchitecture from "@/assets/karma-information-architecture.png";
import karmaPersonalSharedAccounts from "@/assets/karma-personal-shared-accounts.jpg";
import karmaSpaceArchitecture from "@/assets/karma-space-architecture.jpg";
import { Shot, Decision } from "./CaseStory";

import "./karma-product.css";

const chapters = [
  ["contexto", "El problema"],
  ["ideacion", "Los espacios"],
  ["reparto", "El reparto"],
  ["producto", "El balance"],
  ["diseno", "Identidad e interfaz"],
  ["aportacion", "Qué validaría"],
];

function SplitExample() {
  const [share, setShare] = useState(60);
  const [paid, setPaid] = useState(true);
  const mine = (120 * share) / 100;
  const other = 120 - mine;
  return (
    <section className="kp-demo ks-panel" aria-label="Simulación de una compra compartida">
      <div>
        <span className="kp-label">Ejemplo interactivo</span>
        <h3>Compra de casa · 120 €</h3>
        <fieldset>
          <legend>¿Quién adelantó el dinero?</legend>
          <div className="ks-switch">
            {["Yo", "Alex"].map((name, i) => (
              <button key={name} aria-pressed={paid === (i === 0)} onClick={() => setPaid(i === 0)}>
                {name}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>¿Cómo lo repartís? (tú / Alex)</legend>
          <div className="ks-switch">
            {[50, 60, 70].map((n) => (
              <button key={n} aria-pressed={share === n} onClick={() => setShare(n)}>
                {n}/{100 - n}
              </button>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="kp-receipt" aria-live="polite" aria-atomic="true">
        <span className="kp-label">Para saldar la cuenta</span>
        <strong>
          {paid ? "Alex te debe" : "Debes a Alex"} {paid ? other : mine} €
        </strong>
        <div className="kp-bar" aria-hidden="true">
          <div style={{ width: share + "%" }} />
        </div>
        <div className="kp-parts">
          <span>Tu parte · {mine} €</span>
          <span>Alex · {other} €</span>
        </div>
        <p>
          {paid ? "Has adelantado" : "Alex ha adelantado"} los 120 €.{" "}
          {paid ? "Recuperas la parte de Alex." : "Solo tienes que devolver tu parte."}
        </p>
      </div>
    </section>
  );
}

export function KarmaFinancieroCaseStudy() {
  return (
    <>
      <main className="ks-story kp">
        <header id="intro" className="ks-panel kp-hero">
          <div>
            <div className="kp-label">
              <img src={icon} alt="" /> <a href="/proyectos">Proyectos</a> / Karma Financiero
            </div>
            <h1>Compartir gastos sin tener que ir a medias</h1>
            <p>
              Diseñé Karma Financiero para que las personas que comparten casa o viajan juntas
              puedan acordar un reparto y saber cuánto se deben.
            </p>
            <a
              className="kp-link"
              href="https://app.karmafinanciero.com/demo"
              target="_blank"
              rel="noreferrer"
            >
              Probar la demo ↗
            </a>
          </div>
          <img
            className="kp-cover"
            src={karmaProductInUse}
            alt="Resumen de gastos de Karma en un móvil. Simulación creada con IA con datos de ejemplo."
          />
          <dl>
            {[
              ["Mi rol", "Product Designer"],
              ["Alcance", "Investigación UX, interfaz e identidad visual"],
              ["Plataforma", "Web"],
              ["Estado", "En desarrollo · 2026"],
            ].map(([key, value]) => (
              <div key={key}>
                <dt className="kp-label">{key}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </header>
        <div className="kp-body">
          <nav aria-label="Índice del caso" className="kp-index">
            {chapters.map(([id, name], i) => (
              <a key={id} href={"#" + id}>
                <span>0{i + 1}</span> {name}
              </a>
            ))}
          </nav>
          <div className="kp-content">
            <Decision
              id="contexto"
              label="01 / El problema"
              title="He pagado 120 €. ¿Cuánto he gastado yo?"
            >
              Si adelanto la compra y hemos acordado un reparto del 60/40, de mi cuenta salen 120 €,
              pero mi parte son 72 €. Si Karma me enseña solo el cargo, tengo que calcular los 48 €
              que me deben. Quería que la interfaz hiciera visible esa diferencia.
            </Decision>
            <div className="kp-steps">
              <div>
                <h3>¿Con quién?</h3>
                <p>El espacio determina qué personas comparten el gasto.</p>
              </div>
              <div>
                <h3>¿Quién paga?</h3>
                <p>El pago indica quién adelantó el importe completo.</p>
              </div>
              <div>
                <h3>¿Cuánto me toca?</h3>
                <p>El acuerdo define la parte de cada persona y lo que queda pendiente.</p>
              </div>
            </div>
            <details className="ks-panel">
              <summary>Ver el recorrido desde el primer gasto hasta el balance</summary>
              <img
                src={karmaUserJourney}
                alt="Recorrido de uso de Karma Financiero"
                loading="lazy"
              />
            </details>
            <Decision
              id="ideacion"
              label="02 / Arquitectura de información"
              title="La misma pareja, dos cuentas distintas"
            >
              Puedo compartir el alquiler con Alex y viajar con Alex y otras dos personas. Si agrupo
              los gastos por persona, el hotel y el alquiler acaban juntos. Por eso organicé Karma
              en espacios. Cada uno reúne a sus miembros y conserva sus propios movimientos y
              acuerdos.
            </Decision>
            <Shot
              src={karmaPersonalSharedAccounts}
              caption="Personal y Lo nuestro. El selector permite cambiar de contexto antes de consultar el saldo."
            />
            <details className="ks-panel">
              <summary>Ver la arquitectura de información</summary>
              <img
                src={karmaInformationArchitecture}
                alt="Mapa de espacios y acciones de Karma"
                loading="lazy"
              />
            </details>
            <Decision
              id="reparto"
              label="03 / Interacción"
              title="Cambiar quién paga sin cambiar el acuerdo"
            >
              Separé dos decisiones que suelen confundirse. Prueba a cambiar quién pagó la compra.
              Tu parte sigue siendo la misma, pero cambia quién tiene que devolver dinero. Ahora
              mantén a la misma persona y modifica el porcentaje.
            </Decision>
            <SplitExample />
            <Decision
              id="producto"
              label="04 / Jerarquía de la información"
              title="¿Cuánto queda en casa este mes?"
            >
              En un viaje puede bastar con saldar las cuentas al volver. En casa hay que decidir si
              queda margen para gastar antes del próximo recibo. Di prioridad al saldo del espacio y
              agrupé debajo los movimientos que explican cómo llegamos a esa cifra.
            </Decision>
            <Shot
              src={karmaSpaceArchitecture}
              caption="Vista compartida. Del resumen del espacio a las aportaciones y movimientos recientes."
            />
            <div className="ks-pair">
              <Shot
                src={karmaDetailBalance}
                caption="Ingresos y gastos. Cada cifra lleva su propia etiqueta para distinguir lo recibido de lo gastado."
              />
              <Shot
                src={karmaDetailSubscriptions}
                caption="Suscripciones. Los pagos recurrentes se pueden revisar juntos sin buscarlos entre las compras del mes."
              />
            </div>
            <details className="ks-panel">
              <summary>Ver el boceto del panel principal</summary>
              <img
                src={karmaIdeationDashboard}
                alt="Primera distribución del resumen y los movimientos"
                loading="lazy"
              />
            </details>
            <Decision
              id="diseno"
              label="05 / Identidad e interfaz"
              title="Una marca que se reconoce al leer las cifras"
            >
              Quería que hablar de dinero en casa resultara cotidiano. La tipografía con remates da
              personalidad a la marca y a los importes. En las pestañas y etiquetas, una letra más
              sencilla ayuda a recorrer la pantalla. Reservé los fondos suaves para agrupar la
              información.
            </Decision>
            <KarmaComponentsBoard />
            <KarmaIdentityBoard />
            <details className="ks-panel" id="mas-alla">
              <summary>Ver el mapa de negocio y posicionamiento</summary>
              <img
                src={karmaBusinessBlueprint}
                alt="Mapa de estrategia y diferenciación de Karma"
                loading="lazy"
              />
            </details>
            <section id="aportacion" className="ks-panel kp-test">
              <span className="kp-label">06 / Próxima prueba de usabilidad</span>
              <h2>¿Llegan las dos personas a la misma conclusión?</h2>
              <p>
                Con el producto todavía en desarrollo, quiero pedir a una pareja que registre la
                compra de 120 € con un reparto del 60/40. Después, cada persona explicará por
                separado cuánto ha pagado, cuánto le corresponde y quién debe dinero a quién.
              </p>
              <p>
                Si ambas dicen «48 €» pero discrepan sobre quién tiene que devolverlos, revisaré el
                texto del balance. Acertar la cantidad solo resuelve la mitad del problema.
              </p>
              <a
                className="kp-link"
                href="https://app.karmafinanciero.com/demo"
                target="_blank"
                rel="noreferrer"
              >
                Probar la demo ↗
              </a>
              <a href="https://karmafinanciero.com" target="_blank" rel="noreferrer">
                Visitar la web ↗
              </a>
            </section>
          </div>
        </div>
        <nav className="ks-panel ks-next" aria-label="Más proyectos">
          <a href="/proyectos">← Proyectos</a>
          <a href="/proyectos/aprende-historia-del-arte">Aprende Historia del Arte →</a>
        </nav>
      </main>
      <SiteFooter variant="floating" />
    </>
  );
}
