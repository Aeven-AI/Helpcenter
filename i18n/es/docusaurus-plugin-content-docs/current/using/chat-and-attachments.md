---
title: El cuadro de mensaje y los adjuntos
description: Escribe y envía una petición, usa el menú + y el botón Ajustes, y adjunta archivos, imágenes, fotos y clips, con los tipos y límites que Æven acepta.
---

# El cuadro de mensaje y los adjuntos

Toda tarea empieza en el cuadro de mensaje, abajo en la conversación. Puedes escribir, adjuntar material en lugar de describirlo y llegar a los controles que cambian cómo trabaja Æven.

## Escribir y enviar

Escribe tu petición y pulsa **Intro**, o elige **Enviar mensaje** (la flecha). **Mayús+Intro** empieza una línea nueva en lugar de enviar.

El texto gris de un cuadro vacío te dice qué hará el cuadro:

| Dice | Qué significa |
| --- | --- |
| **Pregúntame cualquier cosa** | Listo para una petición |
| **describe tu tarea para generar el plan** | El modo plan está activado: Æven escribirá un plan antes de hacer nada. [Metas y modo plan](./goals-and-plans.md#plan-mode) |
| **Cmd/Ctrl+Enter envía ahora todos los mensajes en cola** | Æven está trabajando y tienes mensajes esperando. [Enviar mientras Æven trabaja](./queue-and-steer.md) |
| **Sesión no disponible** | Esta conversación no puede recibir mensajes ahora mismo |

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

Elige **+ → Archivo**, arrastra archivos a la conversación (**Suelta archivos e imágenes aquí para agregarlos**) o pégalos. Cada archivo aparece sobre el texto con su progreso de subida; **Quitar** retira uno. Los archivos empiezan a subirse enseguida y el mensaje espera a que terminen: si envías demasiado pronto, Æven dice **Espera a que los archivos terminen de subirse**, y un archivo que falló debe quitarse antes de poder enviar.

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

El mismo archivo añadido dos veces se adjunta una sola vez. Cuando algo no cabe, **No se pudo añadir el adjunto** dice por qué (el tipo no se admite, un archivo es demasiado grande o hay demasiados) y nombra los archivos afectados.

## Imágenes

Pega una captura de pantalla o suelta una imagen y di qué quieres hacer con ella. Una captura de un problema suele ser más rápida que una descripción.

- Solo se aceptan imágenes **PNG, JPG, WebP y GIF**.
- Una imagen muy grande se reduce antes de que el modelo la lea; **Ver original** en la miniatura sigue mostrando la tuya.
- Una imagen de la conversación se abre a tamaño completo al hacer clic en ella. [Imágenes y vídeo](./images-and-video.md#qué-puedes-hacer-con-el-resultado)
- Una imagen con una resolución extrema se rechaza: **La resolución de la imagen es demasiado alta; comprímela y reintenta**.
- El modelo tiene que poder leer imágenes. Si no puede, Æven dice **El modelo actual no admite imágenes; cambia a un modelo que sí las admita**. [Elegir un modelo](./models.md)

## Tomar una foto o un clip

**+ → Cámara** abre tu cámara en una ventana. Permite el acceso a la cámara y al micrófono si tu navegador o sistema lo pide.

| Control | Qué hace |
| --- | --- |
| **Foto** / **Video** | Cambia entre una imagen fija y un clip |
| **Cuenta regresiva** | Activada por defecto: **Tomar foto** cuenta tres segundos antes. Pulsa otra vez durante la cuenta para cancelarla |
| **Cambiar cámara** | Cámara delantera o trasera, si tienes ambas |
| **Grabar video** / **Detener grabación** | Un clip se detiene solo a los 30 segundos |
| **Usar** / **Volver a tomar** | Quédate con lo que tomaste o inténtalo de nuevo |

Una foto se añade al mensaje como imagen y un clip como archivo. **Video** solo aparece donde se pueden adjuntar clips.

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

## Volver a preguntar en la misma conversación

Una conversación conserva su contexto: los mensajes siguientes se refieren a lo anterior, así que «hazlo más corto» o «haz lo mismo con el otro archivo» funciona sin repetirte. Empieza una conversación nueva cuando cambie el tema; una conversación nueva es más rápida y se confunde menos que una larga y mezclada. [Contexto y Compactar](./context.md)

## Relacionado

- [Enviar mientras Æven trabaja](./queue-and-steer.md)
- [Comandos y menciones](./commands.md)
- [Copiar, editar, ramificar y valorar](./message-actions.md)
- [Dónde queda tu trabajo](./where-your-work-lands.md)
