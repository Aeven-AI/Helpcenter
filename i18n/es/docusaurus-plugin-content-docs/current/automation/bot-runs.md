---
title: Ejecuciones y resultados
description: Dónde aparecen las ejecuciones de un bot, qué significa cada estado, cómo se agrupan las ejecuciones sin novedades y cómo reintentar, quitar o borrar ejecuciones.
---

# Ejecuciones y resultados

Cada vez que un bot se activa, hace una ejecución: una conversación normal, con el nombre del bot como título, que recoge lo que hizo y lo que encontró.

## Dónde aparecen las ejecuciones

- **La pestaña Ejecuciones** de la página **Bots** muestra las ejecuciones de todos tus bots, de la más reciente a la más antigua. Cada fila muestra el bot, cómo terminó la ejecución, cuándo y los tokens que usó.
- **La página de un bot** muestra las ejecuciones de ese bot, por fecha.
- **La barra lateral** también puede mostrarlas, en el grupo de ejecuciones. [La barra lateral](../using/sidebar.md)

Selecciona una ejecución para abrir su conversación. Léela, sigue lo que hizo el bot y responde en ella si quieres algo más — una ejecución no es un registro muerto. Pasa el puntero por encima de una ejecución que no terminó para ver el motivo sin abrirla.

## Qué significa cada estado

| Estado | Significado |
| --- | --- |
| **En cola** | Esperando su turno |
| **En ejecución** | Trabajando ahora |
| **Terminada** | La ejecución se completó, con el resultado en su conversación |
| **Nada nuevo** | Miró y no encontró nada que contar |
| **No terminó** | Se detuvo por un error, o informó de que la tarea no se podía hacer; la ejecución dice por qué |
| **Omitida** | No se ejecutó — la computadora estaba apagada pasada su hora, el bot ya se estaba ejecutando, se agotó el presupuesto de un tablero o el horario ya no aplicaba |
| **Detenida** | La detuviste tú |

**Terminada** significa que la ejecución se completó, no que todas las acciones de fuera salieran bien. Al bot se le indica que no dé por hecha una acción que no pudo confirmar, pero lee la ejecución cuando importe.

Una ejecución puede durar hasta 60 minutos. La que se corta porque Æven se cerró o se reinició queda como **No terminó** y no se repite sola.

## Ejecuciones sin novedades

Las ejecuciones sin novedades no estorban. **Último resultado**, en la tarjeta del bot, muestra la última ejecución que hizo algo, y dos o más seguidas se agrupan en una fila como *5 ejecuciones sin novedades*; selecciónala para verlas. Una ejecución que cambió un archivo, o que se topó con una acción que no tenía permitida, nunca se archiva como nada nuevo.

Dile a un bot qué hacer cuando no haya nada que contar — *«no envíes nada si no hay novedades»* — y lo usará.

## Un bot que se pausa solo

Un bot puede detenerse solo cuando su tarea lo dice — *«revisa el seguimiento del paquete cada mañana y para cuando se haya entregado»*. Su tarjeta dice entonces, por ejemplo, **Pausada por su ejecución de 08:00**, y **Reanudar** lo pone en marcha otra vez. Una ejecución que no terminó nunca pausa su bot.

## Reintentar una ejecución {#retry}

Una ejecución que **No terminó**, quedó **Omitida** o fue **Detenida** muestra **Reintentar** en lugar de su marca de estado. **Reintentar** pregunta antes: *Esta ejecución puede haber cambiado algo fuera de Æven. Revisa su conversación antes de ejecutar la misma tarea otra vez.* Lee la ejecución antes de confirmar — ejecutar los mismos pasos dos veces puede duplicar el efecto.

- El reintento ejecuta la tarea tal como era en esa ejecución, aunque hayas cambiado el bot después.
- Cada ejecución se puede reintentar una vez; el reintento aparece como una ejecución nueva.
- Mientras el bot tiene una ejecución esperando o trabajando, el reintento se rechaza con *Wait for the active run to finish.*

## Quitar o borrar ejecuciones {#clear}

- **Quitar esta ejecución** está en cada ejecución terminada de la pestaña **Ejecuciones**. Pregunta antes y luego saca la ejecución de la lista.
- **Borrar ejecuciones**, al final de la pestaña **Ejecuciones**, saca de la lista todas las ejecuciones terminadas a la vez. Una ejecución en curso se conserva.

Ninguna de las dos borra una conversación: la conversación de cada ejecución quitada se archiva y sale de la barra lateral, donde **Mostrar archivadas** aún la encuentra. Ninguna se puede deshacer. [La barra lateral](../using/sidebar.md)

La lista guarda por su cuenta las últimas 200 ejecuciones terminadas; las más antiguas salen de ella del mismo modo, con sus conversaciones archivadas. Archivar la conversación de una ejecución desde la barra lateral también la saca de la lista, y desarchivarla la devuelve.

## Relacionado

- [Bots](./automations.md)
- [Qué activa un bot](./what-wakes-a-bot.md)
- [Qué puede hacer un bot](./bot-permissions.md)
- [La barra lateral](../using/sidebar.md)
