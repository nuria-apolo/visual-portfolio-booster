# Suscriptores

La ruta de lectura `/tarjeta/suscriptores` muestra las altas confirmadas de
`email_members`. Los totales son globales. Una persona puede estar en ambos temas.
Las búsquedas se envían en el cuerpo de la petición para evitar direcciones en la URL.

## Activación del panel

1. Crear una aplicación de Cloudflare Access para `srtaserifa.es/tarjeta/suscriptores*`
   que cubra también `/tarjeta/suscriptores/panel.js`. Permitir solo la identidad de
   administración elegida. Comprobar que la protección no se extiende a la página de
   alta ni a los enlaces de baja.
2. Configurar en el Worker `srta-tarjeta` los secretos `ACCESS_ISSUER`
   (origen HTTPS del equipo de Access sin barra final), `ACCESS_AUD` (etiqueta AUD
   de esa aplicación) y `SUBSCRIBERS_ADMIN` (correo autorizado). No guardar los
   valores en Git. La ruta devuelve 403 si no se puede validar la sesión.
3. Tras el despliegue autorizado, verificar la redirección al inicio de sesión desde
   una ventana privada, el rechazo de otra identidad y la consulta desde la cuenta
   autorizada. Contrastar el total con `SELECT count(*) FROM email_members`.
   Confirmar que el formulario público sigue accesible y que el panel no se almacena en caché.

Desde la raíz se ejecutan las pruebas locales con `node --test tarjeta/email/*.test.mjs`.
Usan datos ficticios y una firma de prueba local. La configuración de Access en producción
requiere verificación independiente.
