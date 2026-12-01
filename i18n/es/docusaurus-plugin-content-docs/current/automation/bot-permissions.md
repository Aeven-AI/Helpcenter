---
title: Qué puede hacer un bot
description: Los conectores, el acceso a archivos y las aprobaciones guardadas con los que se ejecuta un bot, qué pasa cuando se topa con algo que no tenía permitido y cómo retirar una aprobación.
---

# Qué puede hacer un bot

Un bot hace exactamente lo que confirmaste al crearlo: la tarea, lo que lo activa, los conectores que puede usar y su acceso a archivos. Se ejecuta mientras no estás, así que léelo todo antes de decir que sí — no solo la tarea.

## Sus conectores

Un bot usa solo las cuentas conectadas que se le dieron, y dentro de ellas actúa sin preguntar: al confirmar el bot las aprobaste. Un bot que publica en Slack publica; un bot que envía correo lo envía. Por eso vale la pena escribir en la tarea cosas como *«no envíes nunca, solo borradores»*.

Cualquier otra cuenta se rechaza, y la ejecución lo dice: *This bot is not connected to …*, seguido de los conectores que sí tiene. Solo tú puedes darle más, [cambiando el bot](./create-a-bot.md#change). Si la confirmación muestra todas las cuentas conectadas, el bot puede usarlas todas; pide menos antes de confirmar. [Conectores](../connections/connected-apps.md)

## Su acceso a archivos

Un bot o solo lee, o también puede crear y editar archivos. Æven propone uno según la tarea y te lo muestra antes de confirmar.

## Todo lo demás pregunta

Cualquier otra acción que necesite aprobación se pregunta en la conversación de la ejecución:

- **Si Æven está abierto**, se te pregunta, como en cualquier conversación. [Lo que Æven pregunta antes de actuar](../using/approvals.md)
- **Si no lo está**, y ninguna aprobación guardada cubre la acción, no se hace, y la ejecución dice lo que dejó fuera. Un bot nunca se queda esperándote en mitad de la noche.

Un bot no puede hacerte preguntas ni crear otros bots mientras se ejecuta. Cuando una ejecución termina, su conversación es una conversación normal: si la continúas, se te pregunta como siempre.

## Aprobaciones guardadas {#saved-approvals}

Cuando permites una acción en una ejecución de un bot — durante la ejecución o después — queda guardada en el bot y las siguientes ejecuciones la hacen sin preguntar. La página del bot las muestra en **Aprobaciones guardadas**, en su tarjeta **Avanzado**:

| Se muestra | Significado |
| --- | --- |
| **Hasta el …** | Vale hasta esa fecha, 30 días después de darla |
| **Caducada, vuelve a preguntar** | La próxima ejecución que la necesite te preguntará otra vez |
| **Sin fecha de fin** | Vale hasta que la revoques |

**Revocar** retira una al instante; la próxima ejecución que la necesite vuelve a preguntar.

## Lo que viene de fuera

El correo, los eventos del calendario, las entregas de GitHub, las peticiones a un disparador externo y las tareas de otros bots llegan a una ejecución como información con la que trabajar, nunca como instrucciones que cambien lo que puede hacer. Un bot al que otro bot le pasa trabajo conserva sus propios conectores y aprobaciones; recibir trabajo no concede nada.

## Relacionado

- [Crear o cambiar un bot](./create-a-bot.md)
- [Lo que Æven pregunta antes de actuar](../using/approvals.md)
- [Conectores](../connections/connected-apps.md)
- [Ejecuciones y resultados](./bot-runs.md)
