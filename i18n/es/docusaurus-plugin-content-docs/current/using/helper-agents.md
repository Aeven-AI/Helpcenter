---
title: Agentes auxiliares
description: Cuando Æven reparte parte de una tarea entre agentes auxiliares — verlos trabajar, abrir sus conversaciones, hablar con ellos, seguir un flujo de trabajo y detener uno.
---

# Agentes auxiliares

Una tarea grande a menudo se divide en partes que pueden avanzar a la vez: investigar a tres competidores, revisar veinte archivos, redactar mientras otra parte hace pruebas. Æven reparte esas partes entre **agentes auxiliares**. Cada auxiliar trabaja en una conversación propia e informa a la conversación que lo inició.

## Verlos trabajar

Cuando una conversación tiene auxiliares, la parte de arriba de la conversación muestra cuántos: **2 agentes activos** mientras algunos trabajan, **3 agentes** cuando todos han terminado. Haz clic para abrir la lista **Agentes**.

Primero aparecen los auxiliares que están trabajando, con un botón de detener y el tiempo que llevan activos. Los terminados van después, en **Finalizados**, una sección que puedes plegar. El estado de cada auxiliar dice **En ejecución**, **Completado** o **Detenido**.

Haz clic en un auxiliar para ver sus detalles:

| Detalle | Qué dice |
| --- | --- |
| **Estado** | **En ejecución** o **Completado** |
| **Tiempo activo** | Cuánto ha trabajado en total |
| **Uso** | Cuánto ha consumido, en tokens |
| **Tipo** | **Tarea única** (hace un trabajo y termina) o **Acepta mensajes posteriores** (puedes seguir hablando con él) |

Debajo de los detalles, **Abrir conversación** abre la conversación propia del auxiliar. Si el auxiliar inició auxiliares propios, también aparecen ahí, cada uno marcado como **En ejecución** o **Completado**; haz clic en uno para abrirlo.

## Dentro de la conversación de un auxiliar

La conversación de un auxiliar se lee como cualquier otra: qué se le pidió, qué hizo, qué encontró. Arriba:

- Un botón con el nombre de la conversación que lo inició te lleva de vuelta allí.
- La lista **Agentes** muestra los auxiliares de esa conversación, con el que estás leyendo marcado como **Viendo**.

## Hablar con un auxiliar

Un auxiliar marcado como **Acepta mensajes posteriores** tiene el cuadro de mensaje de siempre: envíale un mensaje para corregirlo o para darle más trabajo.

Una **Tarea única** no tiene cuadro de mensaje. En su lugar: **Registro de subagente único**. *Las tareas de una sola vez no aceptan mensajes posteriores; aquí puedes revisar el registro completo de la ejecución.* Pregunta en la conversación principal.

Si la conversación que inició un auxiliar está desconectada, el auxiliar no puede recibir mensajes por el momento: **Este subagente es de solo lectura por ahora**, con *La sesión principal está desconectada; vuelve a abrirla para seguir enviando mensajes.* Vuelve a abrir la conversación principal para continuar.

## Detener un auxiliar

Pulsa el botón de detener de un auxiliar que esté trabajando en la lista **Agentes**. Su fila dice **Deteniendo…** y después **Detenido**. Si la detención no se completa, el botón lo indica; púlsalo de nuevo para reintentar.

## Flujos de trabajo

Para trabajos más grandes, Æven puede ejecutar un **flujo de trabajo**: varios auxiliares organizados en fases. Un flujo de trabajo aparece en la conversación como un panel con su nombre, cuántos miembros (auxiliares) tiene y su estado: **En ejecución**, **Completado**, **Fallido**, **Cancelado** o **Interrumpido**.

Abre el panel para ver cada fase, con sus miembros y un recuento como **En ejecución 2 · Fallidos 1**, o **Completados 4** cuando han terminado todos. Los miembros que no pertenecen a ninguna fase se agrupan en **Sin fase**, y un flujo de trabajo que aún no ha iniciado ningún miembro dice **Ningún miembro iniciado**. Mientras un miembro está en ejecución, haz clic en él para abrir su conversación.

El panel se queda abierto mientras el flujo se ejecuta o cuando algo salió mal, y se pliega solo cuando todos los miembros han terminado sin problemas. Haz clic en su cabecera para abrirlo o plegarlo tú.

## En la lista de trabajos

Los auxiliares y los flujos de trabajo que se ejecutan en segundo plano también aparecen en la [lista de trabajos](background-jobs.md) de la conversación como **Subagente** o **Flujo de trabajo**, donde puedes seguirlos y detenerlos como cualquier otro trabajo.

## Sus modelos

Un auxiliar usa el modelo con el que se configuró, o el de la conversación que lo inició. **Ajustes → Ajustes de complementos** puede dejar que Æven elija para cada auxiliar entre los modelos que marques, y que los auxiliares inicien otros auxiliares. [Agentes auxiliares y sus modelos](../account/plugins.md#agentes-auxiliares-y-sus-modelos)

## Relacionado

- [Trabajo que sigue en marcha](background-jobs.md)
- [Lo que Æven pregunta antes de actuar](approvals.md)
- [Elegir un modelo](models.md)
