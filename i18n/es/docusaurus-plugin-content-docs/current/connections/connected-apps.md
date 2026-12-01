---
title: Conectores
description: Da a Æven acceso a tu correo, calendario, archivos, repositorios, chats, herramientas de negocio y cuentas en la nube — un clic para la mayoría de los servicios, un formulario corto o una cuenta vinculada para el resto.
---

# Conectores

Un conector es el acceso a una cuenta que ya tienes: un buzón, un calendario, un disco, un repositorio, un chat de equipo, un espacio de trabajo, una tienda, una cuenta en la nube. Una vez conectado, se convierte en algo que Æven puede usar dentro de una tarea — «resume el correo de hoy», «qué tengo mañana en el calendario», «abre un pull request para esto», «añade estas notas a la página del T3 en Notion».

Los conectores están en **Ajustes → Conectores**, bajo los encabezados **Comunicación**, **Productividad**, **Herramientas de desarrollo**, **Ventas y marketing**, **Comercio y compras**, **Servicios financieros** y, al final, **Conectores personalizados**. **Buscar conectores**, arriba, acota la lista. La página que está a su lado, [Habilidades](../using/skills.md), reúne los procedimientos que los usan.

## Conectar una cuenta

1. Abre **Ajustes → Conectores**.
2. Activa el interruptor junto al servicio.
3. Su página de inicio de sesión se abre en tu navegador. Aprueba el acceso que pide.
4. De vuelta en Æven, el interruptor sigue **Activado** y el conector está listo en tus conversaciones.

Si el navegador no se abrió, elige **Continuar al inicio de sesión del proveedor** en la página que muestra Æven y vuelve cuando hayas iniciado sesión.

El inicio de sesión con un clic funciona para:

- **Google** — Gmail, Google Drive, Google Calendar, Google Tasks, Google Contacts, Google Meet, BigQuery
- **Microsoft** — Microsoft 365, Outlook, Outlook Calendar, OneDrive, SharePoint, Teams
- **Herramientas de trabajo** — Slack, Notion, Calendly, Jira y Confluence (Atlassian), Monday, Stripe
- **Herramientas de desarrollo** — GitHub, Vercel, Cloudflare, AWS, Supabase

**Microsoft 365** es un solo inicio de sesión para correo, calendario, OneDrive, SharePoint y Teams a la vez. Él, SharePoint, Teams y Azure DevOps necesitan una cuenta profesional o educativa: una cuenta personal de Microsoft no los vincula. Si tu organización tiene que aprobar Æven primero, el conector lo dice y ofrece **Aprobación del administrador**, un enlace para enviar a tu administrador.

**GitHub** también puede conectarse sin iniciar sesión: ábrelo y elige **Usar un token de acceso en su lugar**, luego dale un nombre a la conexión y pega un token de acceso personal.

## La página de un conector

Elige el nombre de un conector para abrir su página: qué le permite hacer a Æven, su interruptor y la cuenta a la que está vinculado. En **Habilidades**, un conector que trae sus propias habilidades las enumera —*Estas habilidades se activan con el conector*— y al elegir una ves qué hace. [Skills](../using/skills.md)

**Todos los conectores** te devuelve a la lista.

## Cuentas que se conectan de otra forma

Algunos servicios se vinculan con un formulario corto en su página en lugar de un inicio de sesión sin más. Activar su interruptor abre esa página.

| Servicio | Cómo se vincula |
| --- | --- |
| Correo electrónico | **Agregar cuenta de correo**: tu **Dirección de correo** y **Contraseña**, y luego **Correo entrante**: **IMAP (recomendado)** para carpetas, marcas y borradores, o **POP3** solo para la bandeja de entrada. Æven rellena los servidores habituales de Gmail, Outlook, iCloud, Yahoo, Fastmail, GMX y web.de y los deduce para otras direcciones; ajusta **Servidor entrante** y **Servidor saliente (SMTP)** si tu proveedor indica otros. Desmarca **Enviar correo desde esta cuenta (SMTP)** para que sea **Solo recibir**. Usa una contraseña de aplicación donde tu proveedor la exija: Gmail, iCloud, Outlook y Yahoo lo hacen con la verificación en dos pasos. Æven prueba la conexión antes de guardarla |
| WhatsApp | **Vincular un número de WhatsApp** y, en tu teléfono, abre WhatsApp → **Ajustes → Dispositivos vinculados → Vincular un dispositivo** y escanea el código. **Vincular con número de teléfono** te da un código para escribirlo en WhatsApp en vez de escanearlo |
| Telegram | **Iniciar sesión en una cuenta de Telegram** y, en tu teléfono, abre Telegram → **Ajustes → Dispositivos → Vincular dispositivo de escritorio** y escanea el código. **Iniciar sesión con un número de teléfono** pide tu número, el código que te envía Telegram y tu contraseña de verificación en dos pasos si la tienes |
| Discord | **Agregar servidor**: Discord se abre en tu navegador; elige el servidor al que añadir el bot de Æven y vuelve. Cada servidor muestra quién lo agregó |
| Salesforce | Tu administrador de Salesforce configura primero una app para Æven y activa el servidor MCP de Salesforce; la página enumera exactamente lo que necesita. Después elige **Conectar una organización**, escribe el **Mi dominio** de tu organización y la **Clave de consumidor** de la app (y el **Secreto de consumidor** si la app lo requiere), y elige **Continuar al inicio de sesión del proveedor** |
| Shopify | **Conectar una tienda**: escribe la dirección myshopify.com de tu tienda en **Tienda**; Shopify te pide entonces que instales la app de Æven en esa tienda. **Conectar otra tienda** añade la siguiente |
| Azure DevOps | **Conectar una organización**: escribe su nombre o su dirección dev.azure.com en **Organización**; Microsoft te pide entonces que inicies sesión con una cuenta profesional o educativa |
| Oracle Cloud | Tu administrador de OCI configura primero una aplicación para Æven en un Identity Domain; la página enumera exactamente lo que necesita. Después elige **Conectar una tenancy** y escribe la **URL del servidor MCP**, la **URL del Identity Domain** y el **ID de cliente** y el **Secreto de cliente** de la aplicación, y luego **Continuar al inicio de sesión del proveedor** |

Las cuentas de correo, los números de WhatsApp, las cuentas de Telegram y los servidores de Discord pueden vincularse más de una vez; cada uno es su propia fila con su propio interruptor, así que puedes pausar uno y mantener los demás. El interruptor del conector en la lista los pausa o los reanuda todos a la vez sin desvincular ninguno. La fila de una cuenta de correo también tiene **Editar conexión**, para cambiar sus servidores o su contraseña. Las tiendas de Shopify aparecen por su dirección en la página de Shopify.

WhatsApp y Telegram se vinculan como un dispositivo de tu propia cuenta: la sesión, y los mensajes y descargas que obtiene, se quedan en esta computadora. Si WhatsApp o Telegram no está disponible en el dispositivo que usas, su página lo dice.

Cuando Æven lee mensajes de WhatsApp en una conversación, aparecen como una tarjeta de chat: fotos, stickers y documentos en su sitio, y notas de voz que puedes reproducir.

## Tu propio servidor MCP

**MCP personalizado**, en **Conectores personalizados** al final de la página, conecta cualquier cosa que hable el Model Context Protocol por la web. Elige **Agregar servidor** y rellena **Nombre de la conexión**, **URL del servidor MCP** y, si el servidor lo necesita, **Token de acceso**: el token se guarda de forma privada para tu cuenta y no se vuelve a mostrar. Después elige **Conectar**.

Cada servidor aparece con su dirección y **Eliminar**. Un servidor al que Æven no puede llegar queda marcado **No se puede acceder**: elimínalo y agrégalo otra vez.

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
| Discord | Leer servidores y canales; publicar, responder, reaccionar, subir archivos y abrir hilos |
| Telegram | Leer, buscar y enviar mensajes, archivos multimedia, encuestas y cambios de grupo |
| WhatsApp | Leer, buscar y enviar mensajes, archivos multimedia y cambios de grupo |
| Correo electrónico | Leer, buscar, organizar y enviar el correo de las cuentas que añades |
| MCP personalizado | Lo que hagan las herramientas de ese servidor |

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
| No se pudo completar el inicio de sesión | Activa el conector para intentarlo de nuevo |
| Tu administrador debe aprobar esta aplicación | Tu organización tiene que aprobar Æven primero: envíale el enlace **Aprobación del administrador** y luego vuelve a iniciar sesión |
| No se puede acceder | Un servidor MCP personalizado está caído o cambió de dirección. Elimínalo y agrégalo otra vez |
| El servidor rechazó la contraseña | La contraseña de una cuenta de correo cambió. Elimina la cuenta y agrégala de nuevo |
| Este número se quitó de Dispositivos vinculados en el teléfono | Desvincula WhatsApp aquí y vuelve a vincular el número |
| Telegram cerró esta sesión | Vuelve a iniciar sesión en esa cuenta de Telegram |
| El bot de Aeven ya no está en este servidor | Elimina el servidor de Discord aquí y agrégalo de nuevo |
| Slack ya no acepta el inicio de sesión de este espacio de trabajo | Desconecta Slack y vuelve a conectar el espacio de trabajo |

[Solucionar un problema](../help/troubleshooting.md) cubre el resto.

## Quitar el acceso

Desactiva el interruptor de un conector para desconectarlo: Æven elimina la conexión y revoca lo que el proveedor le permite revocar, y la siguiente tarea que necesite ese servicio tendrá que pedirlo de nuevo. Revocar a Æven desde la página de seguridad del propio proveedor tiene el mismo efecto, y la fila te pide entonces que vuelvas a iniciar sesión.

Las cuentas que se vinculan de otra forma se quitan una a una en la página del conector:

| Servicio | Control | Qué hace |
| --- | --- | --- |
| Correo electrónico | **Eliminar** en la fila de la cuenta | Quita ese buzón |
| WhatsApp | **Desvincular WhatsApp** | Quita Æven de los dispositivos vinculados del número y borra sus mensajes locales |
| Telegram | **Desvincular Telegram** | Cierra esa sesión de Telegram y borra sus datos locales |
| Discord | **Eliminar servidor** | Quita el bot de Æven del servidor y borra la conexión |
| MCP personalizado | **Eliminar** | Quita ese servidor |

## Qué sale de tu computadora

El contenido de los conectores son datos de otras personas: el texto de los mensajes, los nombres de archivos, las listas de miembros, los registros y los calendarios llegan al modelo que responde, igual que un archivo que adjuntas. La [Política de privacidad](../legal/privacy.md) explica qué significa eso.

## Relacionado

- [Skills](../using/skills.md)
- [Lo que Æven pregunta antes de actuar](../using/approvals.md)
- [Bots](../automation/automations.md)
