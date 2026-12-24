import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter } from "@/components/SiteFooter";
import { absoluteAssetUrl, HOME_OG_IMAGE } from "@/lib/seo";

export const Route = createFileRoute("/legal")({
  head: () => ({
    meta: [
      { title: "Textos legales | Srta Serifa" },
      {
        name: "description",
        content: "Información legal, privacidad, cookies y accesibilidad de srtaserifa.",
      },
      { property: "og:title", content: "Textos legales | Srta Serifa" },
      { name: "twitter:title", content: "Textos legales | Srta Serifa" },
      {
        property: "og:description",
        content: "Información legal, privacidad, cookies y accesibilidad de srtaserifa.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://srtaserifa.es/legal" },
      { property: "og:image", content: absoluteAssetUrl(HOME_OG_IMAGE) },
    ],
    links: [{ rel: "canonical", href: "https://srtaserifa.es/legal" }],
  }),
  component: LegalPage,
});

function LegalPage() {
  return (
    <div className="legal-page">
      <header className="legal-header">
        <a href="/" className="legal-back-link">
          Volver a la Home ↗
        </a>
      </header>

      <main className="legal-content">
        <p className="legal-kicker">Información del sitio</p>
        <h1>Textos legales.</h1>
        <p className="legal-intro">
          Información sobre el uso de esta web y tus datos. Última actualización del 21 de diciembre
          de 2026.
        </p>

        <section id="aviso-legal" className="legal-section">
          <p className="legal-section-number">01</p>
          <div>
            <h2>Aviso legal</h2>
            <p>
              Titular: Núria López. Nombre profesional: Srta Serifa. Domicilio: C/ Sierra Nevada, 7,
              11406 Jerez de la Frontera. NIF: 32086159D. Para cualquier consulta relacionada con el
              sitio puedes escribir a srtaserifa@icloud.com.
            </p>
            <p>
              Esta web es el portfolio y espacio profesional personal de Núria López. Los textos,
              imágenes, vídeos y diseños pertenecen a sus respectivos titulares. Para reutilizarlos
              necesitas autorización, salvo en los casos permitidos por ley. Los enlaces a redes
              sociales y a NOTE© en Substack abren servicios con sus propias políticas. Suscribirte
              aquí no te da de alta en esos servicios.
            </p>
          </div>
        </section>

        <section id="privacidad" className="legal-section">
          <p className="legal-section-number">02</p>
          <div>
            <h2>Privacidad</h2>
            <p>
              La responsable del tratamiento es Núria López. Si escribes por correo electrónico o desde el formulario de contacto, se tratarán los datos que incluyas para responder a tu consulta,
              gestionar una posible colaboración o mantener la comunicación solicitada.
              El formulario utiliza Cloudflare para procesar la solicitud y limitar envíos abusivos,
              y Resend para hacerme llegar tu mensaje. El envío no te suscribe a las novedades.
            </p>
            <p>
              La base jurídica será la adopción de medidas precontractuales cuando la consulta esté
              relacionada con una posible colaboración o servicio, el interés legítimo en gestionar
              las comunicaciones y, cuando corresponda, el cumplimiento de obligaciones legales. Los
              datos se conservarán durante el tiempo necesario para atender la consulta y, después,
              durante los plazos legales aplicables para atender posibles responsabilidades.
            </p>
            <p>
              Si solicitas novedades por correo, Núria López utiliza tu dirección para enviarte
              avisos de los artículos o proyectos que elijas. La base jurídica es tu consentimiento,
              que das al confirmar la suscripción desde tu correo. Si no confirmas en 24 horas, la
              solicitud caduca y se elimina en el siguiente ciclo de limpieza.
            </p>
            <p>
              Mientras sigas de alta, guardamos tu dirección, la fecha de confirmación y tus
              preferencias en Cloudflare. Utilizamos Resend para enviar los correos. En cada aviso
              encontrarás el enlace «Gestionar preferencias o darme de baja». Desde ahí puedes
              cambiar los temas o retirar tu consentimiento gratis y sin contraseña. Al darte de
              baja, eliminamos tu suscripción de la lista y cancelamos los avisos pendientes. La
              retirada del consentimiento no afecta a la licitud del tratamiento anterior.
            </p>
            <p>
              Si activas los avisos de la tarjeta, Núria López utiliza la dirección de entrega y los
              datos técnicos de tu suscripción, la fecha y los temas que elijas para enviarte
              novedades con tu consentimiento. Cloudflare aloja el registro y el servicio de
              notificaciones de tu navegador entrega los avisos. Puedes cambiar los temas o retirar
              tu consentimiento en «Mis avisos» de la <a href="/tarjeta/">tarjeta</a>. Al darte de
              baja desde la tarjeta o cuando el servicio indique que la suscripción ha caducado, se
              elimina el registro.
            </p>
            <p>
              Las suscripciones son voluntarias. Puedes navegar sin dar tu correo ni permitir
              notificaciones. Para atender posibles responsabilidades y acreditar tu elección
              registramos el canal, un número interno, la fecha, los temas y la versión del aviso.
              Los registros sustituidos o cerrados se mantienen separados de la lista de envíos
              durante tres años y se eliminan después. Este historial no incluye el correo, la IP ni
              la dirección de entrega del dispositivo.
            </p>
            <p>
              Para proteger la web y prevenir altas abusivas, Cloudflare procesa datos de conexión,
              como la IP y la hora, por nuestro interés legítimo en mantener el servicio seguro. El
              formulario limita los intentos mediante una huella de la IP que vence en una hora y se
              elimina en la siguiente limpieza. El panel de suscripciones requiere acceso privado.
              No vendemos tus datos ni elaboramos perfiles o tomamos decisiones automatizadas sobre
              ti.
            </p>
            <p>
              El alojamiento y los envíos pueden implicar tratamiento fuera del Espacio Económico
              Europeo, en particular en Estados Unidos. Según el proveedor y el destino se aplican
              decisiones de adecuación o cláusulas contractuales tipo de la Comisión Europea.
              Consulta las garantías de{" "}
              <a href="https://www.cloudflare.com/cloudflare-customer-dpa/">Cloudflare</a> y{" "}
              <a href="https://resend.com/security/gdpr/">Resend</a> o solicita una copia por
              correo. Resend conserva los mensajes enviados y sus registros durante el plazo técnico
              del plan, normalmente 30 días. La baja no borra los mensajes ya enviados.
            </p>
            <p>
              Puedes solicitar acceso, rectificación, supresión, limitación del tratamiento,
              oposición o portabilidad y retirar tu consentimiento escribiendo a{" "}
              <a href="mailto:srtaserifa@icloud.com">srtaserifa@icloud.com</a>. Cuando corresponda,
              los datos quedarán bloqueados durante los plazos legales para atender
              responsabilidades y se destruirán después. También puedes presentar una reclamación
              ante la <a href="https://www.aepd.es/">Agencia Española de Protección de Datos</a>.
            </p>
          </div>
        </section>

        <section id="cookies" className="legal-section">
          <p className="legal-section-number">03</p>
          <div>
            <h2>Cookies</h2>
            <p>
              La navegación habitual no utiliza cookies de publicidad ni de analítica. Las fuentes y
              los vídeos se sirven desde este dominio. Para recuperar tu posición al volver a una
              página, el navegador puede guardar el desplazamiento en el almacenamiento de sesión de
              la pestaña. Si activas las notificaciones, tu navegador registra un servicio para
              recibirlas hasta que canceles la suscripción o borres los datos del sitio.
            </p>
            <p>
              La traducción al inglés es opcional. Si la autorizas con el selector EN, Google
              Translate recibe el contenido de la página y datos de conexión como tu IP, que puede
              tratar en Estados Unidos. Puede usar la cookie de sesión <code>googtrans</code> para
              recordar el idioma. Guardamos tu elección en <code>srta-translate-v1</code> en la
              pestaña durante la sesión. Puedes rechazar la traducción, volver a ES para retirar el
              permiso o cerrar la pestaña. Consulta la{" "}
              <a href="https://policies.google.com/privacy?hl=es">privacidad de Google</a> y sus{" "}
              <a href="https://policies.google.com/technologies/cookies?hl=es">cookies</a>.
            </p>
            <p>
              Cloudflare puede usar cookies técnicas de seguridad para comprobar solicitudes. El
              panel privado envía a la administradora un código de un solo uso por Resend, válido
              durante 10 minutos. Tras verificarlo, la cookie técnica{" "}
              <code>__Host-serifa-panel</code>
              mantiene la sesión durante un máximo de 24 horas o hasta cerrarla. Limitamos los
              intentos por código y los envíos por hora para evitar abusos. Puedes borrar las
              cookies y el almacenamiento desde los ajustes de privacidad del navegador. Si los
              bloqueas, algunas funciones pueden dejar de estar disponibles.
            </p>
          </div>
        </section>

        <section id="accesibilidad" className="legal-section">
          <p className="legal-section-number">04</p>
          <div>
            <h2>Declaración de accesibilidad</h2>
            <p>
              En «Personalizar vista», abre «Accesibilidad» para aumentar el contraste,
              subrayar enlaces o reducir el movimiento. Las preferencias se guardan en este
              navegador. Puedes desmarcarlas o usar «Restablecer vista».
            </p>
            <p>
              Puedes recorrer los controles con el tabulador y cerrar el cuadro con Escape.
              Reducir el movimiento desactiva la caída de las etiquetas y la reproducción
              automática del vídeo de contacto. Algunos contenidos externos pueden conservar sus propias animaciones.
            </p>
            <p>
              El sitio se está construyendo para funcionar con teclado, lectores de pantalla y
              distintas dimensiones de pantalla. Si encuentras una barrera de acceso, puedes
              comunicarla indicando la página y el problema a&nbsp;<a href="mailto:srtaserifa@icloud.com">srtaserifa@icloud.com</a>.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter variant="floating" />
    </div>
  );
}
