---
title: Sitios web y aplicaciones web
description: Pide a Æven un sitio web o una aplicación con reservas, inicio de sesión y una pantalla que solo tú puedes abrir, mírala funcionar junto al chat y publícala en su propia dirección.
---

# Sitios web y aplicaciones web

Æven crea sitios web y aplicaciones web que funcionan, no solo páginas sueltas: la web de un salón donde los clientes reservan cita, una tienda con su lista de pedidos, un formulario de inscripción, un panel. La describes en una conversación, funciona junto al chat mientras Æven la construye y, cuando te gusta, la publicas en una dirección propia.

¿Prefieres una app para iPhone y Android? [Apps para el teléfono](../apps/phone-apps.md). ¿No sabes cuál elegir? [Crea una aplicación](../apps/build-an-app.md) las compara.

## Pídela

Di qué hace el sitio por tus visitantes y qué hace por ti. Menciona las páginas, lo que la gente puede hacer en ellas y lo que quieres guardar, como reservas o pedidos. Una lista de precios o una foto que adjuntes va directa al sitio.

Vago: *"una web para mi salón"*.
Concreto: *"una web para mi salón de depilación Zenwax: una portada, la lista de precios de la hoja adjunta, reservas en línea según el horario y una agenda que solo yo vea, donde confirmo o rechazo las reservas."*

Antes de empezar, Æven dice en una frase con qué va a construir la aplicación. Si el sitio necesita fotos y no has dicho de dónde salen, pregunta una vez: fotos de archivo o imágenes que genera él. Nunca tienes que ejecutar un comando ni leer código: Æven hace cada paso técnico y te cuenta lo que construyó con palabras sencillas. Cada sitio nuevo recibe una carpeta propia.

## Mírala funcionar {#watch-it-run}

La aplicación se abre en el [panel Archivos](./files-panel.md) junto a la conversación, funcionando, y se recarga cada vez que Æven la cambia. Recórrela como lo haría un visitante y di qué cambiar: *"la foto de portada a pantalla completa, títulos más grandes, el botón de reservar arriba a la derecha"*.

Cada respuesta que construye o cambia la aplicación termina con una tarjeta con su nombre. **Vista previa** abre la aplicación junto a la conversación, y entonces la dirección de la conversación también la abre ahí, así que al recargar o con un enlace copiado vuelves a ella. **Código fuente** muestra el código, si tienes curiosidad, y **Archivos cambiados** enumera lo que cambió la respuesta.

Encima de la aplicación, **Ruta de la página** muestra en qué página estás (**Página de inicio** para la primera), una lista de sus otras páginas y **Recargar página**. En Æven Web, **Abrir en el navegador** la abre en una pestaña propia.

## Volver a una versión anterior {#go-back-to-an-earlier-version}

Antes de cada respuesta, Æven guarda la aplicación tal como estaba. En el menú ⋯ del panel Archivos, **Versiones anteriores** las enumera, con los archivos que cambió cada una; **Restaurar esta versión** devuelve la aplicación entera a como estaba entonces. Se guardan hasta 30 versiones, en el escritorio y en Æven Web.

## Reservas, pedidos e inscripciones que se guardan {#data}

Cuando la aplicación guarda algo —reservas, pedidos, mensajes, miembros—, Æven le da su propia base de datos en la nube de Æven. Lo que guarda un visitante lo ven tú y los demás visitantes, y una pantalla como un calendario de reservas se actualiza sola. Æven lo configura; tú nunca ves tablas ni ajustes.

Pide las pantallas que necesitas para llevar el negocio, no solo las que ven los visitantes: *"una agenda con las reservas de hoy"*, *"una lista de pedidos nuevos"*. Æven las protege para que solo tú, con tu cuenta de Æven, puedas abrirlas.

## Cómo inicia sesión la gente {#sign-in}

Una aplicación que necesita que la gente inicie sesión muestra una pantalla con su propio diseño y una o varias de estas formas:

- **Google, X o Apple.** El botón inicia la sesión con la cuenta que ya tienen.
- **Un enlace por correo.** Escriben su dirección, abren el enlace de su correo en el mismo navegador y vuelven a la aplicación con la sesión iniciada. En una app para el teléfono, el botón de correo abre la página de inicio de sesión de Æven.

La primera vez, la página de Æven **Iniciar sesión en**, seguida del nombre de la aplicación, pide su acuerdo. Dice, por ejemplo, *"Zenwax (https://zenwax.aeven.app) recibirá tu nombre y tu correo electrónico."*, con **Continuar** y **Cancelar** debajo. Quien ya aceptó vuelve directamente a la aplicación la próxima vez.

Al iniciar sesión, quien no tiene una cuenta de Æven recibe una. Es gratis, y no necesita ningún plan para usar tu aplicación.

Æven pregunta antes de ejecutar cualquier cosa que borraría datos de la base de datos de la aplicación, como quitar una tabla: *Run SQL that can delete data in the database of the app …* (este aviso aparece en inglés).

La aplicación también puede guardar archivos que suben los visitantes, como fotos: hasta 50 MB por archivo y 2 GB para toda la aplicación.

## Correo, pagos y otros servicios {#mail}

La aplicación puede enviar correo propio, con su propio nombre:

- **Cuando alguien reserva, hace un pedido o se inscribe**, la persona que rellenó el formulario recibe un correo, y tú también, sin necesidad de iniciar sesión. Tu copia responde a esa persona.
- El correo puede llevar un enlace para confirmar, y un enlace para cambiar o cancelar lo que reservó o pidió.
- Los correos llevan los colores de la aplicación.
- El correo para ti va a la dirección de tu negocio una vez que esa dirección ha confirmado un enlace que Æven le envía. Pide una pantalla de administración donde puedas cambiar la dirección y volver a enviar la confirmación.
- A un visitante con la sesión iniciada se le puede enviar un recordatorio, con hasta 90 días de antelación.

Una aplicación solo puede escribir a la persona que rellenó su formulario, a sus visitantes con la sesión iniciada y a ti, y cada aplicación tiene un límite diario.

Una aplicación también puede [usar IA](../apps/ai-in-apps.md), [cobrar con Stripe](../apps/payments.md) y [enviar mensajes de WhatsApp](../apps/whatsapp.md). Para mapas u otro servicio externo, Æven te guía paso a paso: qué web abrir, qué botón pulsar y qué clave copiar. Pegas la clave en la conversación; Æven la guarda de forma segura, la mantiene fuera de los archivos de la aplicación y no vuelve a mostrarla.

## Publícala {#publish-it}

Con la aplicación abierta en el panel Archivos, pulsa **Publicar** arriba. **¿Listo para publicar tu sitio?** muestra la **Dirección** que tendrá, terminada en `.aeven.app`. **Cambiar el nombre** (el lápiz) elige otra, de al menos 3 minúsculas, números o guiones. Pulsa **Publicar** para ponerla en línea, y **Copiar enlace** para enviar la dirección a alguien.

Los visitantes ven la versión que publicaste, y no tus cambios posteriores hasta que actualices. Abre **Publicar** de nuevo cuando quieras:

- **Ver aplicación** abre el sitio en línea. Cuando la aplicación ha cambiado desde que publicaste, el botón dice **Actualizar aplicación** y publica los cambios.
- **Cambiar el nombre** también renombra un sitio en línea.
- **Dejar de publicar** retira el sitio.

La primera publicación siempre es tuya. Después también puedes pedirla en la conversación, por ejemplo *"publica los cambios"*: Æven te pide que lo apruebes cada vez.

Cuando publicar no funciona, **No funcionó** da el motivo:

| Lo que ves | Qué hacer |
| --- | --- |
| **Ese nombre ya está en uso.** | Elige otro nombre |
| **Abre Æven en … para publicar esta aplicación.** | La aplicación se hizo en ese ordenador. Enciéndelo y abre Æven allí |
| **Esta aplicación es demasiado grande para publicarla…**, **Un archivo de esta aplicación es demasiado grande para publicarlo…** o **Esta aplicación tiene demasiados archivos para publicarla…** | Pide a Æven que reduzca las fotos y los vídeos, o que quite lo que no se usa |
| **Los archivos de esta aplicación contienen una clave secreta que todos podrían leer…** | Pide a Æven que mueva la clave al servidor y vuelve a publicar |

### Comparte una copia {#share}

**Compartir**, lo primero en **Más opciones**, junto a **Publicar**, crea un enlace a una copia de la aplicación tal como está ahora, sin darle su dirección pública: práctico para preguntar a una persona qué le parece. Cualquiera con el enlace puede abrirla. **Crear enlace** lo crea y lo copia; crearlo de nuevo actualiza el mismo enlace. **Gestionar** enumera todos tus enlaces, donde puedes eliminar uno. [Compartir una respuesta](./share-a-response.md#manage-your-links)

### Descargar el código fuente

El menú ⋯ del panel Archivos en una aplicación ofrece **Descargar código fuente**: un zip de la carpeta de la aplicación, sin archivos de ajustes secretos, paquetes instalados ni resultados de compilación.

## Eliminar la conversación

Una conversación que hizo una aplicación que publicaste no se puede eliminar hasta que la dejes de publicar: **Primero deja de publicar la app** ofrece **Ver** y **Dejar de publicar**. Cuando una conversación se elimina para siempre, una aplicación que hizo y que nunca se publicó se va con ella, base de datos incluida. [Eliminar y restaurar conversaciones](./trash.md)

Para dar una aplicación, con su dirección y sus datos, a otra persona, transfiere su proyecto. [Enviar, transferir o compartir un proyecto](./share-a-project.md#transfer)

## En un chat web o en tu ordenador

En un chat web, Æven construye la aplicación en la nube de Æven con un conjunto fijo de piezas, así que cada cambio se ve al momento. Una aplicación que necesita otras piezas, o un proyecto que ya tienes, se construye en Æven Desktop en tu propio ordenador, donde Æven puede instalar lo que necesite. Allí, una aplicación nueva empieza como copia de una plantilla preparada, así que funciona en uno o dos segundos. [Tu escritorio desde Æven Web](./desktop-from-web.md)

Una aplicación hecha en tu computadora también se abre en tus otros dispositivos y en Æven Web, tal como se construyó por última vez, incluso mientras esa computadora está apagada.

## Relacionado

- [Crea una aplicación](../apps/build-an-app.md)
- [Apps para el teléfono](../apps/phone-apps.md)
- [El panel Archivos](./files-panel.md)
- [Enviar, transferir o compartir un proyecto](./share-a-project.md)
- [Archivos que Æven creó o editó](./produced-files.md)
- [Imágenes y vídeo](./images-and-video.md)
- [Dónde queda tu trabajo](./where-your-work-lands.md)
