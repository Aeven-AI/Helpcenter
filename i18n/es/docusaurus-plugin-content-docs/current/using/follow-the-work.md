---
title: Sigue lo que hace Æven
description: Lee los pasos detrás de una respuesta (comandos, cambios en archivos, búsquedas, fuentes web, listas de tareas) y entiende los mensajes que los rodean.
---

# Sigue lo que hace Æven

Æven muestra su trabajo. Bajo cada uno de tus mensajes, los pasos que dio aparecen encima de su respuesta, para que puedas comprobar qué leyó, ejecutó y cambió antes de fiarte del resultado.

## La línea de trabajo

Mientras Æven trabaja, una línea encima de sus pasos dice **Ævening...** y después **Ævening durante** con el tiempo que lleva. Cuando termina, la línea dice cómo acabó:

| Dice | Significado |
| --- | --- |
| **Tomó 2m 14s** (o **Trabajó**) | Terminó con normalidad |
| **Detenido** | Lo detuviste, o se detuvo antes de terminar |
| **Falló** | Algo salió mal; el motivo está debajo. Consulta [Cuando una respuesta se detiene](#when-an-answer-stops) |
| **Interrumpido por un reinicio. Envía un mensaje para continuar** | Æven se cerró o se reinició a mitad de la tarea. Envía cualquier mensaje, como «sigue» |

Cuando una respuesta termina, sus pasos se pliegan bajo esa línea y solo se ve la respuesta. Haz clic en la línea para volver a abrir los pasos, y otra vez para cerrarlos. Para dejar todos los pasos abiertos, con horas y consumo, cambia **Visualización de la conversación** a **Extendida**. [Apariencia e idioma](../account/appearance-and-language.md#conversation-display)

## Los pasos

Cada paso es una fila. Una fila resume en pocas palabras lo que se hizo; haz clic para ver más. Los botones de copiar que hay dentro te dejan llevarte un comando, un fragmento o una salida.

| Fila | Qué muestra al abrirla |
| --- | --- |
| **Pensó durante 12 s** | El razonamiento de Æven antes de actuar, cuando el modelo lo comparte |
| Un comando | El comando y su salida, con **En ejecución**, **Completado** o **Falló**. Una salida larga se acorta; **… líneas más** muestra el resto. **Sin salida** significa que el comando no mostró nada; **(enviar entrada)** indica que Æven escribió en un programa que ya estaba en marcha |
| **Editar** o **Escribir** | El archivo que cambió, con las líneas añadidas y quitadas. Haz clic en el nombre del archivo para abrirlo |
| **Leer** | La parte de un archivo que leyó: **Mostrando 40 de 300 líneas** |
| **Buscar** en tus archivos | Qué buscó y dónde lo encontró: **12 coincidencias · 3 archivos**, o **24 rutas** cuando buscó nombres de archivo. Una lista larga muestra una parte, como **Mostrando 50 de 312 rutas**; **Sin resultados** significa que nada coincidió |
| **Buscar en la web** u **Obtener de la web** | Las páginas que buscó o abrió; **Las 8 fuentes** las muestra todas. **No se encontraron resultados** significa que la búsqueda volvió vacía; **Contenido truncado** significa que solo se leyó el principio de una página larga |
| **Inyección de contexto** y el nombre de una habilidad | Las instrucciones de una habilidad que iniciaste con `/`, tal como las recibió Æven. [Iniciar una habilidad](./commands.md#start-a-skill) |
| **Habilidad** | Una habilidad que siguió, con sus **Instrucciones**. [Skills](./skills.md) |
| **Pregunta** | Las preguntas que te hizo y tus respuestas: **2/3 respondidas**, o **Sin responder** para una que omitiste. [Responder a las preguntas de Æven](./questions.md) |
| **Actualizar lista de tareas** | Su avance en una lista de pasos: **3/5 completadas** |
| Un plan | El plan que presentó en modo plan. [Metas y modo plan](./goals-and-plans.md#plan-mode) |

Una fila que falló lleva una marca gris y muestra el error en su línea. Un paso fallido no siempre es una tarea fallida: a menudo Æven lee el error y prueba otro camino.

## La lista de tareas

Para un trabajo con varias partes, Æven se escribe una lista de tareas y la va tachando. **Tareas** aparece sobre el cuadro de mensaje con un recuento, como **2 completadas · 1 en curso · 3 pendientes**. Haz clic para ver la lista.

## Mensajes entre los pasos

| Mensaje | Qué significa |
| --- | --- |
| **Se cortó la conexión — reintentando en 5 s**, **Aeven está ocupado — reintentando en 5 s**, **Algo salió mal — reintentando en 5 s** | Una petición al modelo falló un momento y Æven está a punto de volver a enviarla por su cuenta. Haz clic en la línea para ver por qué y qué intento es, como **Intento 2 de 5** |
| **Hubo un corte breve — se reintentó automáticamente**, **Aeven estaba ocupado — se reintentó automáticamente**, **Hubo un problema — se reintentó automáticamente** | Lo mismo, una vez que la petición pasó. No se perdió nada |
| **Se dejó de reintentar** | Æven dejó de volver a enviar la petición, por ejemplo porque detuviste la respuesta |
| **Compactando el contexto…**, **Contexto compactado** | Æven condensó la parte más antigua de una conversación larga. [Contexto y Compactar](./context.md) |

## Cuando una respuesta se detiene {#when-an-answer-stops}

Si una respuesta no puede terminarse, una tarjeta dice por qué y qué hacer:

| Tarjeta | Qué hacer |
| --- | --- |
| **Llegaste al límite de tu plan** | **Ver planes** para mejorar el plan o añadir crédito. La conversación queda guardada. [Planes y créditos](../account/plans-and-credits.md) |
| **Esta conversación es demasiado larga** | **Reintentar**, o empieza una conversación nueva. [Contexto y Compactar](./context.md#too-long) |
| **Vuelve a iniciar sesión** | Inicia sesión y luego **Reintentar** |
| **Aeven está ocupado ahora mismo** | Espera un momento y luego **Reintentar** |
| **No se pudo conectar con Aeven** | Comprueba tu conexión a internet y luego **Reintentar** |
| **Este modelo no está disponible en este dispositivo** | Inicia sesión en ese modelo en este dispositivo o elige otro para la conversación. [Elegir un modelo](./models.md) |
| **Algo salió mal** | **Reintentar** |

**Ahora no** cierra la tarjeta. Una respuesta que termina con **Se alcanzó el límite de tokens de salida** se cortó porque era demasiado larga para una sola respuesta; todo lo anterior se conserva, y si envías «continúa» Æven sigue donde lo dejó.

## Orientarte en una conversación larga

- Las marcas finas al lado de la conversación representan tus mensajes. Señálalas para separarlas y haz clic en una para saltar a ese mensaje; los anteriores se cargan si hace falta. Se ocultan cuando la conversación es demasiado estrecha para que quepan a su lado.
- **Volver abajo** (la flecha sobre el cuadro de mensaje) vuelve al mensaje más reciente. Después de saltar muy atrás dice **Volver a lo más reciente**.

## Archivos e imágenes en la conversación

Haz clic en el nombre de un archivo en un paso o una respuesta para abrirlo en su aplicación habitual. Si no funciona, una ventana titulada **No se pudo abrir el archivo** (o **No se pudo abrir la carpeta**) dice por qué. Cuando el archivo no está en este equipo, dice por ejemplo **“informe.pdf” no está en Documents en este equipo. Puede que se haya creado en otro de tus dispositivos.**, y **Abrir carpeta** abre la carpeta donde debería estar. Para una carpeta, dice **… no está en este equipo.**

Si una conversación no se puede abrir, dice **No se pudo cargar el historial:** con el motivo. Vuelve a abrirla en un momento; si sigue pasando, consulta [Solucionar un problema](../help/troubleshooting.md).

Haz clic en una imagen para verla a tamaño completo. [Imágenes y vídeo](./images-and-video.md#qué-puedes-hacer-con-el-resultado) explica lo que ofrece esa vista.

## Relacionado

- [Enviar mientras Æven trabaja](./queue-and-steer.md)
- [Copiar, editar, ramificar y valorar](./message-actions.md)
- [Dónde queda tu trabajo](./where-your-work-lands.md)
