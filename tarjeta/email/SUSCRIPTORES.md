# Panel de suscriptores

La ruta `/tarjeta/suscriptores` muestra el formulario público de acceso. La consulta de altas
y el script del panel requieren una sesión válida. El correo de administración no se toma del cliente.
La búsqueda se envía en el cuerpo de la petición para evitar correos en las URL.

Aplicar `email/admin.sql` en la base D1 de la tarjeta y configurar en el Worker los secretos
`SUBSCRIBERS_ADMIN` (único destinatario), `PANEL_SECRET` (32 bytes aleatorios en hexadecimal)
y `RESEND_API_KEY`. Mantener habilitado el remitente verificado. La rotación de la clave
del panel invalida las sesiones y códigos anteriores. No guardar secretos en Git.

Se admite un código de seis cifras a la vez durante diez minutos, cinco intentos por código y
tres envíos por hora para todo el panel. Las sesiones duran 24 horas como máximo. El cierre
invalida la sesión actual. El proceso programado elimina los registros vencidos cada diez minutos.
Las pruebas con `node --test tarjeta/email/*.test.mjs` usan una base y envíos simulados.
