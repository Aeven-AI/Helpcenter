---
title: Bots
description: Una tarea que se ejecuta sola — según un horario, cuando llega un correo o se acerca una reunión, con actividad en GitHub o cuando otro bot le pasa trabajo. La página Bots, la página de cada bot y cómo ejecutar, detener, pausar, cambiar o eliminar un bot.
---

# Bots

Un bot es una tarea que se repite por su cuenta: un resumen matinal, un repaso de la bandeja de entrada, la preparación de una reunión, un cierre semanal, una comprobación de una página que te importa. Lo describes una vez, con palabras; se activa según un horario o cuando pasa algo, deja una conversación con el resultado y te dice cuándo se ejecutó por última vez y cuándo lo hará la próxima.

Los bots pertenecen a tu cuenta: uno que creas en un dispositivo aparece en los demás, y a la hora programada se ejecuta una sola vez, no una por dispositivo.

## La página Bots

Abre **Bots** en la barra lateral. Arriba hay dos pestañas: **Bots** muestra tus bots, tus [tableros](./boards.md) y las **Ideas**; **Ejecuciones** muestra todas las ejecuciones de todos tus bots. El compositor de abajo dice **Describe un bot nuevo**: ahí es donde [creas uno](./create-a-bot.md).

Si aún no tienes bots, la página dice **Crea tu primer bot**, *Elige una idea abajo o describe una rutina en el cuadro de texto.*, y muestra las ideas directamente.

Cada bot tiene una tarjeta:

| En la tarjeta | Qué muestra |
| --- | --- |
| Nombre y líneas de activación | Una línea por cada cosa que activa el bot, como *Días laborables a las 7:30* o *30 minutos antes de cada evento del calendario con un invitado externo*. [Qué activa un bot](./what-wakes-a-bot.md) |
| **Próxima ejecución** | La fecha y hora de la próxima ejecución programada; **En pausa** mientras está en pausa; **Cuando se activa** para un bot sin nada programado; **Programación terminada** cuando a su horario ya no le quedan fechas |
| **Último resultado** | Cómo terminó la última ejecución, y cuándo; **Aún no hay ejecuciones** antes de la primera. [Ejecuciones y resultados](./bot-runs.md) |
| **Se ejecuta en** | **Æven Cloud**, **Tu ordenador** o el nombre de una de tus computadoras. [Dónde se ejecuta un bot](./where-bots-run.md) |
| Acciones | **Ejecutar ahora**, **Pausar** o **Reanudar**, y **Más** |
| Estado | **Activa**, **En pausa**, **Pausada por su ejecución de 08:00** cuando el bot se detuvo solo, o **Deteniendo** mientras termina una ejecución que detuviste |

Si Æven no está conectado al abrir la página, esta dice **Vuelve a conectarte para gestionar los bots. Las programaciones guardadas no se han eliminado.** Tus bots no cambian; la página vuelve cuando vuelve la conexión.

## La página de un bot

Selecciona una tarjeta para abrir el bot. Arriba están su nombre, sus líneas de activación y las mismas acciones que en la tarjeta. Debajo: **Próxima ejecución**, **Último resultado**, **Se ejecuta en**, la tarea completa tal como la lee cada ejecución, y las **Ejecuciones** del bot.

La tarjeta **Avanzado**, al final, reúne el resto:

| En Avanzado | Para qué sirve |
| --- | --- |
| **Mientras se ejecuta** | Qué hace una nueva activación mientras una ejecución sigue en marcha. [Qué activa un bot](./what-wakes-a-bot.md#while-it-is-running) |
| **Aprobaciones guardadas** | Las acciones que permitiste a este bot, hasta cuándo, y **Revocar**. Aparece cuando hay alguna. [Qué puede hacer un bot](./bot-permissions.md) |
| **GitHub** | La Payload URL y el secreto de un bot que se activa con GitHub. [Iniciar un bot desde otro servicio](./start-from-outside.md#github) |
| **Disparador externo** | Una dirección y una clave privadas con las que otros servicios pueden iniciar el bot. [Iniciar un bot desde otro servicio](./start-from-outside.md) |
| **Se ejecuta en** | Por qué el bot se ejecuta donde se ejecuta, y **Elegir dónde se ejecuta**. [Dónde se ejecuta un bot](./where-bots-run.md) |

El compositor de esta página dice **Cambia este bot…**: escribe ahí un cambio. [Cambiar un bot](./create-a-bot.md#change) La flecha atrás o **Resumen** te devuelve a la página Bots. Un enlace a un bot que se eliminó abre **Este bot ya no existe**, con **Volver a los bots**.

## Ejecutar, detener, pausar, cambiar o eliminar

- **Ejecutar ahora** inicia una ejecución en el momento, sin esperar a lo que activa el bot. También funciona con un bot en pausa, que sigue en pausa después.
- **Detener** sustituye a **Ejecutar ahora** mientras una ejecución espera o trabaja. El estado dice **Deteniendo** hasta que la ejecución termina, y queda como **Detenida**. Detener una ejecución que pasó trabajo a otros bots detiene también el resto de esa cadena. [Tableros](./boards.md)
- **Pausar** detiene las próximas activaciones y conserva todo lo demás. **Reanudar** las vuelve a poner en marcha, también cuando el bot se pausó solo.
- **Más → Editar** abre la página del bot con el cursor en **Cambia este bot…**. [Cambiar un bot](./create-a-bot.md#change)
- **Más → Eliminar** pregunta antes, en **Eliminar este bot**. El bot se detiene para siempre. Una ejecución en curso termina, su historial se conserva y los archivos que ya escribió se quedan donde están. Si lo eliminas desde la página del bot, vuelves a la página Bots.

## Tableros {#boards}

Los bots pueden pasarse trabajo en un tablero, con un presupuesto para todos. [Tableros](./boards.md)

## Más sobre los bots

| Página | Qué trata |
| --- | --- |
| [Crear o cambiar un bot](./create-a-bot.md) | Describir un bot, las ideas, lo que confirmas, escribir un cambio |
| [Qué activa un bot](./what-wakes-a-bot.md) | Horarios, correo, eventos del calendario, GitHub, otros bots y activaciones durante una ejecución |
| [Ejecuciones y resultados](./bot-runs.md) | Estados de una ejecución, ejecuciones sin novedades, reintentar, quitar y borrar ejecuciones |
| [Qué puede hacer un bot](./bot-permissions.md) | Conectores, acceso a archivos y aprobaciones guardadas |
| [Dónde se ejecuta un bot](./where-bots-run.md) | Æven Cloud o tu computadora, y qué pasa mientras Æven está cerrado. La [ejecución en segundo plano](../account/desktop-app.md#ejecución-en-segundo-plano) lo mantiene en marcha después de cerrar la ventana |
| [Iniciar un bot desde otro servicio](./start-from-outside.md) | Disparador externo y webhooks de GitHub |
| [Tableros](./boards.md) | Bots que se pasan trabajo y comparten un presupuesto |

## Relacionado

- [Bots que vale la pena configurar](../tips/useful-bots.md)
- [Crea un equipo de bots](./bot-board.md)
- [Conectores](../connections/connected-apps.md)
- [Lo que Æven pregunta antes de actuar](../using/approvals.md)
- [Tus datos](../account/your-data.md)
