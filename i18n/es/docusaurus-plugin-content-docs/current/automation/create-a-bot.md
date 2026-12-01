---
title: Crear o cambiar un bot
description: Describe una rutina en el compositor de Bots o parte de una idea, revisa lo que Æven te muestra antes de confirmar y cambia un bot más tarde escribiendo solo el cambio.
---

# Crear o cambiar un bot

Un bot se crea describiéndolo, no rellenando un formulario. Æven convierte tus palabras en un bot y te lo muestra antes de guardar nada.

## Descríbelo

Abre **Bots** en la barra lateral y escribe en el compositor de abajo, **Describe un bot nuevo**: *«cada día laborable a las 7:30, resúmeme el calendario de hoy y el correo que necesita mi atención, y envíamelo por Slack»*. Di qué hacer, cuándo y adónde debe ir el resultado.

Æven pregunta solo lo que le falta — qué cuenta, a qué hora, en qué zona horaria — y luego muestra lo que va a guardar:

| Lo que muestra Æven | Qué significa |
| --- | --- |
| La tarea | Escrita completa, tal como la leerá cada ejecución |
| Qué lo activa | Horarios, correo nuevo, eventos del calendario, actividad en GitHub, un disparador externo u otro bot. [Qué activa un bot](./what-wakes-a-bot.md) |
| Sus conectores | Las cuentas conectadas que puede usar — y que usará sin preguntar. [Qué puede hacer un bot](./bot-permissions.md) |
| Su acceso a archivos | Si solo puede leer, o también crear y editar archivos |
| Lo que necesita de tu computadora | Tus archivos, tu navegador o tus apps, si necesita algo. Esto decide [dónde se ejecuta](./where-bots-run.md) |

No se guarda nada hasta que confirmas, y antes puedes cambiar cualquier cosa en la conversación. El bot aparece entonces en la página **Bots**. Elige **Ejecutar ahora** una vez para ver un resultado real antes de fiarte del horario.

Cada ejecución empieza una conversación nueva que solo conoce la tarea del bot, y un bot no puede hacerte preguntas ni crear otros bots mientras se ejecuta. Pon en la petición todo lo que necesita: qué bandeja, qué canal, qué no debe tocar.

Cada ejecución usa el modelo con el que empezaban las conversaciones nuevas cuando creaste el bot. Elegir otro modelo después no cambia el del bot. [Elegir un modelo](../using/models.md)

## Partir de una idea {#ideas}

Debajo de tus bots, **Ideas** reúne peticiones ya preparadas. Al seleccionar una, su petición completa se pone en el compositor sin enviarse, para que la leas y la cambies antes. Cada idea muestra la hora que propone, como *Días laborables a las 7:30*, en tu propia zona horaria; pide otra hora antes de confirmar. La mayoría te hace primero algunas preguntas y dice lo que el bot no debe hacer nunca, como enviar correo o publicar.

| Grupo | Idea | Qué hace | Lee |
| --- | --- | --- | --- |
| Para tu función | **Bot de marketing** | Un plan de contenido semanal, tendencias y movimientos de la competencia, y publicaciones con tu estilo | |
| | **Bot de ventas** | Tu cartera cada mañana, seguimientos redactados y nuevos clientes potenciales investigados cuando te escriben | Correo, calendario |
| | **Bot de soporte** | Nuevas consultas de clientes clasificadas en cuanto llegan, respuestas redactadas, problemas urgentes señalados | Correo |
| | **Bot de selección** | Nuevas candidaturas evaluadas, una lista corta y huecos para entrevistas | Correo, calendario |
| | **Bot de finanzas** | Facturas por emitir o reclamar, pagos pendientes y en qué se fue el dinero | Correo |
| | **Bot jefe de gabinete** | Tu día preparado, tus reuniones resumidas y tu actualización semanal redactada | Calendario, correo |
| | **Bot de ingeniería** | Revisiones pendientes, comprobaciones fallidas y nuevas incidencias clasificadas en cuanto se abren | GitHub |
| | **Bot de creación de contenido** | Ideas nuevas a partir de las noticias de hoy en tu nicho, con una publicación lista | |
| Empezar el día | **Resumen matutino** | Tu calendario, el correo que necesita respuesta, el clima y las noticias que sigues | Calendario, correo |
| | **Triaje de la bandeja** | Separa lo que necesita respuesta y redacta respuestas a lo urgente | Correo |
| | **Preparación de reuniones** | Con quién te ves hoy, qué se habló antes y qué preguntar | Calendario |
| | **Seguimiento pendiente** | Hilos en los que debes una respuesta o alguien te debe una | Correo |
| Planificar la semana | **La semana que viene** | Tus reuniones, plazos y tiempo libre que conviene proteger antes de que empiece el lunes | Calendario |
| | **Revisión semanal** | Lo que terminaste, lo que se retrasó y las prioridades de la próxima semana | |
| Mantente al día | **Informe diario** | Lo que de verdad es nuevo en tus temas, con fuentes | |
| | **Vigilancia de competidores** | Lanzamientos, precios, financiación y contrataciones de las empresas que sigues | |
| | **Resumen de investigación** | Los artículos y estudios más importantes de la semana, explicados con claridad | |
| | **Alertas de menciones** | Dónde se habla de ti, de tu empresa o de tu producto en internet | |
| Trabajo y dinero | **Búsqueda de empleo** | Puestos nuevos que encajan con tu perfil, con CV a medida para los mejores | |
| | **Ideas de contenido** | Ideas para publicar a partir de las noticias de la semana en tu campo, una redactada con tu voz | |
| | **Repaso de GitHub** | Revisiones que te esperan, comprobaciones fallidas e issues nuevos | GitHub |
| | **Facturas y renovaciones** | Cargos nuevos, próximas renovaciones y subidas de precio en tus recibos | Correo |
| Vida diaria | **Plan de comidas** | Cinco cenas de entre semana que encajan con tu dieta, más una lista de compras | |
| | **Planes de fin de semana** | Eventos, exposiciones y planes que valen la pena cerca de ti | |
| | **Vigilancia de precios** | Sigue lo que quieres comprar y detecta bajadas de precio reales | |
| | **Práctica de idiomas** | Una lección diaria de diez minutos con palabras nuevas, gramática y un test | |

**Ideas para ti**, al principio de las ideas, le pide a Æven que te sugiera tres bots a tu medida, a partir de lo que ya sabe de tu trabajo, tus intereses, tus rutinas y tus cuentas conectadas. Cada uno viene con cuándo se ejecutaría y por qué te encaja. Si Æven aún no sabe lo suficiente de ti, primero hace hasta tres preguntas cortas y luego pregunta cuál configurar.

### Conecta las cuentas que lee una idea

Una idea que lee tu correo, tu calendario o GitHub muestra **Conectar correo**, **Conectar calendario** o **Conectar GitHub** mientras esa cuenta no está conectada; abre ese conector en los ajustes. Mientras falte alguna de esas cuentas, una tarjeta **Conecta tus cuentas** aparece tras las ideas, y **Conectar cuentas** abre la lista de conectores. [Conectores](../connections/connected-apps.md)

## Cambiar un bot {#change}

Abre el bot, o elige **Más → Editar** en su tarjeta. El compositor de la página del bot dice **Cambia este bot…**. Escribe solo el cambio:

> Pásalo a las 7:00 y sáltate los fines de semana.

> Avísame solo cuando el precio baje de 300 €.

> Actívalo también cuando se publique una release.

Tu mensaje ya nombra el bot. Æven te muestra la nueva versión y la guarda cuando confirmas. Puedes cambiar la tarea, lo que lo activa, sus conectores, su acceso a archivos, qué hace una activación mientras hay una ejecución en marcha y lo que necesita de tu computadora. Una ejecución que ya está en marcha conserva la versión con la que empezó.

**Pausar**, **Reanudar** y **Eliminar** tienen sus propios botones, y también dónde se ejecuta el bot: **Elegir dónde se ejecuta**. [Bots](./automations.md) · [Dónde se ejecuta un bot](./where-bots-run.md)

## Relacionado

- [Bots](./automations.md)
- [Bots que vale la pena configurar](../tips/useful-bots.md)
- [Qué activa un bot](./what-wakes-a-bot.md)
- [Qué puede hacer un bot](./bot-permissions.md)
- [Conectores](../connections/connected-apps.md)
