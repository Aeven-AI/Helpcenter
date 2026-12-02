---
title: Contexto y Compactar
description: Cuánto de una conversación puede retener el modelo, qué hace Æven cuando se llena y cuándo compactarla tú.
---

# Contexto y Compactar

El modelo solo puede retener cierta cantidad de texto a la vez: su **contexto**. Todo lo que hay en una conversación (tus mensajes, las respuestas, los archivos que leyó Æven, la salida de sus comandos) ocupa parte de él. Las conversaciones largas lo llenan.

## Ver cuánto está lleno

Abre el botón **Ajustes** (los controles deslizantes, junto a **+** en el cuadro de mensaje). Su primera fila muestra un anillo y un porcentaje: cuánto contexto usa esta conversación.

![La ventana Ajustes del cuadro de mensaje: la lectura del contexto con Compactar y Detalles al lado, Modelo de imagen, Modelo de video, Voz del sistema y el modo de permisos](/img/app/composer-settings.png)

*El porcentaje indica cuánto de la conversación tiene Æven presente.*

Haz clic en la fila para ver dos opciones:

- **Compactar** condensa la conversación ahora (ver más abajo).
- **Detalles** muestra la lectura como una barra, encabezada por ejemplo con **Contexto usado al 42%**, dividida según lo que ocupa el espacio: **Prompt del sistema** (las instrucciones permanentes de Æven), **Herramientas** (lo que puede usar) y **Mensajes** (la propia conversación).

Cada modelo retiene una cantidad distinta, así que la misma conversación puede marcar otra cifra después de [cambiar de modelo](./models.md).

## Qué hace Æven por su cuenta

Cuando una conversación se acerca al límite, Æven la condensa automáticamente: la parte más antigua se sustituye por un resumen y la parte reciente se conserva palabra por palabra. La conversación muestra **Compactando el contexto…** mientras ocurre y luego **Contexto compactado** con cuánto historial se condensó, como **Se compactaron 48 elementos del historial (~30.000 tokens)**. **Ver el resumen de compactación** muestra exactamente lo que Æven conservó; **Resumen de compactación no disponible** significa que no hay resumen que mostrar.

No tienes que hacer nada. La conversación sigue, y lo condensado sigue visible en pantalla; solo la copia de trabajo de Æven es más corta.

## Compactar a mano

Elige **Compactar**, o escribe `/compact`, para condensar en el momento. Vale la pena cuando:

- termina una fase larga de trabajo y empieza otra en la misma conversación;
- las respuestas empiezan a olvidar cosas que se dijeron hace mucho;
- quieres espacio antes de un archivo grande o una tarea larga.

Compactar cuesta una petición extra, y en un resumen pueden perderse detalles. Cuando el tema cambia por completo, suele ser mejor una conversación nueva que una antigua compactada.

## Cuando una conversación es demasiado larga {#too-long}

Si ni siquiera condensada cabe, la respuesta se detiene con **Esta conversación es demasiado larga**. Elige **Reintentar**, o empieza una conversación nueva y lleva lo importante: menciona la antigua con `@` para que Æven pueda consultarla. [Comandos y menciones](./commands.md#mention)

## Relacionado

- [El cuadro de mensaje y los adjuntos](./chat-and-attachments.md)
- [Sigue lo que hace Æven](./follow-the-work.md)
- [Elegir un modelo](./models.md)
