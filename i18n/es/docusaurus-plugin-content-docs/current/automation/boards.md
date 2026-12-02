---
title: Tableros
description: Bots que se pasan trabajo y comparten un presupuesto — cómo crear un tablero, cómo funcionan los traspasos y las esperas, los presupuestos, la última cadena y cómo eliminar un tablero.
---

# Tableros

Un tablero agrupa bots que se pasan trabajo y comparten un presupuesto — un investigador que pasa sus hallazgos a un redactor, un redactor que pasa un borrador a un revisor. Para un ejemplo completo, mira [Crea un equipo de bots](./bot-board.md).

## Crear uno

**Tableros** aparece en la página **Bots**, debajo de tus bots, en cuanto tienes al menos dos.

1. Elige **Nuevo tablero**. Pone una petición en el compositor sin enviarla.
2. Añade lo que tienes en mente — qué bots, quién pasa trabajo a quién — y envíala.
3. Æven pregunta lo que falta: qué bots forman parte del tablero, qué bot pasa trabajo a cuál, si quien envía espera el resultado y cuál es el presupuesto. Te muestra el tablero y sus conexiones antes de guardarlos.

## Pasar trabajo

- Un bot solo puede pasar una tarea a un bot con el que lo conectaste. La tarjeta del bot que recibe lo muestra, por ejemplo *Cuando Investigador le pasa una tarea*.
- Cuando quien envía espera, el resultado le vuelve como una ejecución nueva, y la tarjeta añade *; Investigador recibe el resultado*.
- Un bot puede recibir trabajo de hasta ocho bots. Puede empezar cuando todos le han pasado una tarea — *Cuando Investigador y Analista le han pasado todos una tarea* — o en cuanto lo hace el primero — *Cuando el primero de Investigador o Analista le pasa una tarea*.
- Un remitente que ya se eliminó aparece como *un bot eliminado* en estas líneas y en la tarjeta del tablero.
- Cuando espera a todos, un remitente que falla o termina sin pasar nada se nombra en la ejecución en lugar de bloquearla. Si un remitente sigue sin llegar una hora después del primero, el bot se ejecuta sin él.
- Un bot en pausa rechaza las tareas nuevas. Eliminar un bot, o sacarlo de un tablero, libera las tareas que aún lo esperaban.

Cada bot conserva sus propios conectores, acceso a archivos y aprobaciones. Recibir trabajo no concede nada. [Qué puede hacer un bot](./bot-permissions.md)

## Presupuesto

Un tablero puede limitar cuántas ejecuciones de sus bots van a la vez y cuántos tokens usan en las últimas 24 horas. Una ejecución que lo superaría queda como **Omitida**, con el límite que la paró, y la tarea que llevaba queda **Rechazado**.

## La tarjeta del tablero

| En la tarjeta | Qué muestra |
| --- | --- |
| Nombre y bots | El nombre del tablero, con sus bots debajo |
| **Última cadena** | Cuántos traspasos tiene la última cadena, o **Aún no hay traspasos** |
| **Presupuesto** | **Sin límite**, o por ejemplo *como máximo 2 ejecuciones a la vez, 200.000 tokens al día* |
| Traspasos | Cada traspaso de la última cadena en orden, como *Investigador → Redactor*, con su estado, cuándo y los tokens que usó |

Una cadena empieza con una ejecución a la que nadie pasó trabajo, e incluye cada traspaso, respuesta y ejecución que vino de ella. Cada traspaso muestra uno de estos estados:

| Estado | Significado |
| --- | --- |
| **En espera** | Entregado, aún sin recoger |
| **En ejecución** | El bot que lo recibe está trabajando en él |
| **Hecho** | Terminado, con un resultado |
| **No terminó** | El bot que lo recibe se detuvo por un error o no pudo hacerlo |
| **Liberado** | El bot que lo recibe se eliminó o se sacó del tablero antes de recogerlo |
| **Rechazado** | No se aceptó: el bot que lo recibe estaba en pausa, se alcanzó un límite del presupuesto o se detuvo la cadena. El motivo aparece tras el estado |

Detener una ejecución detiene el resto de su cadena: las tareas que aún esperan se rechazan, y las ejecuciones de esa cadena que siguen en marcha se detienen.

## Eliminar un tablero

Elige **Eliminar tablero** en la tarjeta del tablero. Pregunta antes: *El tablero se elimina. Sus bots y sus traspasos se conservan.* Los bots siguen ejecutándose por su cuenta.

## Relacionado

- [Crea un equipo de bots](./bot-board.md)
- [Bots](./automations.md)
- [Qué activa un bot](./what-wakes-a-bot.md)
- [Bots que vale la pena configurar](../tips/useful-bots.md)
