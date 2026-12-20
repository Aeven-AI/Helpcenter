---
title: Conectores
description: Da a Æven acceso a tu correo, calendario, archivos, repositorios, chats, herramientas de negocio y cuentas en la nube — un clic para la mayoría de los servicios, un formulario corto o una cuenta vinculada para el resto.
---

# Conectores

Un conector es el acceso a una cuenta que ya tienes: un buzón, un calendario, un disco, un repositorio, un chat de equipo, un espacio de trabajo, una tienda, una cuenta en la nube. Una vez conectado, se convierte en algo que Æven puede usar dentro de una tarea — «resume el correo de hoy», «qué tengo mañana en el calendario», «abre un pull request para esto», «añade estas notas a la página del T3 en Notion».

Los conectores están en **Ajustes → Conectores**, bajo los encabezados **Correo y mensajes**, **Calendario y reuniones**, **Archivos y documentos**, **Tareas y proyectos**, **Diseño y publicación**, **Ventas y marketing**, **Pagos y finanzas**, **Viajes**, **Referencia**, **Herramientas de desarrollo**, **Datos y análisis** y, al final, **Conectores personalizados**. Cada encabezado muestra sus primeros conectores, los que conectaste primero; **Ver todos** abre el grupo entero. **Todos los conectores** enumera todos los conectores de la A a la Z. **Buscar conectores**, arriba, acota la lista, o dice **Ningún conector coincide con tu búsqueda.** La página que está a su lado, [Habilidades](../using/skills.md), reúne los procedimientos que los usan.

## Conectar una cuenta

1. Abre **Ajustes → Conectores**.
2. Activa el interruptor junto al servicio.
3. Æven dice **Abriendo el inicio de sesión…** y la página de inicio de sesión del servicio se abre en tu navegador. Aprueba el acceso que pide.
4. De vuelta en Æven, el interruptor sigue **Activado** y el conector está listo en tus conversaciones.

Si el navegador no se abrió, elige **Continuar al inicio de sesión del proveedor** en la página que muestra Æven —*Completa el inicio de sesión en tu navegador y vuelve a Aeven para ver la conexión. Si el navegador no se abrió, usa el enlace de arriba.*— y vuelve cuando hayas iniciado sesión.

El inicio de sesión con un clic funciona para:

- **Google** — Gmail, Google Drive, Google Calendar, Google Tasks, Google Contacts, Google Meet, BigQuery
- **Microsoft** — Microsoft 365, Outlook, Outlook Calendar, OneDrive, SharePoint, Teams
- **Herramientas de trabajo** — Slack, Notion, Calendly, Jira y Confluence (Atlassian), Monday, Stripe
- **Herramientas de desarrollo** — GitHub, Vercel, Cloudflare, AWS, Supabase
- **Reuniones y archivos** — Granola, Fireflies, Circleback, Dropbox, Box, Airtable
- **Tareas** — Linear, Asana, ClickUp, Todoist
- **Diseño y publicación** — Figma, Canva, Miro, Gamma, Webflow, WordPress.com, Cloudinary, Higgsfield, Comfy Cloud, Memelord
- **Ventas, marketing y contratación** — Attio, Apollo, Close, Intercom, Pylon, Plain, Klaviyo, Customer.io, Semrush, Ahrefs, Ashby, Indeed
- **Pagos y finanzas** — PayPal, Square, Cashfree Payments, Ramp, Twelve Data
- **Más herramientas de desarrollo** — GitLab, Neon, Netlify, Railway, Prisma Postgres, Sentry, Datadog, Grafana, Better Stack, Globalping, CircleCI, Buildkite, Postman, Semgrep, Mintlify, Resend
- **Datos y análisis** — PostHog, Amplitude, Mixpanel, Statsig, ClickHouse, MotherDuck, Algolia

Algunos no necesitan ningún inicio de sesión y dicen *Sin iniciar sesión.*: actívalos y funcionan. Son **Google Maps**, bajo **Viajes** ([Mapas](../using/maps.md)), y, bajo **Referencia**, documentación que Æven puede consultar: **Context7**, **DeepWiki**, **Microsoft Learn**, **AWS Knowledge**, **Twilio Docs** y **Hugging Face**.

**Microsoft 365** es un solo inicio de sesión para correo, calendario, OneDrive, SharePoint y Teams a la vez. Él, SharePoint, Teams y Azure DevOps necesitan una cuenta profesional o educativa: una cuenta personal de Microsoft no los vincula. Si tu organización tiene que aprobar Æven primero, el conector lo dice y ofrece **Aprobación del administrador**, un enlace para enviar a tu administrador.

**GitHub** también puede conectarse sin iniciar sesión: ábrelo y elige **Usar un token de acceso en su lugar**, luego dale un nombre a la conexión y pega un token de acceso personal.

## La página de un conector

Elige el nombre de un conector para abrir su página: qué le permite hacer a Æven, su interruptor y la cuenta a la que está vinculado. En **Habilidades**, un conector que trae sus propias habilidades las enumera —*Estas habilidades se activan con el conector*— y al elegir una ves qué hace. [Skills](../using/skills.md)

**Todos los conectores** te devuelve a la lista.

## Cuentas que se conectan de otra forma

Algunos servicios se vinculan con un formulario corto en su página en lugar de un inicio de sesión sin más. Activar su interruptor abre esa página.

**Correo electrónico**, **WhatsApp**, **Telegram** y **Discord** añaden cuentas una a una —buzones, números de teléfono, cuentas de Telegram, servidores—, cada una con su propio interruptor. Sus formularios, códigos y mensajes están en su propia página: [Cuentas de correo y de chat](./email-and-chat-accounts.md)

| Servicio | Cómo se vincula |
| --- | --- |
| Salesforce | Tu administrador de Salesforce configura primero una app para Æven y activa el servidor MCP de Salesforce; la página enumera exactamente lo que necesita. Después elige **Conectar una organización**, escribe el **Mi dominio** de tu organización y la **Clave de consumidor** de la app (y el **Secreto de consumidor (si la app lo requiere)**), y elige **Continuar al inicio de sesión del proveedor** |
| Shopify | **Conectar una tienda**: escribe la dirección myshopify.com de tu tienda en **Tienda**; Shopify te pide entonces que instales la app de Æven en esa tienda. **Conectar otra tienda** añade la siguiente |
| Azure DevOps | **Conectar una organización**: escribe su nombre o su dirección dev.azure.com en **Organización**; Microsoft te pide entonces que inicies sesión con una cuenta profesional o educativa |
| Ghost | **Conectar un sitio**: escribe la **Dirección del sitio** y una **Clave de la Admin API**. En Ghost Admin, abre **Settings → Integrations**, añade una integración personalizada y copia su API URL y su clave de la Admin API. **Conectar otro sitio** añade el siguiente |
| Oracle Cloud | Tu administrador de OCI configura primero una aplicación para Æven en un Identity Domain; la página enumera exactamente lo que necesita. Después elige **Conectar una tenancy** y escribe la **URL del servidor MCP**, la **URL del Identity Domain** y el **ID de cliente** y el **Secreto de cliente** de la aplicación, y luego **Continuar al inicio de sesión del proveedor** |

Las tiendas de Shopify aparecen por su dirección en la página de Shopify.

## Tu propio servidor MCP

**MCP personalizado**, en **Conectores personalizados** al final de la página, conecta cualquier cosa que hable el Model Context Protocol por la web. Elige **Agregar servidor** y rellena **Nombre de la conexión**, **URL del servidor MCP** y, si el servidor lo necesita, **Token de acceso**: el token se guarda de forma privada para tu cuenta y no se vuelve a mostrar. Después elige **Conectar**.

Cada servidor aparece con su dirección y **Eliminar**. Un servidor al que Æven no puede llegar queda marcado **No se puede acceder. Elimínalo y agrégalo otra vez.**

Esta es también la vía para un servicio sin conector propio, siempre que ese servicio publique un servidor MCP.

## Qué añade cada conector

| Conector | Æven puede |
| --- | --- |
| Gmail | Leer, buscar, redactar, enviar y organizar tu Gmail |
| Google Drive | Crear y editar Docs, Sheets, Slides y Forms, y gestionar los archivos que abres con Æven |
| Google Calendar | Consultar la disponibilidad y gestionar eventos |
| Google Tasks | Leer, añadir y completar tareas en tus listas de Google Tasks |
| Google Contacts | Buscar, leer y actualizar las personas de tus contactos de Google |
| Google Meet | Crear enlaces de Meet y consultar los registros de tus reuniones |
| BigQuery | Explorar conjuntos de datos y tablas y ejecutar consultas SQL en tus proyectos de Google Cloud |
| Microsoft 365 | Todo lo que hacen los cinco conectores de Microsoft de abajo, con un solo inicio de sesión |
| Outlook | Leer, buscar, redactar, organizar y enviar correo |
| Outlook Calendar | Gestionar calendarios, eventos e invitaciones |
| OneDrive | Buscar, subir, organizar y compartir archivos |
| SharePoint | Trabajar con bibliotecas y listas de sitios |
| Teams | Leer y enviar chats y mensajes de canales |
| GitHub | Trabajar con repositorios, issues y pull requests |
| Slack | Buscar mensajes, archivos, canales y personas; publicar, programar y reaccionar |
| Notion | Buscar, leer, crear y actualizar páginas, bases de datos y comentarios |
| Calendly | Consultar tus reuniones programadas y tipos de evento, compartir enlaces de reserva, y reservar o cancelar reuniones |
| Jira y Confluence | Buscar, leer, crear y actualizar issues de Jira y páginas de Confluence |
| Monday | Leer y actualizar tableros, elementos y actualizaciones |
| Vercel | Consultar proyectos, despliegues, registros de compilación y dominios |
| Cloudflare | Consultar y administrar tus cuentas, zonas, DNS y Workers de Cloudflare |
| AWS | Consultar la documentación de AWS y trabajar con los recursos de tu cuenta de AWS |
| Supabase | Consultar bases de datos, ejecutar migraciones y administrar proyectos, edge functions y almacenamiento |
| Azure DevOps | Trabajar con repositorios, pull requests, elementos de trabajo, pipelines y wikis en tu organización |
| Oracle Cloud | Consultar tu Autonomous AI Database mediante el servidor MCP administrado de tu tenancy |
| Stripe | Consultar clientes, pagos, facturas y suscripciones, y crearlos o modificarlos |
| Salesforce | Buscar, leer, crear y actualizar registros en tu organización |
| Shopify | Gestionar productos, inventario, pedidos, clientes y descuentos |
| Ghost | Escribir y publicar entradas y páginas, enviar newsletters, subir imágenes y gestionar etiquetas y miembros en los sitios que conectas |
| Google Maps | Buscar lugares, planificar rutas con tiempos de viaje, consultar el tiempo y leer enlaces de Maps. [Mapas](../using/maps.md) |
| Discord | Leer servidores y canales; publicar, responder, reaccionar, subir archivos y abrir hilos |
| Telegram | Leer, buscar y enviar mensajes, archivos multimedia, encuestas y cambios de grupo, y consultar tus contactos |
| WhatsApp | Leer, buscar y enviar mensajes, archivos multimedia y cambios de grupo |
| Correo electrónico | Leer, buscar, organizar y enviar el correo de las cuentas que añades |
| MCP personalizado | Lo que hagan las herramientas de ese servidor |

Estos conectores permiten a Æven trabajar en tus cuentas. Para que una aplicación que creaste cobre o envíe mensajes de WhatsApp a tus clientes, consulta [Cobrar en tu aplicación](../apps/payments.md) y [Mensajes de WhatsApp desde tu aplicación](../apps/whatsapp.md).

Las cuentas conectadas son también las que usan los [bots](../automation/automations.md), y algunas pueden activar uno: correo nuevo en una cuenta de correo, un evento en Google Calendar (solo tu calendario principal), Outlook Calendar o Microsoft 365, o actividad en GitHub. [Qué activa un bot](../automation/what-wakes-a-bot.md)

## Qué pregunta antes de actuar

Leer una cuenta funciona por su cuenta. Todo lo que cambia algo — enviar, editar, borrar, reenviar, reaccionar, fijar, silenciar, programar, marcar como leído o cualquier cambio de grupo y de canal — te pregunta antes. En Discord, cada llamada de administración y moderación pregunta por separado y nombra exactamente qué va a cambiar.

Con Notion, Calendly, Jira y Confluence, Monday, Vercel, Cloudflare, AWS, Supabase, BigQuery, Azure DevOps, Oracle Cloud, Stripe, Salesforce y Shopify, Æven se guía por lo que el propio servicio marca como lectura: esas llamadas funcionan por su cuenta y todas las demás preguntan.

Permitir para la tarea cubre esa cuenta y esa operación, así que un lote de cambios parecidos pregunta una vez en lugar de cuarenta. Los conectores propios de un bot son la excepción: al confirmar el bot los aprobaste, así que sus ejecuciones actúan con ellos sin preguntar. [Lo que Æven pregunta antes de actuar](../using/approvals.md)

## Cuando un conector deja de funcionar

La fila del conector dice qué pasó:

| Lo que ves | Qué hacer |
| --- | --- |
| La sesión expiró. Actívalo para iniciar sesión de nuevo. | Activa el interruptor e inicia sesión otra vez |
| **No se pudo completar el inicio de sesión. Activa este conector para intentarlo de nuevo.** | Activa el conector para intentarlo de nuevo |
| Tu administrador debe aprobar esta aplicación | Tu organización tiene que aprobar Æven primero: envíale el enlace **Aprobación del administrador** y luego vuelve a iniciar sesión |
| **No se puede acceder. Elimínalo y agrégalo otra vez.** | Un servidor MCP personalizado está caído o cambió de dirección. Elimínalo y agrégalo otra vez |
| **Slack ya no acepta el inicio de sesión de este espacio de trabajo. Desconéctalo aquí y vuelve a conectar el espacio de trabajo.** | Desactiva Slack y vuelve a activarlo para conectar el espacio de trabajo |
| **Requiere una aplicación OAuth de Google configurada por el administrador de Aeven. No hace falta ningún servidor MCP.**, **Requiere una aplicación de Microsoft configurada por el administrador de Aeven.**, **El inicio de sesión requiere una aplicación OAuth registrada y un servidor MCP compatible en este despliegue.** o *… no está disponible en este despliegue.* | El Æven que usas no está configurado para ese servicio, así que su interruptor no puede conectar. Nada de tu lado lo cambia; GitHub y MCP personalizado pueden conectarse igualmente con un token de acceso |

Un buzón, un número de WhatsApp, una cuenta de Telegram o un servidor de Discord que deja de funcionar lo dice en su propia fila. [Cuando una cuenta deja de funcionar](./email-and-chat-accounts.md#when-an-account-stops-working)

Si un cambio no llega a aplicarse, la página dice **La operación falló. Revisa la conexión y los valores ingresados, y vuelve a intentarlo.** Revisa tu conexión a internet y lo que escribiste, y vuelve a intentarlo.

[Solucionar un problema](../help/troubleshooting.md) cubre el resto.

## Quitar el acceso

Desactiva el interruptor de un conector para desconectarlo: Æven elimina la conexión y revoca lo que el proveedor le permite revocar, y la siguiente tarea que necesite ese servicio tendrá que pedirlo de nuevo. Revocar a Æven desde la página de seguridad del propio proveedor tiene el mismo efecto, y la fila te pide entonces que vuelvas a iniciar sesión.

Un servidor MCP personalizado se quita con **Eliminar** en su fila. Los buzones, los números de WhatsApp, las cuentas de Telegram y los servidores de Discord se quitan uno a uno en la página de su conector. [Pausar o quitar una cuenta](./email-and-chat-accounts.md#pause-or-remove-an-account)

## Qué sale de tu computadora

El contenido de los conectores son datos de otras personas: el texto de los mensajes, los nombres de archivos, las listas de miembros, los registros y los calendarios llegan al modelo que responde, igual que un archivo que adjuntas. La [Política de privacidad](../legal/privacy.md) explica qué significa eso.

## Relacionado

- [Cuentas de correo y de chat](./email-and-chat-accounts.md)
- [Skills](../using/skills.md)
- [Lo que Æven pregunta antes de actuar](../using/approvals.md)
- [Bots](../automation/automations.md)
