---
title: La grabadora
description: Transcribe una reunión desde tu micrófono y el audio de tu computadora, distingue a quienes hablan y guarda la grabación.
---

# La grabadora

La grabadora escribe una reunión mientras ocurre: lo que dices por tu micrófono y lo que dicen los demás a través de tu computadora — una llamada en Zoom, Google Meet, Teams o cualquier otra app, o un video que se reproduce en tu navegador. Nadie se une a la llamada; Æven escucha en tu propia computadora.

La grabadora forma parte de la app de escritorio, en macOS, Windows y Linux. En Æven Web, al elegirla te ofrece continuar en la app de escritorio. [Tu escritorio desde Æven Web](./desktop-from-web.md)

## Abrirla

Abre la barra lateral derecha y elige **Grabadora**. Una conversación tiene una sola grabadora; al elegirla de nuevo vuelves a la que ya está abierta.

La primera vez, Æven descarga lo que necesita para distinguir las voces: **Descargando el reconocimiento de hablantes**, con una barra de progreso en la parte superior de la grabadora. Si tu modelo de voz funciona en tu propia computadora, también puede aparecer **Descargando el reconocimiento de voz**. Cada descarga ocurre una sola vez, y **Cargando el reconocimiento de voz…** aparece mientras se prepara el modelo de voz. Si una falla, la grabadora dice por qué — **No se pudo descargar el reconocimiento de hablantes: …** o **No se pudo preparar el reconocimiento de voz: …** — y **Reintentar** la vuelve a empezar.

## Grabar

La grabadora se abre en **Empezar a grabar**: *Aeven transcribe lo que dices tú y lo que dicen los demás en tu llamada.* Elige **Empezar a grabar**. La primera grabación pide dos permisos:

- **Micrófono** — para lo que dices tú.
- **Grabación de audio del sistema** (macOS) — para lo que reproduce tu computadora, que es como Æven oye a las demás personas de la llamada.

Mientras graba, la grabadora muestra el tiempo, un nivel para **Tú** y otro para **Otros**, y la transcripción a medida que se escribe, unas pocas frases a la vez (**Escuchando…** antes de las primeras palabras, **Transcribiendo…** mientras se escriben las últimas):

| Etiqueta | Quién es |
| --- | --- |
| Tú | Tu micrófono |
| Hablante 1, Hablante 2, … | Las demás voces, numeradas en el orden en que hablan por primera vez |

Los botones de abajo: **Añadir al chat** pone la transcripción hasta ese momento en el cuadro de mensaje, **Detener grabación** termina la grabación y **Eliminar** la descarta.

Æven deduce el idioma de la reunión a partir del primer tramo de voz y lo mantiene; las frases escritas antes de estar seguro se corrigen. La grabación sigue cuando cambias de conversación, y cerrar la grabadora la detiene.

## Cuando termina

Elige **Detener grabación**. Æven termina las últimas frases (**Terminando la transcripción…**) y la transcripción queda en la grabadora con tres botones: **Copiar**, **Nueva grabación** y **Añadir al chat**, que pone la transcripción en el cuadro de mensaje, encabezada con **Transcripción de la reunión, …** y la fecha y la duración de la reunión, para que puedas preguntar sobre ella — «resume esto», «enumera las tareas pendientes», «redacta el correo de seguimiento». [El cuadro de mensaje y los adjuntos](./chat-and-attachments.md)

Si nadie habló, la grabadora dice **Nadie habló en esta grabación.**

## Grabaciones guardadas

Una grabación en la que se dijo algo se guarda automáticamente al terminar, con la transcripción y el audio; junto al tiempo aparece **Guardada** (**Guardando…** mientras se guarda, **No guardada** si no se pudo guardar). Una grabación que eliminas, o una en la que no se dijo nada, no se conserva.

**Grabaciones guardadas**, el botón de lista en la parte inferior de la grabadora, abre tus grabaciones, de la más reciente a la más antigua; si aún no hay ninguna, dice **Aún no hay grabaciones guardadas. Una grabación con voz se guarda al terminar.** Cada una lleva el nombre del día en que se hizo hasta que le cambias el nombre. Abre una para:

- reproducir su audio,
- leer la transcripción,
- cambiarle el nombre — haz clic en el título y escribe,
- copiarla o añadirla a la conversación,
- eliminarla con **Eliminar grabación** — esto borra la transcripción y el audio en todos tus dispositivos.

**Todas las grabaciones**, la flecha atrás de arriba, vuelve a la lista.

Tus grabaciones siguen a tu cuenta: las transcripciones aparecen en cada computadora en la que inicias sesión, y el audio llega a tus otras computadoras, cifrado mientras viaja. Hasta que llega el audio, una grabación abierta en otra computadora dice **El audio sigue en el dispositivo que lo grabó.** y muestra la transcripción. Una grabación guardada sin audio dice **No se guardó audio de esta grabación.**

## Preguntarle a Æven sobre una grabación

En cuanto tienes una grabación guardada, Æven puede encontrar y leer tus grabaciones desde cualquier conversación, sin **Añadir al chat**. Pide lo que necesites: «haz notas de la reunión de esta mañana», «¿qué decidimos sobre la fecha de lanzamiento?», «busca la llamada en la que hablamos de precios». Æven revisa tus grabaciones, de la más reciente a la más antigua, por su título y por lo que se dijo en ellas, y lee la que necesita: la transcripción con la hora de cada línea y quién la dijo.

También puede cambiar el nombre de una grabación: «llama *Revisión del presupuesto* a la grabación de ayer». No puede eliminar una grabación ni iniciar o detener la grabadora; eso se hace en la grabadora. Una grabación en curso no es visible para Æven hasta que se guarda.

## Transcripción

La grabadora transcribe con el mismo modelo de voz que el [dictado](dictation.md). Elígelo en **Ajustes → Apariencia → Voz**: en tu propia computadora, para que el audio nunca salga de ella, o a través de Æven. Si la grabadora dice **La entrada de voz está desactivada.** o **La entrada de voz aún no está lista.**, **Abrir ajustes de voz** te lleva allí.

## Antes de grabar

A las demás personas de la llamada no se les avisa de que Æven está transcribiendo. Grabar una conversación puede requerir el consentimiento de todos según dónde estés — di que estás tomando notas antes de empezar.

## Cuando falta algo

- **Aeven necesita acceso al micrófono para grabar.** — permite que Æven use el micrófono en los ajustes del sistema y vuelve a empezar.
- **No se compartió el audio del ordenador. Solo se transcribe tu micrófono.** — Æven no tuvo permiso para grabar el audio de tu computadora, así que solo se transcribe tu micrófono. En macOS, permite la **Grabación de audio del sistema** como en el punto siguiente y empieza una grabación nueva.
- **El audio del ordenador no está disponible. Solo se transcribe tu micrófono.** — En macOS se necesita macOS 14.2 o posterior y tener permitida la **Grabación de audio del sistema** para Æven en **Configuración del Sistema → Privacidad y seguridad**.
- **La grabación falló: …** — la grabación no pudo empezar, continuar o guardarse; el motivo va tras los dos puntos.
- **Algunas frases no se pudieron transcribir: …** — faltan partes de la transcripción; el motivo va tras los dos puntos.
- **Tu voz aparece dos veces** — tus altavoces suenan tan fuerte que el micrófono capta la llamada. Unos auriculares lo resuelven.
- **Todos son un solo hablante, o una persona aparece como dos** — las voces parecidas o las intervenciones muy breves pueden etiquetarse mal. Los turnos más largos se etiquetan de forma fiable.
- **No hay números de hablante, solo Otros** — distinguir voces no está disponible en esta computadora (Windows en ARM), o su descarga aún no ha terminado; revisa la parte superior de la grabadora.

## Relacionado

- [El cuadro de mensaje y los adjuntos](./chat-and-attachments.md)
- [Tu escritorio desde Æven Web](./desktop-from-web.md)
- [Dónde queda tu trabajo](./where-your-work-lands.md)
