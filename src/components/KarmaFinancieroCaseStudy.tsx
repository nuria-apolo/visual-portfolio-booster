import { useState } from "react";
import { KarmaIdentityBoard, KarmaComponentsBoard } from "./KarmaVisualBoards";
import karmaProductInUse from "@/assets/karma-product-in-use-v2.webp";
import { SiteFooter } from "@/components/SiteFooter";
import karmaApp from "@/assets/karma-app.png";
import karmaDetailSubscriptions from "@/assets/karma-detail-subscriptions.jpg";
import karmaDetailBalance from "@/assets/karma-detail-balance.jpg";
import icon from "@/assets/karma.svg";
import karmaBusinessBlueprint from "@/assets/karma-business-blueprint.jpg";
import karmaUserJourney from "@/assets/karma-user-journey.jpg";
import karmaBrandSystem from "@/assets/karma-brand-system.jpg";
import karmaIdeationDashboard from "@/assets/karma-ideation-dashboard.png";
import karmaInformationArchitecture from "@/assets/karma-information-architecture.png";
import karmaPersonalSharedAccounts from "@/assets/karma-personal-shared-accounts.jpg";
import karmaSpaceArchitecture from "@/assets/karma-space-architecture.jpg";
import {Shot,Decision} from "./CaseStory";

function SplitExample() {
  const [share, setShare] = useState(50);
  return (
    <section className="ks-example" aria-label="Ejemplo interactivo de reparto">
      <div>
        <strong>120 €</strong>
        <span>Compra compartida · Ejemplo</span>
      </div>
      <div>
        <strong aria-live="polite">
          {(120 * share) / 100} € <small>+ </small>
          {(120 * (100 - share)) / 100} €
        </strong>
        <span>Tu parte y la de la otra persona</span>
      </div>
      <div>
        <div className="ks-switch">
          {[50, 60, 70].map((n) => (
            <button key={n} aria-pressed={share === n} onClick={() => setShare(n)}>
              {n}/{100 - n}
            </button>
          ))}
        </div>
        <span>Prueba otro reparto</span>
      </div>
    </section>
  );
}

export function KarmaFinancieroCaseStudy() {
  return (
    <>
      <main className="ks-story">
        <section id="intro" className="ks-panel ks-intro">
          <h1>
            <img src={icon} alt="" />
            Karma Financiero
          </h1>
          <p>
            En casa compartimos gastos, pero ¿tenemos que pagarlo todo a medias? Diseñé Karma para
            que cada pareja, familia o grupo pueda <mark>acordar cómo repartir</mark> su dinero y
            entender qué le toca a cada persona.
          </p>
          <div className="ks-facts">
            <dl>
              {[
                ["Mi papel", "Product Designer"],
                ["Responsabilidades", "Investigación UX, interfaz y marca"],
                ["Plataforma", "Web"],
                ["Estado", "En desarrollo"],
                ["Año", "2026"],
              ].map(([key, value]) => (
                <div key={key}>
                  <dt>{key}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <a href="https://app.karmafinanciero.com/demo" target="_blank" rel="noreferrer">
              Probar la demo ↗
            </a>
          </div>
        </section>
        <SplitExample />
        <div className="ks-pair ks-lead">
          <Shot
            src={karmaProductInUse}
            caption="El saldo y los gastos de un vistazo. Simulación creada con IA con datos de ejemplo."
          />
          <Shot
            src={karmaSpaceArchitecture}
            caption="El resumen del espacio compartido reúne el saldo, las aportaciones y los movimientos."
          />
        </div>
        <Decision id="contexto" label="Contexto" title="Una cuenta, varios acuerdos">
          Una pareja puede pagar el alquiler en proporción a sus ingresos y dividir la compra a
          medias. Cuando esos acuerdos se quedan en una conversación, cada gasto obliga a recordar
          qué habíamos decidido.
        </Decision>
        <section id="problema" className="ks-question">
          <span>El problema</span>
          <h2>¿Cómo compartir dinero sin que todo se convierta en una cuenta pendiente?</h2>
          <p>
            Que yo haya pagado la compra entera dice poco sobre cuánto me corresponde. La interfaz
            tenía que distinguir esas dos cantidades.
          </p>
        </section>
        <Decision id="busqueda" label="Exploración" title="¿Qué cambia entre una casa y un viaje?">
          Al comparar situaciones cotidianas, separé dos necesidades. En un viaje puede bastar con
          saber quién adelantó dinero. En casa también importa cuánto queda para el mes y qué hemos
          ahorrado para un objetivo común.
        </Decision>
        <Shot
          src={karmaUserJourney}
          caption="Recorrido de uso desde el primer gasto hasta la revisión del balance."
        />
        <Decision
          id="ideacion"
          label="Arquitectura de información"
          title="Un espacio para cada acuerdo"
        >
          Organicé Karma en espacios. Cada uno tiene sus propios miembros, movimientos y reglas. Así
          puedo consultar mis gastos personales, entrar en los de casa o revisar un viaje sin
          mezclar los tres balances.
        </Decision>
        <div className="ks-pair">
          <Shot
            src={karmaInformationArchitecture}
            caption="Cómo se organizan los espacios y sus acciones."
          />
          <Shot
            src={karmaPersonalSharedAccounts}
            caption="El paso de la vista personal a la compartida."
          />
        </div>
        <Decision id="producto" label="Producto" title="Primero, cuánto queda. Después, por qué.">
          Al abrir un espacio, el saldo ocupa el primer nivel de lectura. Debajo agrupé los
          ingresos, los gastos y las aportaciones para poder explicar cómo se llegó a esa cifra sin
          revisar cada movimiento.
        </Decision>
        <Shot src={karmaIdeationDashboard} caption="Jerarquía de la pantalla principal de Karma." />
        <div className="ks-pair">
          <Shot
            src={karmaDetailBalance}
            caption="Una aportación suma dinero al fondo. Un gasto reduce el saldo disponible."
          />
          <Shot
            src={karmaDetailSubscriptions}
            caption="Las suscripciones agrupan los pagos recurrentes para revisar qué sigue activo."
          />
        </div>
        <Decision
          id="diseno"
          label="Identidad e interfaz"
          title="Una fintech que no pareciera un banco"
        >
          Quería que hablar de dinero en casa resultara cotidiano. Combiné una marca tipográfica con
          una paleta suave y reservé el contraste para las cantidades y las acciones. Las etiquetas
          permiten interpretar cada tarjeta incluso sin distinguir el color.
        </Decision>
        <KarmaIdentityBoard />
        <KarmaComponentsBoard />
        <Decision
          id="mas-alla"
          label="Del diseño al producto"
          title="La experiencia empieza antes de entrar"
        >
          Trabajé también en el posicionamiento, los contenidos de la web y la estrategia SEO. El
          reto era que alguien que busca cómo organizar los gastos en pareja pudiera reconocer su
          situación y probar el reparto en la demo.
        </Decision>
        <div className="ks-pair">
          <Shot src={karmaApp} caption="Acceso a Karma Financiero." />
          <Shot src={karmaBrandSystem} caption="La identidad aplicada al producto digital." />
        </div>
        <details className="ks-panel">
          <summary>Ver el mapa de negocio y estrategia</summary>
          <img
            src={karmaBusinessBlueprint}
            alt="Mapa de estrategia, posicionamiento y diferenciación de Karma"
            loading="lazy"
          />
        </details>
        <section id="aportacion" className="ks-question">
          <span>Próxima prueba de usabilidad</span>
          <h2>¿Llegan las dos personas a la misma conclusión?</h2>
          <p>
            Quiero observar cómo registran una compra con un reparto distinto al 50/50. Después, les
            pediré por separado que expliquen cuánto le corresponde a cada una y quién tiene que
            devolver dinero.
          </p>
          <a href="https://karmafinanciero.com" target="_blank" rel="noreferrer">
            Visitar Karma Financiero ↗
          </a>
        </section>
        <nav className="ks-panel ks-next" aria-label="Más proyectos">
          <a href="/proyectos">← Proyectos</a>
          <a href="/proyectos/aprende-historia-del-arte">Aprende Historia del Arte →</a>
        </nav>
      </main>
      <SiteFooter variant="floating" />
    </>
  );
}
