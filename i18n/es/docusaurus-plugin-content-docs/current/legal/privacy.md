---
title: Política de privacidad
description: Qué recoge Æven, dónde se guarda, con quién se comparte y cómo recuperarlo o eliminarlo.
slug: /privacy
---

# Política de privacidad

**Última actualización: 30 de diciembre de 2026**

Æven es una aplicación de escritorio y está construida para que buena parte de lo que haces con ella se quede en tu computadora. Esta página dice qué sale de él, por qué y qué puedes hacer al respecto. Æven Web, en [chat.aeven.io](https://chat.aeven.io), ejecuta el mismo asistente en nuestros servidores en lugar de en tu computadora; [En Æven Web](#en-aeven-web) explica qué cambia con ello.

Cubre la aplicación Æven, este centro de ayuda y la cuenta de Æven que hay detrás. No cubre los servicios que conectas a Æven —correo, calendarios, chat, alojamiento de código—, que mantienen sus propias políticas.

## 1. Quién es responsable

Æven lo presta **NiftyLabs**, que opera como Æven, Hestiastraat 58, 1076 DM Amsterdam, los Países Bajos, KvK 91706653 («Æven», «nosotros»). Para cualquier cuestión de esta página, escribe a [privacy@aeven.io](mailto:privacy@aeven.io).

## 2. Qué se queda en tu computadora

Estas cosas se guardan localmente, en la carpeta de datos propia de Æven en la máquina donde se ejecuta:

- **Tus archivos.** Æven lee y escribe los archivos de la carpeta que elegiste. Se quedan donde están.
- **Tus conversaciones** con Æven, salvo que un modelo necesite recibir una para responder (véase la sección 5).
- **Tus ajustes**, incluida la carpeta que elegiste, tu política de aprobación y las instrucciones permanentes que escribiste.
- **Tu memoria**, es decir, los hechos, las preferencias y los procedimientos aprendidos que Æven mantiene entre conversaciones, salvo que hayas elegido alojar esa capa en otro sitio.
- **Tu estado de inicio de sesión** para la cuenta con la que iniciaste sesión.

Las conversaciones, los ajustes y la memoria también se sincronizan con tu cuenta de Æven, para que te sigan a tus otros dispositivos; la sección 10 describe cómo se protege esa copia. Puedes desactivar la sincronización en cada dispositivo en **Settings → Sync**.

Puedes eliminar cualquiera de estas cosas borrando el elemento correspondiente en la aplicación o quitando la carpeta de datos de Æven. [Tus datos](../account/your-data.md) enumera dónde vive cada cosa.

### En Æven Web {#en-aeven-web}

Cuando usas Æven Web, nada se ejecuta en tu computadora, así que lo que la aplicación de escritorio guarda localmente se guarda en nuestros servidores:

- **Tus conversaciones, tu memoria, tus ajustes y tu personalización**, guardados con tu cuenta para que el asistente pueda continuarlos.
- **Los archivos que subes** a una conversación.
- **La carpeta de tu cuenta**: los archivos que el asistente crea o modifica para ti, como gráficos, hojas de cálculo, documentos y vídeos, hasta 5 GB por cuenta. Se quedan ahí entre conversaciones hasta que tú o el asistente los eliminéis.

Para responderte, nuestros servidores leen este contenido y pasan al modelo las partes que la tarea necesita, como describe la sección 5. Por eso **no está cifrado de extremo a extremo**: a diferencia de la copia sincronizada de la sección 10, los sistemas de Æven pueden abrirlo. Nadie en Æven lee tu contenido, y el acceso a los sistemas que lo guardan está limitado a las personas que operan el servicio y queda registrado. Si necesitas que tus conversaciones y archivos nunca residan en nuestros servidores, usa la aplicación de escritorio.

Los comandos que el asistente ejecuta por ti, por ejemplo para analizar datos o hacer un gráfico, se ejecutan en un entorno aislado que solo ve la carpeta de tu propia cuenta y no tiene acceso a internet. La carpeta de tu cuenta no tiene copia de seguridad; guarda tu propia copia de todo lo que no puedas perder.

### La app de Æven para el teléfono {#la-app-de-aeven-para-el-teléfono}

La app de Æven para iPhone y Android funciona con la misma cuenta y los mismos servidores que Æven Web, así que todo lo que dice [En Æven Web](#en-aeven-web) vale también para ella. El teléfono añade esto:

- **Micrófono, cámara y fotos.** La app solo los usa después de que lo permitas, para el mensaje que dictas, la grabación que haces o la imagen que adjuntas. El dictado y las grabaciones van a nuestros servidores para convertirse en texto.
- **Lo que se guarda en el teléfono.** La app guarda tu lista de chats, los últimos chats que abriste y una copia de la carpeta del chat abierto, para abrirse al momento. Al eliminar la app se eliminan.
- **Notificaciones.** Si las permites, Apple o Google las entregan en tu teléfono. Para ello guardamos la dirección de envío que tu teléfono da a la app, y las notificaciones llevan el título y el principio de una respuesta.
- **Compras.** Si compras un plan o créditos en la app, el pago lo cobra Apple o Google. Nosotros recibimos qué compraste y el número de la transacción, nunca tu tarjeta.

### La extensión de Æven para el navegador {#la-extensión-de-aeven-para-el-navegador}

Si instalas la extensión de Æven para el navegador, Æven puede trabajar en tu propio Chrome, Brave o Edge, con tus sesiones iniciadas:

- **Solo sus propias pestañas.** Æven abre pestañas en un grupo de pestañas «Æven» y solo lee y actúa en ellas. No lee tus otras pestañas ni las páginas que visitas tú.
- **Historial y marcadores, solo cuando hace falta.** Æven busca en tu historial de navegación o en tus marcadores solo cuando una tarea lo necesita y tú lo apruebas, y usa solo las entradas que coinciden.
- **Adónde va.** La extensión solo se comunica con la aplicación Æven de tu computadora o con la página de Æven Web que tengas abierta. Lo que lee en sus pestañas pasa a formar parte de esa conversación, se trata como esta política describe para la aplicación de escritorio o para Æven Web, y llega a un modelo cuando una tarea lo necesita (sección 5).
- **Qué guarda.** La extensión guarda solo qué pestañas son de Æven y un identificador aleatorio de esta instalación. No tiene analítica y no envía nada a los servidores de Æven por su cuenta.

Mientras Æven actúa en una pestaña, tu navegador indica que Æven la está depurando. Puedes quitar la extensión en cualquier momento desde la página de extensiones de tu navegador.

Para que la extensión pueda comunicarse con la aplicación de escritorio, la aplicación se registra en Chrome, Brave y Edge: un pequeño archivo de host para cada navegador y, en Windows, una entrada del registro que apunta a él. Desactivar **Ajustes → Apariencia → Extensión del navegador** los elimina. Desinstalar Æven con su instalador de Windows también elimina las entradas del registro. Desinstalar la versión de Microsoft Store no ejecuta ningún código de Æven, así que esas entradas, la carpeta de datos de Æven y los archivos que Æven escribió se quedan en tu computadora: desactiva la extensión antes de desinstalar o bórralos después.

## 3. Qué guardamos por nuestra parte

| Qué | Para qué | Ejemplo |
| --- | --- | --- |
| Identidad de la cuenta | Para identificarte al iniciar sesión y mantener tu plan asociado a ti | El nombre, la dirección de correo electrónico y el ID de cuenta del proveedor que devuelve Google, Apple o X cuando inicias sesión |
| Plan y créditos | Para medir el uso y facturar correctamente | Plan actual, saldo de créditos, recargas, ajustes |
| Registros de pago | Porque las facturas y los registros fiscales son obligatorios por ley | Importes, fechas, facturas, los cuatro últimos dígitos de una tarjeta; los números de tarjeta los gestiona nuestro proveedor de pagos, no nosotros |
| Registros técnicos | Para mantener el servicio funcionando y seguro | Versión de la aplicación, plataforma, informes de errores, horas de las solicitudes, ubicación aproximada derivada de la IP |
| Conversaciones de soporte | Para responderte | Los mensajes que envías al soporte |
| Datos sincronizados | Para que tu memoria, tus conversaciones, tus ajustes y tu personalización aparezcan en cada dispositivo en el que inicias sesión | Actualizaciones cifradas de esos elementos y la lista de tus dispositivos |
| Datos de Æven Web | Para que el asistente pueda trabajar para ti sin tu computadora | Conversaciones, memoria, ajustes, archivos subidos y los archivos de la carpeta de tu cuenta |
| Red de registro | Para dar el crédito gratuito de la vista previa a un número limitado de cuentas por red, de modo que no pueda obtenerse una y otra vez | Un hash con clave de la red desde la que te registraste (tu dirección IP, o el bloque al que pertenece una dirección IPv6), nunca la dirección en sí |

No compramos datos personales sobre ti a nadie, y no vendemos ni alquilamos lo que guardamos.

## 4. Por qué podemos tratarlos

Conforme al RGPD, nos basamos en:

- **Ejecución de un contrato**: la cuenta, el plan, los créditos y la facturación que hacen funcionar el servicio.
- **Intereses legítimos**: mantener seguro el servicio, diagnosticar fallos, prevenir abusos y mejorar su comportamiento. Sopesamos esos intereses frente a tus derechos.
- **Obligación legal**: facturas, impuestos y respuesta a solicitudes legales.
- **Consentimiento**: cuando te pedimos algo más allá de lo anterior, como correos opcionales sobre el producto. Puedes retirarlo en cualquier momento.

## 5. Qué ocurre cuando un modelo responde

Para producir una respuesta, el contenido de una tarea —tu mensaje, las partes de tus archivos o de las páginas web que Æven leyó para ella, las imágenes que adjuntaste y el historial de conversación relevante— se envía al modelo que responde.

- **Modelos de Æven.** La tarea va a la infraestructura de modelos que operamos con nuestros encargados del tratamiento, bajo un acuerdo de tratamiento de datos que prohíbe usarla para entrenar modelos para nadie más.
- **Tu propio proveedor.** Si conectaste uno, la tarea va directamente a ese proveedor, bajo sus términos y su política de privacidad. Lo elegiste tú; nosotros no estamos en medio.

No usamos tu contenido para entrenar modelos. Cuando interviene un proveedor de modelos, ese es también su compromiso con nosotros, y está recogido en nuestros acuerdos con ellos.

Cambiar qué modelo responde no mueve tu memoria, tus conversaciones ni tus conexiones. [Elige un modelo](../using/models.md) explica la elección.

## 6. Cuentas conectadas

Cuando conectas Gmail, Google Drive, Outlook, Slack, Discord, Telegram, WhatsApp, GitHub u otro servicio, el proveedor emite un token que Æven usa para actuar en tu nombre. Æven guarda ese token mientras exista la conexión.

- No te pedimos las contraseñas de esos servicios.
- Eliminar una conexión en **Settings → Connectors** borra el token por nuestra parte; revocar Æven en los ajustes del propio proveedor hace lo mismo desde su lado.
- Lo que Æven puede leer o escribir en un servicio conectado está limitado por los permisos que concediste al conectarlo.

## 7. Quién más ve tus datos

Solo compartimos datos personales con:

- **Proveedores de alojamiento e infraestructura** que ejecutan nuestro servicio de cuentas, en la UE o bajo garantías aprobadas por la UE.
- **Nuestro proveedor de pagos**, para suscripciones, créditos y facturas.
- **Proveedores de modelos**, para las tareas que van a ellos, como se describe en la sección 5.
- **Herramientas de correo y de soporte**, cuando nos escribes.
- **Autoridades**, cuando la ley lo exige y la solicitud es válida.

Puedes solicitar una lista actualizada de encargados del tratamiento en [privacy@aeven.io](mailto:privacy@aeven.io). Cuando los datos salen del Espacio Económico Europeo, lo hacen bajo las Cláusulas Contractuales Tipo de la Comisión Europea o una decisión de adecuación.

## 8. Cuánto tiempo guardamos las cosas

| Cosa | Se conserva durante |
| --- | --- |
| Cuenta y plan | Mientras exista tu cuenta |
| Registros de pago y de facturas | Siete años, como exige la ley fiscal neerlandesa |
| Registros técnicos | 30 días, salvo que haga falta para investigar un incidente de seguridad |
| Conversaciones de soporte | Dos años después del último mensaje |
| Datos sincronizados | Mientras exista tu cuenta: eliminarlos en la aplicación los quita de la copia sincronizada |
| Datos de Æven Web | Mientras exista tu cuenta, o hasta que elimines una conversación o un archivo |
| Red de registro | 30 días después de registrarte |
| Cualquier otra cosa en tu computadora | Hasta que la borres: no tenemos copia |

Eliminar tu cuenta la cierra al instante y la borra 30 días después; si inicias sesión antes, se recupera. [Tus datos](../account/your-data.md#eliminar-tu-cuenta) El borrado elimina los datos de cuenta que guardamos, incluida la copia sincronizada y todo lo que Æven Web guardó para ti. Los demás archivos y conversaciones de tu computadora se quedan ahí, porque nunca fueron nuestros.

## 9. Tus derechos

Tienes derecho a ver qué guardamos sobre ti, a que se corrija, a que se elimine, a recibirlo en un formato portátil, a oponerte al tratamiento basado en intereses legítimos y a retirar el consentimiento que diste. Escribe a [privacy@aeven.io](mailto:privacy@aeven.io); respondemos en un plazo de 30 días. Para llevarte una copia tú mismo, **Ajustes → Cuenta → Tus datos → Exportar datos** descarga tus datos en un único archivo. [Tus datos](../account/your-data.md#descargarlo-todo)

Si no estás satisfecho con nuestra respuesta, puedes reclamar ante la autoridad neerlandesa de protección de datos, la **Autoriteit Persoonsgegevens**, o ante la autoridad de control de tu lugar de residencia.

## 10. Seguridad

El tráfico entre la aplicación y nuestros servicios va cifrado en tránsito. Los proveedores de alojamiento cifran los datos de cuenta en reposo. El acceso a los datos de producción está limitado a las personas que lo necesitan para operar el servicio y queda registrado.

La copia de tu memoria, tus conversaciones, tus ajustes y tu personalización que se sincroniza entre tus dispositivos se cifra antes de salir de la aplicación, y el relé que la guarda la mantiene cifrada. Æven tiene la clave que abre esa copia; no la usamos para leer tu memoria. Nadie en Æven lee ni inspecciona tu memoria, y el acceso a los sistemas que la contienen está limitado a las personas que los necesitan para operar el servicio y queda registrado. Puedes activar el [cifrado de extremo a extremo](../account/encryption.md) con una llave de acceso: la clave se queda entonces en tus propios dispositivos y no podemos abrir la copia de ninguna manera.

En Æven Web, tu contenido se guarda en discos cifrados y lo protege el inicio de sesión de tu cuenta, pero no está cifrado de extremo a extremo, por la razón que da [En Æven Web](#en-aeven-web). El entorno aislado que ejecuta los comandos está separado por cuenta y se ejecuta como un usuario del sistema distinto que no puede leer el resto de nuestros servidores.

Ningún sistema es perfecto. Si encuentras una vulnerabilidad, comunícala a [security@aeven.io](mailto:security@aeven.io) en lugar de publicarla, y trabajaremos contigo.

Como Æven es de código abierto bajo la licencia Apache 2.0, también puedes leer el código y comprobar qué hace con tus archivos: [github.com/Aeven-AI/Aeven](https://github.com/Aeven-AI/Aeven).

## 11. Menores

Æven no es para personas menores de 16 años. No recogemos datos de menores a sabiendas; si crees que un menor tiene una cuenta, escríbenos y la eliminaremos.

## 12. Cookies y este centro de ayuda

Este sitio es un sitio de documentación estático. No instala cookies publicitarias ni ejecuta analíticas que te identifiquen. Lo único que guarda en tu navegador es tu preferencia de modo claro u oscuro y tu índice de búsqueda en memoria. [aeven.io](https://aeven.io) tiene su propio aviso, independiente.

## 13. Cambios en esta política

Cuando cambia algo sustancial, cambiamos la fecha del encabezado y, si es importante, te lo comunicamos en la aplicación o por correo electrónico antes de que entre en vigor.

## 14. Páginas relacionadas

- [Condiciones del servicio](terms.md)
- [Tus datos](../account/your-data.md): dónde vive cada tipo de dato
- [Lo que Æven recuerda](../using/memory.md): la parte que controlas directamente
