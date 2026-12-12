---
title: Elegir un modelo
description: Elige qué modelo de IA responde y cuánto piensa, elige los modelos que crean imágenes y video, y qué hacer cuando un modelo no está disponible.
---

# Elegir un modelo

Æven no está atado a un solo modelo de IA. Un modelo es el motor que lee tu petición y escribe la respuesta; Æven decide cómo componerse a su alrededor, y tú decides cuál responde.

## Empieza por los modelos de Æven {#empieza-por-los-modelos-de-aeven}

Los modelos de Æven vienen incluidos con la aplicación y no necesitan configuración: responden en cuanto inicias sesión, y los créditos de tu plan pagan lo que usas. Son la opción predeterminada recomendada: están ajustados a cómo funciona Æven, con sus herramientas, sus aprobaciones y las conversaciones largas, así que una tarea que usa varios pasos y unos cuantos archivos se comporta como describen el resto de estas páginas.

Si un modelo es todo lo que quieres de Æven, no hace falta que abras las páginas sobre [proveedores](./model-providers.md) ni [suscripciones](./model-subscriptions.md).

## Dónde está la elección

El modelo se elige en el cuadro de mensaje, no en una pantalla de ajustes: pertenece a lo que estás a punto de preguntar. Abre **Ajustes** (el botón de controles deslizantes del cuadro de mensaje) y elige **Modelo y esfuerzo**, su última fila, para abrir una pequeña tarjeta a su lado:

![El control de modelo en el cuadro de mensaje, abierto: Modelo y Esfuerzo](/img/app/model-menu.png)

*El modelo, y cuánto debe esforzarse en pensar.*

- **Modelo** muestra el modelo que responde ahora: **Elegir modelo** si aún no hay ninguno elegido, **Cargando modelos…** mientras carga la lista. Elígelo para abrir la lista de todos los modelos que puedes usar, con el proveedor bajo cada nombre y un campo de búsqueda arriba. Un proveedor cuya lista no se pudo leer aparece como una fila que dice **No se pudo cargar el catálogo:** y el motivo, para que sepas que falta y no que está vacío.
- **Esfuerzo** es cuánto razonamiento dedica el modelo antes de responder. Los niveles son los que ofrece ese modelo, más **Predeterminado**, que lo deja en manos del proveedor. Más alto es más lento y mejor en preguntas difíciles; más bajo es más rápido en las pequeñas. Un modelo que no ofrece niveles no muestra la fila Esfuerzo.

¿Prefieres un botón propio? Pon **Ajustes → General → Ubicación del selector de modelo** en **En el cuadro de texto**, y un botón redondo **Modelo y esfuerzo** queda junto al cuadro de mensaje. **En el menú**, el predeterminado, lo mantiene en el menú de controles deslizantes. [Apariencia e idioma](../account/appearance-and-language.md)

Escribir **/model** en el cuadro de mensaje —que aparece como *Elige el modelo de esta conversación*— abre la misma lista.

## A qué se aplica un cambio

El modelo que eliges se aplica a esta conversación desde tu siguiente mensaje. También se recuerda como el modelo con el que empiezan las conversaciones nuevas en este dispositivo, siempre que este dispositivo pueda ejecutarlo. Cada dispositivo conserva su propio predeterminado. Las demás conversaciones que ya empezaste conservan su modelo hasta que lo cambies allí.

El modelo que respondió aparece en la conversación, así puedes saber cuál produjo un resultado que te gustó.

## Imágenes y video {#images-and-video}

Las imágenes y los clips los crean sus propios modelos, que se eligen aparte. En el cuadro de mensaje, abre **Ajustes** (el botón de los controles deslizantes) y elige **Modelo de imagen** o **Modelo de video**; cada uno abre una lista con búsqueda y la elección actual marcada. Escribir **/image-model** o **/video-model** abre las mismas listas.

La lista reúne los modelos de imagen o de video de todos los proveedores y suscripciones que conectaste, menos los que desactivaste para ese proveedor. Tu elección se conserva para las próximas imágenes o clips en todas las conversaciones. Hasta que elijas, las imágenes se hacen con **Aeven Image Flash**. Æven se queda con tu elección y usa otro modelo para una sola imagen solo cuando lo nombras en tu mensaje, por ejemplo *"haz esta con Aeven Image Pro"*. [Imágenes y vídeo](./images-and-video.md)

## Añadir más modelos

- **Tu propia clave de API**, una pasarela compatible con OpenAI o un modelo que se ejecuta en tu propia máquina: [Añadir un proveedor de modelos](./model-providers.md).
- **Una suscripción a ChatGPT, Grok, Claude o GitHub Copilot** que ya pagas: [Usar una suscripción de IA](./model-subscriptions.md).

Responda quien responda, las conversaciones, la memoria y las conexiones se quedan donde estaban: pertenecen a Æven, no al modelo.

## Cuando un modelo no está disponible {#cuando-un-modelo-no-esta-disponible}

Si el modelo que usa una conversación no puede ejecutarse en este dispositivo —se eliminó su proveedor, se quitó su clave, se cerró la sesión de su suscripción o solo lo ofrece otra computadora—, Æven cambia la conversación al modelo predeterminado por sí solo y lo dice: **… no está disponible aquí** — *Esta conversación ahora usa …*. Elige otro modelo si lo prefieres.

Si incluso ese cambio falla, el cuadro de mensaje dice **Este modelo no está disponible: elige uno para continuar**. Elige otro modelo en el mismo control y vuelve a enviar.

Una elección que Æven no puede aplicar se rechaza en el acto: un cuadro **La selección falló** da el motivo, y **Aceptar** lo cierra. Un mensaje que falla más tarde también suele explicar por qué: una clave caducada, un límite del plan alcanzado o una caída del servicio. [Solucionar un problema](../help/troubleshooting.md) enumera los casos habituales y qué hacer.

## Relacionado

- [Añadir un proveedor de modelos](./model-providers.md)
- [Usar una suscripción de IA](./model-subscriptions.md)
- [Ajustes de complementos](../account/plugins.md): qué modelos pueden elegir los agentes auxiliares
- [Planes y créditos](../account/plans-and-credits.md)
- [Lo que Æven recuerda](./memory.md)
