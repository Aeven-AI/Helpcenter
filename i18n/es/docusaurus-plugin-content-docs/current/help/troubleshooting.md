---
title: Solucionar un problema
description: Qué probar cuando Æven no arranca, no responde, pierde la conexión o se detiene en mitad de una tarea.
---

# Solucionar un problema

La mayoría de los problemas entran en unos pocos casos. Empieza por el síntoma, o busca en esta página las palabras que te mostró Æven.

## Un mensaje falla de inmediato

| Qué ves | Qué probar |
| --- | --- |
| Un error de inicio de sesión o de permisos | Cierra la sesión y vuelve a iniciarla desde el menú del avatar |
| Un mensaje sobre créditos o un límite de plan | Consulta [Planes y créditos](../account/plans-and-credits.md) |
| Un error de modelo que nombra al proveedor | Cambia de modelo en el cuadro de mensaje, o revisa el proveedor en **Ajustes → Proveedores**, y vuelve a enviar. [Elegir un modelo](../using/models.md) |
| **Este modelo no está disponible: elige uno para continuar** | Elige otro modelo. [Elegir un modelo](../using/models.md#cuando-un-modelo-no-esta-disponible) |
| *Ningún dispositivo recibió este mensaje*, **Edición no aplicada** o **Comando interrumpido** | El dispositivo que ejecuta la conversación no lo recibió; se te devuelve el texto. [Cómo trabajan juntos tus dispositivos](../using/devices-together.md#when-a-message-does-not-get-through) |
| Un mensaje sobre la red | Comprueba tu conexión. La aplicación de escritorio usa los ajustes de proxy de tu computadora, así que si estás detrás de un proxy, revísalos ahí |

## Æven dice Desconectado

Cuando la aplicación pierde el contacto con la parte de Æven que hace el trabajo durante más de un minuto, un aviso dice **Desconectado**. Se reconecta sola y dice **Conectado** cuando vuelve; para intentarlo ya, elige **Desconectado, reconectar ahora**. Si no vuelve, comprueba tu conexión y, en la aplicación de escritorio, sal de Æven y vuelve a abrirlo.

## No puedes iniciar sesión

La pantalla de inicio de sesión dice qué salió mal. [Tu cuenta](../account/your-account.md#mensajes-al-iniciar-sesión) enumera los mensajes y qué hacer con cada uno, incluido el bloqueo de 15 minutos tras demasiados intentos.

## La sincronización está en pausa

**Ajustes → Cuenta → Sincronización** muestra **Sincronización en pausa** con una señal de aviso que explica por qué. No se pierde nada de tu dispositivo; [Sincronización](../account/sync.md#cuando-la-sincronización-se-pausa) dice qué hacer con cada mensaje.

## Una parte de los Ajustes no carga

Una sección que dice **No se pudo cargar esto.** o **No se pudo cargar ahora.** no pudo llegar a tu cuenta. Elige **Reintentar**; si sigue fallando, comprueba tu conexión.

## Una tarea se detiene a medias

Lee la última línea de la conversación: nombra lo que falló. Enviar «continúa» reanuda desde donde se detuvo. Si el mismo paso falla dos veces, normalmente la petición es demasiado amplia: divídela en dos más pequeñas.

Cuando una respuesta no puede terminarse, una tarjeta dice por qué —por ejemplo **Este modelo no está disponible en este dispositivo**— y qué hacer. [Cuando una respuesta se detiene](../using/follow-the-work.md#when-an-answer-stops)

## Una aplicación conectada dejó de funcionar

Su acceso se revocó o caducó. Abre **Ajustes → Conectores**, vuelve a vincular la cuenta y reintenta la tarea. [Conectores](../connections/connected-apps.md).

## Una aplicación que creaste no funciona

Cuéntale a Æven, en la conversación donde la creaste, qué hiciste y qué viste; encuentra la causa y corrige la aplicación. Si el problema es publicar, instalar o los recordatorios, mira antes aquí:

- [Publicar un sitio o una aplicación web](../using/web-apps.md#publish-it)
- [Instalar o lanzar una app para el teléfono](../apps/phone-apps.md#when-something-stops-you)
- [La IA de la aplicación dejó de responder](../apps/ai-in-apps.md#who-pays)
- [Los recordatorios de WhatsApp no llegan](../apps/whatsapp.md#when-reminders-do-not-arrive)

## Un archivo no apareció donde esperabas

Comprueba la carpeta en el control de carpetas: una tarea escribe en la carpeta que se le dio. La conversación nombra cada archivo que escribe, así que busca el nombre en la conversación.

| Qué dice | Dónde mirar |
| --- | --- |
| **No se pudo abrir la carpeta** | [Elegir una carpeta](../using/choose-a-folder.md#añadir-una-carpeta) |
| *Puede que se haya creado en otro de tus dispositivos* | El archivo está en otra computadora. [Sigue lo que hace Æven](../using/follow-the-work.md#archivos-e-imágenes-en-la-conversación) |
| **Sin acceso al repositorio**, **No hay suficiente espacio en disco** o **No se encuentra la carpeta** en el menú de un espacio de trabajo | [Los archivos del espacio de trabajo en todas tus computadoras](../using/workspace-sync.md#el-estado-en-el-menú-del-espacio-de-trabajo) |

## La terminal muestra un mensaje

**Se alcanzó el límite de terminales.**, **El espacio de trabajo de esta conversación aún no tiene carpeta en este equipo.** y **Esta conversación se ejecuta en otro dispositivo.** tienen cada uno su solución en [La terminal](../using/terminal.md#cuando-algo-falla).

## Falló una imagen, un clip o una película

| Qué dice | Dónde mirar |
| --- | --- |
| **Falló la generación de la imagen** o **Falló la generación del video** en el marco | Haz clic en la marca de aviso para leer por qué. [Imágenes y vídeo](../using/images-and-video.md#mientras-se-crea) |
| **No se pudo mostrar la animación** | Haz clic en la marca de aviso para leer por qué. [Películas Motion](../using/motion-films.md#if-the-film-does-not-show) |

## Enviar o compartir un proyecto no funcionó

**Este proyecto es demasiado grande para enviarlo.**, **Activa la sincronización en Ajustes en este dispositivo y vuelve a intentarlo.**, **Tu rol no permite este cambio.** y los demás mensajes de copias, transferencias e invitaciones tienen cada uno su solución en [Enviar, transferir o compartir un proyecto](../using/share-a-project.md#when-it-does-not-work).

## Una conversación ha desaparecido

Una conversación eliminada espera 14 días en **Conversaciones eliminadas**: marca **Opciones de vista → Mostrar eliminadas** en la barra lateral para verla, y luego ábrela y restáurala. [Eliminar y restaurar conversaciones](../using/trash.md)

## No llegan notificaciones

Comprueba **Ajustes → Apariencia → Notificaciones** en ese dispositivo. **Desactivadas en los ajustes de este dispositivo.** significa que tu sistema o tu navegador las bloquea. En un iPhone, añade primero Æven a tu pantalla de inicio; en Brave, activa la mensajería push. [Notificaciones](../account/notifications.md)

## Un bot no se ejecuta

Algunos de estos mensajes aparecen en inglés sea cual sea tu idioma.

| Qué dice | Dónde mirar |
| --- | --- |
| **Vuelve a conectarte para gestionar los bots. Las programaciones guardadas no se han eliminado.** | [Bots](../automation/automations.md#la-página-bots) |
| **No se pudieron cargar los bots.** | Comprueba tu conexión y vuelve a abrir **Bots** |
| *This bot needs your computer. Run it from Aeven on that computer.* | [Dónde se ejecuta un bot](../automation/where-bots-run.md#choose) |
| **Tu ordenador (sin configurar)** | [Dónde se ejecuta un bot](../automation/where-bots-run.md#æven-cloud-o-tu-computadora) |
| *Wait for the active run to finish.* o *This run already has a linked retry. Inspect that retry first.* | [Reintentar una ejecución](../automation/bot-runs.md#retry) |

## El dictado no funciona

**El acceso al micrófono está desactivado. Actívalo en los ajustes del navegador y del sistema.**, **No se pudo descargar el modelo de voz. Inténtalo de nuevo.** y los demás mensajes del micrófono y de **Ajustes → Apariencia → Voz** se explican en [Dictado y lectura en voz alta](../using/dictation.md).

## Æven no puede obtener tu ubicación

**Los ajustes de tu sistema no permiten que Aeven use tu ubicación.** y **La ubicación está bloqueada para este sitio.** se explican en [Compartir tu ubicación](../using/location.md#cuando-no-funciona).

## La memoria no se inició

**La memoria no se inició. Reinicia Aeven para recuperarla; tus memorias guardadas están a salvo.** [Lo que Æven recuerda](../using/memory.md#cuando-la-memoria-no-carga)

## Una versión nueva no se instala

Elige **Check for Updates…** en el menú **Aeven** de un Mac o en el menú **Help** de Windows y Linux. Cuando la actualización esté descargada, elige **Reiniciar e instalar**. Si dice **No se pudo buscar la actualización**, comprueba tu conexión y elige **Reintentar**. Si instalaste Æven desde Microsoft Store, actualízalo desde la Store. [La aplicación de escritorio](../account/desktop-app.md#actualizaciones)

## Æven no arranca

- **Aeven could not start** muestra el error en una ventana y busca una versión más reciente. Si te ofrece una, elige **Restart and Update**: una versión nueva suele resolverlo.
- **Æven started without some features** nombra las partes que no arrancaron. Sal de Æven y vuelve a abrirlo.

[La aplicación de escritorio](../account/desktop-app.md#al-arrancar) da más detalles de ambos.

## Æven pregunta antes de salir

**Aeven is still working** significa que hay una tarea en marcha y que salir la detendría. Elige **Cancel** para dejar que termine, o **Quit Anyway**.

## Aquí no hay nada que encaje

Envía lo que pasó a [help@aeven.io](mailto:help@aeven.io): qué pediste, qué viste, la hora a la que ocurrió y, en la aplicación de escritorio, la versión que muestra **About Aeven**. Una captura de pantalla de la conversación suele bastarnos para reproducirlo; si Æven no pudo arrancar, copia el texto del error de su ventana.
