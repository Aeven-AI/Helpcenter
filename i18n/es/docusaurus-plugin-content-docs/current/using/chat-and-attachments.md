---
title: El cuadro de mensaje y los adjuntos
description: Escribe y envía una petición, usa el menú + y el botón Ajustes, y adjunta archivos, imágenes, fotos y clips, con los tipos y límites que Æven acepta.
---

# El cuadro de mensaje y los adjuntos

Toda tarea empieza en el cuadro de mensaje, abajo en la conversación. Puedes escribir, adjuntar material en lugar de describirlo y llegar a los controles que cambian cómo trabaja Æven.

Una conversación nueva te saluda según la hora del día (**Buenos días**, **Buenas tardes**, **Buenas noches** o **Que descanses**), seguido de **¿qué tienes en mente?**, con tu nombre cuando tu cuenta tiene uno: **Buenos días, ¿qué tienes en mente?**

## Escribir y enviar

Escribe tu petición y pulsa **Intro**, o elige **Enviar mensaje** (la flecha). **Mayús+Intro** empieza una línea nueva en lugar de enviar.

El texto gris de un cuadro vacío te dice qué hará el cuadro:

| Dice | Qué significa |
| --- | --- |
| **Pregúntame cualquier cosa** | Listo para una petición |
| **describe tu tarea para generar el plan** | El modo plan está activado: Æven escribirá un plan antes de hacer nada. [Metas y modo plan](./goals-and-plans.md#plan-mode) |
| **Cmd/Ctrl+Enter envía ahora todos los mensajes en cola** | Æven está trabajando y tienes mensajes esperando. [Enviar mientras Æven trabaja](./queue-and-steer.md) |
| **Sesión no disponible** | Esta conversación no puede recibir mensajes ahora mismo |
| **La sesión principal está desconectada; no se puede enviar, pero sí detener la ejecución** | Estás en la conversación de un [agente auxiliar](./helper-agents.md) y no se puede llegar a la conversación que lo inició. **Detener generación** sigue funcionando |

Mientras Æven trabaja, la flecha se convierte en **Detener generación** siempre que el cuadro esté vacío. Lo que escribas mientras tanto se envía igualmente. [Enviar mientras Æven trabaja](./queue-and-steer.md)

## El menú + {#add-menu}

El **+** a la izquierda del cuadro añade todo lo que no es texto:

![El menú para añadir del cuadro de mensaje: Archivo, Cámara, Meta, Plan, Comentarios](/img/app/composer-add.png)

*Un solo menú para todo lo que no es texto.*

| Elemento | Qué hace |
| --- | --- |
| **Archivo** | Adjunta archivos de tu equipo a este mensaje |
| **Cámara** | Toma una foto o graba un clip corto ahora, sin salir de Æven |
| **Meta** | Da a Æven un objetivo para seguir trabajando en él por su cuenta. [Metas](./goals-and-plans.md) |
| **Plan** | Pide primero un plan, para que lo apruebes antes de que se haga nada. [Modo plan](./goals-and-plans.md#plan-mode) |
| **Comentarios** | Guarda una observación sobre esta conversación: escríbela tras el comando y envía. Se guarda con la conversación; Æven no la lee y no empieza ninguna respuesta |

**Meta**, **Plan** y **Comentarios** ponen un comando al principio del cuadro con una pista detrás; termina la frase y envía. Los mismos comandos se pueden escribir. [Comandos y menciones](./commands.md)

## Adjuntar archivos {#attach-files}

Elige **+ → Archivo**, arrastra archivos a la conversación (**Suelta archivos e imágenes aquí para agregarlos**, con los límites debajo, por ejemplo **Hasta 10 archivos, 50 MB cada uno**) o pégalos. Mientras el cuadro no puede recibir archivos, por ejemplo mientras se envía un mensaje, al arrastrar aparece **No se pueden agregar archivos ahora**. Cada archivo aparece sobre el texto con su progreso de subida; **Quitar** retira uno. Los archivos empiezan a subirse enseguida y el mensaje espera a que terminen: si envías demasiado pronto, Æven dice **Espera a que los archivos terminen de subirse**, y **Un archivo no se pudo subir; quítalo antes de enviar** cuando uno no llegó.

Æven lee lo que adjuntas como parte de la petición: una hoja de cálculo que analizar, un contrato que resumir, una grabación que transcribir.

| Tipo | Se aceptan |
| --- | --- |
| Documentos | PDF (también páginas escaneadas), Word, Excel, PowerPoint, OpenDocument, Pages, Numbers, Keynote, RTF, EPUB, HTML |
| Texto y datos | Texto plano, Markdown, CSV y TSV, JSON, YAML, XML y archivos de código |
| Archivos comprimidos | ZIP |
| Clips y audio | MP4, M4V, MOV, WebM, MP3 |
| Imágenes | PNG, JPG, WebP y GIF (ver más abajo) |

| Límite | Archivos | Imágenes |
| --- | --- | --- |
| Por mensaje | 10 | 20 |
| Cada uno | 50 MB | 20 MB |
| En total | 200 MB | 200 MB |

El mismo archivo añadido dos veces se adjunta una sola vez. Cuando algo no cabe, **No se pudo añadir el adjunto** dice por qué. Los demás archivos que añadiste a la vez se adjuntan igualmente, salvo que juntos superen un límite; las imágenes añadidas juntas se rechazan juntas.

| Mensaje | Qué hacer |
| --- | --- |
| **Estos archivos no son compatibles:** y los nombres | Conviértelos a un tipo de la tabla de arriba, o describe lo que contienen |
| **Estos archivos superan el límite de 50 MB:** y los nombres | Divide el archivo, o adjunta solo la parte que importa |
| **Puedes agregar hasta 10 archivos por mensaje** | Envía estos en un segundo mensaje |
| **Solo quedan 3 lugares en la bandeja (máximo 10); se agregaron los primeros 3** | El resto no cupo; envíalo a continuación |
| **Los archivos superan 200 MB en total; quita algunos antes de enviar** | Quita algunos, o envíalos en dos mensajes |
| **Solo se admiten imágenes PNG, JPG, WebP y GIF** | Guarda la imagen en uno de estos formatos |
| **Un mensaje puede incluir hasta 20 imágenes**, **Cada imagen debe ser menor de 20 MB**, **Las imágenes superan 200 MB en total; quita algunas y reintenta** | Quita imágenes o hazlas más pequeñas |
| **No se pudieron enviar las imágenes** con un motivo; **vuelve a agregarlas y reintenta** | Quita las imágenes y vuelve a añadirlas |

## Imágenes

Pega una captura de pantalla o suelta una imagen y di qué quieres hacer con ella. Una captura de un problema suele ser más rápida que una descripción.

- Solo se aceptan imágenes **PNG, JPG, WebP y GIF**.
- Una imagen muy grande se reduce antes de que el modelo la lea; **Ver original** en la miniatura sigue mostrando la tuya.
- Una imagen de la conversación se abre a tamaño completo al hacer clic en ella. [Imágenes y vídeo](./images-and-video.md#qué-puedes-hacer-con-el-resultado)
- Una imagen con una resolución extrema se rechaza: **La resolución de la imagen es demasiado alta; comprímela y reintenta**, o **Los lados de la imagen deben medir como máximo** un número de píxeles; **redúcela y reintenta**.
- Una imagen de la conversación que no se pudo mostrar dice **No se pudo cargar la imagen; haz clic para reintentar**.
- El modelo tiene que poder leer imágenes. Si no puede, Æven dice **El modelo actual no admite imágenes; cambia a un modelo que sí las admita**. [Elegir un modelo](./models.md)

## Tomar una foto o un clip

**+ → Cámara** abre tu cámara en una ventana. Permite el acceso a la cámara y al micrófono si tu navegador o sistema lo pide.

| Control | Qué hace |
| --- | --- |
| **Foto** / **Video** | Cambia entre una imagen fija y un clip |
| **Cuenta regresiva** | Activada por defecto: **Tomar foto** cuenta tres segundos antes. Durante la cuenta el botón dice **Cancelar cuenta regresiva** |
| **Cambiar cámara** | Cámara delantera o trasera, si tienes ambas |
| **Grabar video** / **Detener grabación** | Un clip se detiene solo a los 30 segundos |
| **Usar** / **Volver a tomar** | Quédate con lo que tomaste o inténtalo de nuevo |

Una foto se añade al mensaje como imagen y un clip como archivo. **Video** solo aparece donde se pueden adjuntar clips.

Hasta que aparece la imagen, la ventana dice **Esperando la cámara…** y **Permite el acceso a la cámara y al micrófono en tu navegador**. Si no puede seguir, dice por qué, con **Reintentar**:

| Mensaje | Qué hacer |
| --- | --- |
| **Se denegó el acceso a la cámara. Permítelo en el navegador y reintenta.** | Permite la cámara para Æven en los ajustes de tu navegador o de tu equipo |
| **Este navegador no tiene ninguna cámara disponible.** | Conecta una cámara, o adjunta una foto como archivo |
| **No se pudo capturar la imagen. Reintenta.** | Vuelve a tomar la foto |

## Señalar un archivo en lugar de adjuntarlo

No hace falta adjuntar un archivo que ya está en tu carpeta. Escribe `@` y elígelo: Æven sabe a qué archivo te refieres y lo abre por su cuenta. [Comandos y menciones](./commands.md#mention)

## El botón Ajustes

El botón **Ajustes** (los controles deslizantes, junto a **+**) abre un pequeño panel para esta conversación:

| Fila | Dónde se explica |
| --- | --- |
| La lectura del contexto, por ejemplo **42%** | [Contexto y Compactar](./context.md) |
| **Modelo de imagen**, **Modelo de video** | [Elegir un modelo](./models.md#images-and-video) |
| **Voz del sistema** | [Dictado y lectura en voz alta](./dictation.md) |
| El modo de permisos, por ejemplo **Pedir aprobación** | [Lo que Æven pregunta antes de actuar](./approvals.md#permission-modes) |

El modelo se elige en su propio control del cuadro. [Elegir un modelo](./models.md)

## Dictar

El micrófono, **Dictar**, convierte lo que dices en texto en el cuadro para que puedas corregirlo antes de enviar. [Dictado y lectura en voz alta](./dictation.md)

## Cuando un mensaje no se envía {#not-sent}

Si el cuadro no puede entregar tu mensaje, una ventana dice por qué. Tu texto se conserva, así que no hay que volver a escribirlo; **Aceptar** cierra la ventana.

| Título | Mensaje | Qué hacer |
| --- | --- | --- |
| **Mensaje no enviado** | **Tu mensaje sigue en el cuadro, así que puedes intentarlo de nuevo.** | Envíalo otra vez, normalmente tras un momento |
| **Mensaje no enviado** | **Ningún dispositivo recibió este mensaje. Aquí está, para que puedas enviarlo de nuevo.** | El dispositivo en el que corre la conversación no lo recibió. Copia el texto que se muestra y envíalo otra vez |
| **Edición no aplicada** | **El dispositivo que ejecuta esta conversación no pudo aplicar tu edición. Este es el texto editado, para que puedas enviarlo de nuevo.** | Envía el texto editado como un mensaje nuevo |
| **Comando interrumpido** | **El dispositivo que ejecutaba este comando se detuvo antes de terminar.** … | Comprueba lo que ya se hizo antes de volver a ejecutar el comando |
| **Mensaje no enviado** | **Æven no pudo abrir en este dispositivo el chat que inició este agente** … | Escribiste a un [agente auxiliar](./helper-agents.md). Inténtalo desde el dispositivo donde empezó la conversación |
| **Mensaje no enviado** | **La conversación de este agente no puede continuar en este dispositivo.** … | Inicia un agente auxiliar nuevo desde la conversación que lo inició |
| **No funcionó** | **Este comando no está disponible en esta sesión** | El comando del menú **+** no funciona en esta conversación |

## Volver a preguntar en la misma conversación

Una conversación conserva su contexto: los mensajes siguientes se refieren a lo anterior, así que «hazlo más corto» o «haz lo mismo con el otro archivo» funciona sin repetirte. Empieza una conversación nueva cuando cambie el tema; una conversación nueva es más rápida y se confunde menos que una larga y mezclada. [Contexto y Compactar](./context.md)

## Relacionado

- [Enviar mientras Æven trabaja](./queue-and-steer.md)
- [Comandos y menciones](./commands.md)
- [Copiar, editar, ramificar y valorar](./message-actions.md)
- [Dónde queda tu trabajo](./where-your-work-lands.md)
