---
title: La barra lateral
description: Espacios de trabajo, sesiones, búsqueda y las opciones de vista que deciden cómo se agrupa y se ordena la lista.
---

# La barra lateral

La barra lateral izquierda es donde se guarda tu trabajo: las carpetas en las que trabajas y las conversaciones que has tenido en ellas. Todo lo demás en Æven se abre desde aquí.

## Empezar una conversación

**Chat**, arriba, inicia una conversación nueva. Cuando tienes más de un espacio de trabajo, primero pregunta **¿En qué espacio de trabajo empieza el chat?** y los enumera en el orden de la barra lateral: elige uno. Con solo **Chats**, la conversación empieza al momento. La fila de cada espacio de trabajo tiene también un botón **Chat nuevo**, que aparece al señalar la fila, para iniciar una en ese espacio de trabajo directamente. Si ese espacio de trabajo ya tiene una conversación nueva en la que aún no has escrito, Æven te lleva de vuelta a ella, con lo que hubieras escrito, en lugar de abrir otra.

Antes de enviar el primer mensaje todavía puedes cambiar de espacio de trabajo. [Elegir una carpeta](./choose-a-folder.md)

Bajo **Chat** hay tres filas más, que se desplazan con la lista: **Bots** abre tus [bots](../automation/automations.md), **Creado** abre [todo lo que Æven ha creado](./created.md) e **Inspiración** abre [ideas listas para imágenes, vídeos, presentaciones y currículums](./images-and-video.md#inspiración).

## Espacios de trabajo

Un **espacio de trabajo** es una carpeta que elegiste, listada por su nombre. Debajo están sus **sesiones**: las conversaciones que ocurrieron en esa carpeta. Cada espacio de trabajo muestra cinco al principio; **Mostrar todas** enumera el resto y **Mostrar menos** las vuelve a plegar. Mientras una lista larga está abierta, **Mostrar menos** se queda al final de la barra lateral. Haz clic en la fila de un espacio de trabajo para plegarlo o desplegarlo.

- **Chats** es el espacio de trabajo que viene con Æven, para las conversaciones que no necesitan una carpeta tuya. No se puede renombrar, eliminar ni mover. [Dónde queda tu trabajo](./where-your-work-lands.md)
- **Runs** reúne una conversación por cada ejecución de tus [bots](../automation/automations.md), mientras haya alguna.
- **Agregar espacio de trabajo** (el botón de carpeta de arriba) añade otra carpeta e inicia una conversación en ella. [Elegir una carpeta](./choose-a-folder.md)
- Una conversación que no pertenece a ningún espacio de trabajo aparece bajo **Sin grupo**.

Señala un espacio de trabajo y elige **Opciones** (⋯) para abrir su menú:

| Opción | Qué hace |
| --- | --- |
| **Chat privado nuevo** | Solo en un [proyecto compartido](./shared-chats.md): inicia un chat que ningún otro miembro ve |
| **Renombrar** | Abre **Renombrar espacio de trabajo** para cambiar el nombre que aparece en la lista. Dos espacios de trabajo no pueden llamarse igual: **Ya existe un espacio de trabajo llamado «…».** |
| **Transferir**, **Enviar una copia**, **Trabajar juntos** | Da a alguien el proyecto, una copia de él o un lugar en él. [Enviar, transferir o compartir un proyecto](./share-a-project.md) |
| **Vincular espacio de trabajo** | Asocia el espacio de trabajo a una carpeta de esta computadora: una que se movió, o la carpeta correcta para un espacio de trabajo que vino de otra computadora |
| **Eliminar espacio de trabajo** | Lo mueve, con sus conversaciones, a la [papelera](./trash.md) durante 14 días. La carpeta se queda en el disco |

El mismo menú muestra el estado de los archivos del espacio de trabajo cuando se están sincronizando con tus otras computadoras, con **Instalar Git** y **Comparar versiones** cuando hacen falta. [Los archivos del espacio de trabajo en todas tus computadoras](./workspace-sync.md)

## Sesiones

Cada fila de sesión muestra el nombre de la conversación y una marca de en qué punto está:

| Marca | Significado |
| --- | --- |
| Girando | Æven está trabajando en ella, o siguen en marcha ayudantes o [trabajos](./background-jobs.md) que inició |
| Bocadillo con signo de interrogación | Te está esperando: una aprobación, un plan por revisar o una pregunta |
| Anillo vacío | No hay nada en marcha. La conversación que tienes abierta muestra un anillo con una flecha |
| Despertador | Tiene una tarea programada (**Tiene una programación activa**) |

Sin ninguna conversación, la lista dice **Aún no hay sesiones**. Una conversación a la que todavía se le está poniendo nombre muestra **Sesión nueva** hasta que llega su nombre. Las conversaciones que llevan los agentes auxiliares no tienen fila propia; llegas a ellas desde la conversación que los inició. [Agentes auxiliares](./helper-agents.md)

Haz clic en una fila para abrirla. En un navegador, Cmd-clic, Ctrl-clic o el clic central la abren en una pestaña o ventana nueva.

Para renombrar, bifurcar, archivar, eliminar o mover una conversación, ábrela y usa su menú **Opciones** (⋮), arriba a la izquierda. [El menú Opciones de la conversación](./conversation-menu.md)

## Opciones de vista

**Opciones de vista** (el botón de controles deslizantes de arriba) decide cómo se presenta la lista.

![El menú Opciones de vista: Agrupar por, Ordenar por y Mostrar](/img/app/view-options.png)

*Las marcas indican lo que usa la lista ahora.*

### Agrupar por

| Ajuste | La lista muestra |
| --- | --- |
| **Por espacio de trabajo** | Un grupo por espacio de trabajo. Es lo predeterminado |
| **Por estado** | Tres grupos según en qué punto está cada conversación: **Requiere tu respuesta** (te espera), **En curso** (Æven o sus ayudantes están ocupados) y **Trabajo completado** |

Por espacio de trabajo responde a «¿dónde estaba trabajando?»; por estado responde a «¿qué me necesita?». Una conversación pasa sola de un grupo de estado a otro cuando cambia su estado. Cambia de agrupación cuando la otra sea la pregunta que tienes: nada se mueve ni se renombra, solo cambia la agrupación.

### Ordenar por

Con **Por espacio de trabajo**, **Ordenar por** decide el orden:

- **Última actualización**, lo predeterminado: **Runs** y **Chats** se quedan arriba y, debajo, van primero los espacios de trabajo y las conversaciones con actividad más reciente.
- **Manual**: ordenas la lista tú mismo arrastrando las sesiones dentro de su espacio de trabajo, y los espacios de trabajo entre sí. La disposición se queda como la dejaste. **Runs** se queda arriba y **Chats** no se puede arrastrar.

### Mostrar

- **Mostrar ejecuciones** muestra el grupo **Runs**. Está activado de forma predeterminada.
- **Mostrar eliminadas** añade **Conversaciones eliminadas**, la papelera, cerca del final de la lista. [Eliminar y restaurar conversaciones](./trash.md)
- **Mostrar archivadas** añade **Conversaciones archivadas** al final de la lista. Archivar es la forma de despejar la lista sin borrar nada. Archivar la conversación de una ejecución de un bot también quita esa ejecución de la lista de ejecuciones del bot, y desarchivarla la devuelve. [Ejecuciones y resultados](../automation/bot-runs.md#clear)

## Búsqueda

La lupa de arriba abre la búsqueda, con **Buscar sesiones…** en su campo. Sin nada escrito, enumera tus **Sesiones recientes**.

Escribe para buscar: los nombres de conversaciones y de espacios de trabajo coinciden al momento, y las coincidencias dentro de las conversaciones llegan un instante después (**Buscando en el historial de sesiones…**), con las palabras que coincidieron. **No hay sesiones coincidentes** significa que nada coincidió. Elegir una coincidencia dentro de una conversación la abre en ese mensaje. Pulsa Esc para cerrar la búsqueda.

Buscar dentro de las conversaciones necesita **Búsqueda en sesiones** activada en **Ajustes → Ajustes de complementos**. [Ajustes de complementos](../account/plugins.md) Cuando está desactivada, la búsqueda dice **La búsqueda de contenido está desactivada en Ajustes. Se muestran solo las coincidencias por nombre.**; cuando no pudo terminar, **No se pudo completar la búsqueda de contenido. Se muestran solo las coincidencias por nombre.** Una búsqueda muy amplia muestra los primeros resultados: **Se muestran los primeros 20 resultados. Afina la búsqueda.**

## Atrás y Adelante

En la aplicación de escritorio, las flechas junto al botón de búsqueda, **Atrás** y **Adelante**, recorren las conversaciones y páginas que abriste, como en un navegador.

## Ocultarla y cambiar su tamaño

El botón de arriba a la izquierda de la conversación, **Cerrar barra lateral** o **Abrir barra lateral**, pliega la barra lateral y la vuelve a mostrar. Arrastra su borde para ensancharla o estrecharla. En una ventana estrecha se abre sobre la conversación y se vuelve a plegar en cuanto abres algo.

## Relacionado

- [Elegir una carpeta](./choose-a-folder.md)
- [El menú Opciones de la conversación](./conversation-menu.md)
- [Eliminar y restaurar conversaciones](./trash.md)
- [Enviar, transferir o compartir un proyecto](./share-a-project.md)
- [La barra lateral derecha](./right-sidebar.md)
- [Bots](../automation/automations.md)
