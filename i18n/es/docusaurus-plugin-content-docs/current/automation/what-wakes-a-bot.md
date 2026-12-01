---
title: Qué activa un bot
description: Horarios, correo nuevo, eventos del calendario, actividad en GitHub, un disparador externo u otro bot — qué hace cada uno, cómo se lee en la tarjeta del bot y qué hace una activación mientras una ejecución sigue en marcha.
---

# Qué activa un bot

Un bot puede tener más de una forma de activarse — por ejemplo, un horario semanal y el correo nuevo. Su tarjeta muestra una línea por cada una. Las eliges con palabras al [crear o cambiar el bot](./create-a-bot.md); Æven te las muestra antes de guardar. Un bot sin nada que lo active solo se ejecuta cuando eliges **Ejecutar ahora**.

| Se activa | Cómo funciona | En la tarjeta, por ejemplo |
| --- | --- | --- |
| Un horario | A las horas que elegiste; mira [Horarios](#schedules) | *Días laborables a las 7:30* |
| Correo nuevo | Cuando llega correo a una cuenta de correo que conectaste, si quieres solo de un remitente o sobre un asunto. Æven mira cada dos minutos. La primera comprobación solo anota lo que ya hay | *Cuando llega un correo nuevo de ana@example.com* |
| Un evento del calendario | Un tiempo fijo, de hasta 24 horas, antes o después de que empiece cada evento, o justo al empezar. Mira [Eventos del calendario](#calendar-events) | *30 minutos antes de cada evento del calendario con un invitado externo* |
| Actividad en GitHub | Cuando un repositorio envía un evento — un issue nuevo, un pull request, una release publicada. Se puede limitar a algunos eventos, algunas acciones y un repositorio | *Con actividad en GitHub en acme/app (release) cuando published* |
| Un disparador externo | Cuando otro servicio envía una petición a la dirección privada del bot con su clave. [Iniciar un bot desde otro servicio](./start-from-outside.md) | *Cuando un servicio externo envía a su webhook* |
| Otro bot | Cuando un bot con el que lo conectaste le pasa una tarea. [Tableros](./boards.md) | *Cuando Investigador le pasa una tarea; Investigador recibe el resultado* |

GitHub y el disparador externo necesitan además un paso en el otro servicio: [Iniciar un bot desde otro servicio](./start-from-outside.md).

## Horarios {#schedules}

| Horario que puedes elegir | Se ejecuta | En la tarjeta |
| --- | --- | --- |
| A diario a una hora | Todos los días a esa hora | *Todos los días a las 8:00* |
| Días laborables a una hora | De lunes a viernes | *Días laborables a las 7:30* |
| Ciertos días de la semana | Esos días cada semana | *Cada lunes, jueves a las 9:00* |
| Una vez, en una fecha | Una sola ejecución | *Una vez, …* |
| Cada cierto número de minutos | Con ese intervalo | *Cada 30 minutos* |
| Cada cierto número de horas, en un minuto concreto | Contando desde medianoche, en ese minuto | *Cada 2 horas, 15 minutos después de la hora* |
| En días elegidos del mes | En esas fechas | *El día 1, 15 de cada mes a las 9:00* |
| El primer, segundo, tercer o cuarto día de la semana indicado del mes | Ese día de la semana cada mes | *El primer lunes de cada mes a las 9:00* |
| Cada año en una fecha | Una vez al año | *Cada año el 3 de marzo a las 8:00* |
| Un horario personalizado | Una expresión cron que escribes tú | *Con la programación personalizada …* |

Cada horario conserva la zona horaria con la que se creó. Los intervalos no pueden ser de menos de cinco minutos, y un mes que no tiene la fecha elegida se salta. No se puede elegir el último día de la semana de un mes.

Cualquier horario puede llevar una fecha de fin, tras la cual el bot se detiene solo; la tarjeta añade entonces *, hasta …*, y **Próxima ejecución** dice **Programación terminada** cuando ya no quedan fechas. Un horario también puede empezar cada ejecución hasta 30 minutos más tarde — la tarjeta añade *, con hasta … de retraso* — para que varios bots previstos para el mismo minuto no empiecen todos a la vez.

## Eventos del calendario {#calendar-events}

La activación por calendario funciona con Google Calendar (tu calendario principal), Outlook Calendar y Microsoft 365, y puede limitarse a uno de ellos. También puede limitarse a eventos:

- cuyo título contiene una palabra;
- con una persona concreta;
- con un invitado externo, o sin ninguno — alguien cuya dirección no es de tu propio dominio;
- que aceptaste, o que aún no aceptaste.

Los eventos de todo el día y los cancelados no lo activan. Si una reunión cambia de hora, el bot se activa a la nueva hora, y nunca dos veces por la misma reunión.

## Mientras se ejecuta {#while-it-is-running}

Si un bot se activa mientras una ejecución sigue en marcha, hace una de tres cosas, que se muestra en **Mientras se ejecuta**, en la tarjeta **Avanzado** del bot:

| Se muestra | Qué pasa | Va bien para |
| --- | --- | --- |
| **Una nueva activación se omite.** | Lo predeterminado. La nueva activación queda como **Omitida** | Informes y resúmenes |
| **Una nueva activación espera su turno.** | Empieza cuando termina la ejecución actual. Pueden esperar hasta cinco; las que pasen de ahí se omiten | Un bot que responde a cada mensaje, para no perder ninguno |
| **Una nueva activación se ejecuta a la vez.** | Empieza en el momento | Trabajos independientes |

Para cambiarlo, escríbelo en **Cambia este bot…** en la página del bot.

## Relacionado

- [Bots](./automations.md)
- [Crear o cambiar un bot](./create-a-bot.md)
- [Iniciar un bot desde otro servicio](./start-from-outside.md)
- [Ejecuciones y resultados](./bot-runs.md)
- [Conectores](../connections/connected-apps.md)
