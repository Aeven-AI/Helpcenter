---
title: El menú Opciones de la conversación
description: Renombra una conversación, bifúrcala, invita a personas, expórtala, elimínala o archívala, elige su escritorio o muévela a otro espacio de trabajo.
---

# El menú Opciones de la conversación

Cada conversación tiene un menú **Opciones**: el botón ⋮ arriba a la izquierda de la conversación, junto al botón que abre y cierra la barra lateral. Reúne lo que puedes hacer con la conversación entera, en tres grupos.

| Opción | Qué hace |
| --- | --- |
| **Renombrar** | Abre **Renombrar sesión** para cambiar su nombre |
| **Opciones** | Abre una ventana con **Bifurcar sesión** y, en un chat que gestionas, **Los nuevos miembros ven los mensajes anteriores**. [Más abajo](#options) |
| **Miembros** | Invita a personas a este chat. [Compartir un solo chat](./shared-chats.md#share-one-chat) |
| **Exportar sesión** | Descarga la conversación completa como archivo |
| **Eliminar sesión** | La mueve a la papelera durante 14 días. En la papelera se convierte en **Eliminar para siempre**. [Eliminar y restaurar conversaciones](./trash.md) |
| **Archivar sesión** | La saca de la lista sin borrar nada |
| **Elegir escritorio** | Elige la computadora en la que se ejecuta la conversación. [Tu escritorio desde Æven Web](./desktop-from-web.md) |
| **Mover a espacio de trabajo** | La mueve a otro espacio de trabajo |
| **Ver Trayectoria** / **Ver Chat** | Alterna entre la conversación y una lista cronometrada de cada paso que dio Æven |

Una conversación nueva en la que aún no has escrito muestra solo las opciones que se le aplican.

## Mover a espacio de trabajo

Una conversación pertenece al espacio de trabajo en el que empezó, y Æven trabaja en la carpeta de ese espacio de trabajo. Para seguir en otra carpeta, mueve la conversación allí:

![El menú Opciones de la conversación con Mover a espacio de trabajo abierto, que lista los demás espacios de trabajo](/img/app/conversation-options-move.png)

*Opciones está arriba a la izquierda de la conversación.*

1. Abre **Opciones** y señala **Mover a espacio de trabajo**.
2. Elige el espacio de trabajo de la lista.

La lista muestra todos los espacios de trabajo excepto aquel en el que está la conversación, en el mismo orden que la barra lateral. **Runs**, donde se guardan las ejecuciones de tus bots, nunca aparece.

Qué pasa:

- La conversación entera se mueve, cada mensaje y cada paso, y se abre en su nuevo lugar. Desaparece del espacio de trabajo anterior.
- Desde el siguiente mensaje, Æven trabaja en la carpeta del nuevo espacio de trabajo.
- **Los archivos no se mueven.** Lo que Æven creó o cambió en la carpeta anterior se queda allí, y los mensajes anteriores siguen apuntando a ella. Si la conversación necesita esos archivos, cópialos o dile a Æven dónde están.
- La conversación movida recibe una dirección nueva, así que un enlace que guardaste a la anterior ya no la abre.

**Mover a espacio de trabajo** aparece en gris mientras Æven está respondiendo; espera a que termine o detenlo. No aparece cuando no hay adónde moverla (solo tienes un espacio de trabajo además de **Runs**), ni en la ejecución de un bot, ni en un chat de un [proyecto compartido](./shared-chats.md).

## Opciones {#options}

**Opciones**, en el menú, abre una pequeña ventana:

- **Bifurcar sesión** copia la conversación. Mira más abajo.
- **Los nuevos miembros ven los mensajes anteriores**, activado de forma predeterminada, decide qué pueden leer las personas que invites más adelante. Desactívalo y quien se una solo leerá lo que se escriba a partir de entonces: los mensajes anteriores, sus archivos y las respuestas compartidas le quedan ocultos. El nombre del chat, su plan y su carpeta de trabajo siguen visibles para todos. Puedes elegirlo antes de invitar a nadie, y solo lo ve quien gestiona el chat.

## Bifurcar sesión {#fork-session}

Bifurcar copia la conversación hasta su última respuesta terminada en una conversación nueva, en el mismo espacio de trabajo, y abre la copia. La original queda como estaba, así que puedes probar otra dirección en la copia sin perder nada.

Para copiar solo hasta una respuesta anterior, usa **Ramificar en una conversación nueva** bajo esa respuesta. [Copiar, editar, ramificar y valorar](./message-actions.md#ramificar-en-una-conversación-nueva)

## Exportar sesión

**Exportar sesión** descarga la conversación como un archivo ZIP cuyo nombre empieza por `session-`. Dentro está el historial completo hasta ese momento, cada mensaje y cada paso, en un formato de datos pensado para guardar un registro o enviarlo al soporte, no para leerlo. Los archivos con los que trabajó la conversación no se incluyen; se quedan en la carpeta.

Si la exportación no puede terminar, un mensaje dice por qué.

## Archivar sesión {#archive-session}

Archivar saca la conversación de la lista de la barra lateral sin borrar nada: su historial se conserva, y también su lugar en su espacio de trabajo. La conversación sigue abierta en pantalla hasta que sales de ella. Las conversaciones archivadas aparecen en **Conversaciones archivadas** cuando **Opciones de vista → Mostrar archivadas** está activado.

Una conversación archivada se abre en solo lectura, con **Esta sesión está archivada. Desarchívala para continuar.** en lugar del cuadro de mensaje. Elige **Desarchivar** ahí y vuelve a su espacio de trabajo como antes.

Para quitar una conversación, usa en cambio **Eliminar sesión**. [¿Archivar o eliminar?](./trash.md#archive-or-delete)

## Relacionado

- [Eliminar y restaurar conversaciones](./trash.md)
- [Trabajar en un proyecto compartido](./shared-chats.md)
- [La barra lateral](./sidebar.md)
- [Elegir una carpeta](./choose-a-folder.md)
- [Dónde queda tu trabajo](./where-your-work-lands.md)
