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
import { CaseOverview, Shot, Decision } from "./CaseStory";

import "./karma-product.css";

const chapters = [
  ["contexto", "El problema"],
  ["ideacion", "Los espacios"],
  ["reparto", "El reparto"],
  ["producto", "El balance"],
  ["diseno", "Identidad e interfaz"],
  ["aportacion", "Qué validaría"],
];

const formatPercent = new Intl.NumberFormat("es-ES", {
  style: "percent", maximumFractionDigits: 1,
}).format;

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
        <span className="kp-label">Parte de la compra</span>
        <div className="kp-bar" aria-hidden="true">
          <div style={{ width: share + "%" }} />
        </div>
        <div className="kp-parts">
          <span>Tú · {share} % · {mine} €</span>
          <span>Alex · {100 - share} % · {other} €</span>
        </div>
        <p>Con ingresos mensuales de ejemplo de 1.800 € y 1.200 €, esta compra supone
          el {formatPercent(mine / 1800)} de tu sueldo y el {formatPercent(other / 1200)} del de Alex.</p>
        <strong>
          {paid ? "Alex te debe" : "Debes a Alex"} {paid ? other : mine} €
        </strong>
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
            <h1>¿Qué parte de los gastos asume cada uno en la pareja?</h1>
            <p>
              Diseñé Karma Financiero, una app para parejas que quieren ver cuánto aporta cada
              persona a la vida en común y decidir juntas cómo repartir los gastos.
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
        <CaseOverview points={[
          { label: "El problema", text: "Pagar 60 € cada uno puede parecer justo. Con sueldos de 1.800 € y 1.200 €, esos 60 € pesan un 3,3 % en un sueldo y un 5 % en el otro.", target: "contexto" },
          { label: "Mi decisión", text: "Separé quién adelanta el dinero de cuánto le corresponde a cada persona. La pareja puede cambiar el reparto sin cambiar quién pagó.", target: "reparto" },
          { label: "Qué quiero comprobar", text: "¿Pueden los dos mirar el mismo balance y explicar, por separado, cuánto les toca y qué queda por devolver?", target: "aportacion" },
        ]} />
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
              title="Si pagué los 120 € de la compra, ¿cuánto gasté yo?"
            >
              En mi banco veo un cargo de 120 €. Si Alex y yo hemos acordado un reparto del
              60/40, mi parte son 72 € y he adelantado otros 48 €. Quería que al abrir Karma
              pudiéramos distinguir esas tres cifras sin sacar la calculadora.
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
              Una compra para casa y un café de camino al trabajo pueden salir de la misma
              tarjeta. Diseñé dos espacios, Personal y Lo nuestro, para que al revisar los gastos
              de la pareja se vea qué pertenece a los dos y qué ha pagado cada uno.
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
              Prueba a pasar del 50/50 al 60/40. Con los sueldos del ejemplo, los dos dedicáis
              el 4 % de vuestros ingresos a la compra. Cambia ahora quién adelantó el dinero
              y fíjate en qué cifra cambia y cuál se mantiene.
            </Decision>
            <SplitExample />
            <Decision
              id="producto"
              label="04 / Jerarquía de la información"
              title="¿Cuánto queda en casa este mes?"
            >
              Al abrir Lo nuestro, lo primero que quiero saber es si queda dinero para el
              próximo recibo. Debajo del saldo coloqué las aportaciones de cada persona y los
              movimientos recientes. Así podemos comprobar juntos de dónde sale el total.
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
