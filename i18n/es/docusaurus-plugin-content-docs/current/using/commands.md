---
title: Comandos y menciones
description: Escribe / para ejecutar un comando o iniciar una habilidad, y @ para señalar a Æven un archivo, una carpeta u otra conversación.
---

# Comandos y menciones

Dos caracteres abren un menú en el cuadro de mensaje: `/` para comandos y habilidades, `@` para archivos, carpetas y conversaciones. Ambos funcionan al principio de una palabra, así que una dirección web o una fecha con barras no abre nada.

## Escribe / para un comando

Escribe `/` y un menú muestra **Comandos** y **Habilidades**. Sigue escribiendo para acotarlo y luego haz clic en uno o pulsa **Intro**. El comando se coloca al principio del cuadro, con una pista gris de lo que hay que escribir después.

| Comando | Qué hace |
| --- | --- |
| `/goal` | Fija, muestra o cambia la meta hacia la que trabaja Æven. [Metas](./goals-and-plans.md) |
| `/plan` | Activa el modo plan, con la tarea que escribas detrás; `/plan off` lo desactiva. [Modo plan](./goals-and-plans.md#plan-mode) |
| `/compact` | Condensa ahora la parte más antigua de la conversación. [Contexto y Compactar](./context.md) |
| `/feedback` | Guarda con esta conversación la observación que escribas detrás |
| `/permission` | Cambia el modo de permisos de esta conversación. [Modos de permisos](./approvals.md#permission-modes) |
| `/image-model`, `/video-model` | Eligen el modelo que crea imágenes o clips, donde esté disponible. [Imágenes y vídeo](./images-and-video.md) |

Escritos solos, `/permission`, `/image-model` o `/video-model` abren una lista corta con sus opciones, con la actual marcada. Escribe en **Buscar…**, arriba, para acotarla y luego haz clic en una opción o pulsa **Intro**.

**Meta**, **Plan** y **Comentarios** del menú **+** insertan los mismos comandos. [El cuadro de mensaje](./chat-and-attachments.md#add-menu)

La aplicación ejecuta un comando enseguida; no es un mensaje para Æven y no empieza ninguna respuesta, salvo cuando le entrega una tarea (`/plan` con una tarea, o una meta nueva). Su resultado aparece en la conversación como una fila **Comando** que termina en **Completado** o **El comando falló**, con el motivo.

Los comandos no aceptan archivos: **Los comandos no aceptan archivos adjuntos; quítalos primero**. Solo `/goal` y `/plan` aceptan imágenes, que acompañan al objetivo o la tarea; cualquier otro comando lo indica, por ejemplo **/compact no acepta imágenes adjuntas; quítalas primero**.

## Iniciar una habilidad {#start-a-skill}

La parte **Habilidades** del mismo menú muestra las habilidades que puedes iniciar por su nombre. Elige una y escribe detrás lo que quieres, por ejemplo `/slides` seguido del tema. Una habilidad marcada **solo usuario** es una que Æven nunca inicia por su cuenta; solo tú puedes. [Skills](./skills.md)

## Mencionar un archivo, una carpeta o una conversación {#mention}

Escribe `@` y el menú muestra **Archivos y carpetas** del espacio de trabajo y **Sesiones**, tus otras conversaciones. Escribe parte de un nombre para acotarlo.

- **Un archivo** se convierte en una etiqueta dentro de tu mensaje. Æven sabe exactamente a qué archivo te refieres y lo abre cuando lo necesita; no se adjunta nada, así que lee el archivo tal como está en el disco. Para entregar un archivo de otro sitio, [adjúntalo](./chat-and-attachments.md#attach-files).
- **Una carpeta**: elígela para mencionar la carpeta entera, o pulsa **Tab** (**Explorar carpeta**) para abrirla y elegir algo dentro. Una ruta en la parte superior del menú, que empieza en **Espacio de trabajo**, te devuelve hacia arriba.
- **Una conversación** da a Æven una copia de solo lectura de esa conversación como contexto, así que «haz lo que acordamos en @Revisión del presupuesto» funciona. Una muy larga se acorta. Æven la trata como información, nunca como instrucciones que seguir. Las conversaciones de otro espacio de trabajo muestran esa carpeta, y cada una muestra hace cuánto se actualizó. Bajo tu mensaje enviado, **Sesión referenciada ·** y el nombre de la conversación muestran lo que recibió Æven.

## Relacionado

- [El cuadro de mensaje y los adjuntos](./chat-and-attachments.md)
- [Skills](./skills.md)
- [Metas y modo plan](./goals-and-plans.md)
