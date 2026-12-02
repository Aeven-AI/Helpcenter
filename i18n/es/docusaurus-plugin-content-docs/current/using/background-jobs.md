---
title: Trabajo que sigue en marcha
description: La lista de trabajos — comandos largos, agentes auxiliares y flujos de trabajo que se ejecutan mientras tú sigues con lo tuyo, qué está haciendo cada uno y cómo detener uno.
---

# Trabajo que sigue en marcha

Una tarea rara vez es un solo paso. Æven ejecuta comandos, le pasa parte del trabajo a un [agente auxiliar](helper-agents.md) y encadena pasos en un flujo de trabajo, y nada de eso tiene que dejar la conversación quieta. La lista de trabajos muestra lo que se está ejecutando ahora mismo y lo que acaba de terminar.

## Dónde encontrarla

En cuanto una conversación tiene un trabajo, aparece un botón arriba de la conversación: **2 trabajos activos** con un indicador mientras hay trabajo en marcha, **3 finalizados** cuando todo ha terminado. Haz clic para abrir la lista; vuelve a hacer clic, o pulsa Esc, para cerrarla.

## Qué aparece ahí

| Tipo | Qué es |
| --- | --- |
| Bash | Un comando que se ejecuta en tu computadora |
| PowerShell | Lo mismo, en Windows |
| Subagente | Un agente auxiliar que trabaja en su propia parte de la tarea |
| Flujo de trabajo | Varios auxiliares que avanzan juntos por fases |

Los trabajos en ejecución van primero, del más reciente al más antiguo, y cada uno muestra cuánto tiempo lleva. Los terminados van después, en **Finalizados**, con su resultado (**Listo**, **Detenido** o **Fallido**) y cuándo terminaron.

## Qué está haciendo un trabajo

Haz clic en un trabajo para desplegarlo:

| Detalle | Qué dice |
| --- | --- |
| **Inicio** | La hora a la que empezó |
| **En ejecución** o **Duración** | Cuánto tiempo lleva o llevó |
| **Fin** | Cuándo terminó y hace cuánto |
| **Resultado** | **Listo**, **Detenido** o **Fallido** |
| **Progreso** o **Detalles** | Una línea del trabajo sobre dónde está o por qué terminó |

Debajo, **Salida** muestra lo que el trabajo ha escrito hasta ahora y se actualiza mientras se ejecuta (**Esperando la salida…** hasta que llega la primera línea, **Sin salida** si un trabajo terminado no escribió nada). **Salida anterior oculta** arriba significa que solo se muestra la parte más reciente; **La salida en vivo no está disponible** significa que ahora no se puede seguir la salida, con el motivo. **Comando** muestra el comando que ejecuta. Cada uno tiene **Copiar** una vez abierto.

Mientras se ejecuta puedes seguir preguntando, abrir otra conversación o dejarlo tranquilo. El trabajo informa en la conversación que lo inició, que es donde corresponde su resultado.

## Detener uno

Pulsa el botón de detener de un trabajo en ejecución. Æven te pregunta antes, **¿Detener «…»?**: *El trabajo termina de inmediato y no se puede reanudar. Puedes pedirle al agente que lo ejecute otra vez.* Si lo vuelve a ejecutar, empieza desde el principio. Elige **Detener el trabajo** para confirmar o **Cancelar** para que siga.

El trabajo pasa entonces a **Deteniéndose** y se mueve a **Finalizados** como **Detenido**. Si no se pudo detener, el botón dice **No se pudo detener; inténtalo de nuevo**.

## Cuando termina

**Finalizados** se pliega y se despliega con un clic. **Limpiar** quita para siempre los trabajos terminados de la lista; las conversaciones a las que pertenecían quedan intactas.

## Relacionado

- [Agentes auxiliares](helper-agents.md)
- [Lo que Æven pregunta antes de actuar](approvals.md)
- [Solucionar un problema](../help/troubleshooting.md)
