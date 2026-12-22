---
title: El panel Archivos
description: Explora la carpeta de la conversación, abre y edita archivos junto al chat, recupera una versión anterior y deja que Æven te muestre archivos mientras trabaja.
---

# El panel Archivos

El panel **Archivos** muestra la carpeta en la que trabaja la conversación, en forma de árbol, y abre cualquier archivo de ella junto al chat. Puedes leer, editar, renombrar y eliminar ahí sin salir de Æven, y Æven puede abrirte archivos en él.

## Abrirlo

Abre la [barra lateral derecha](./right-sidebar.md) y elige **Archivos**. También se abre cuando haces clic en un archivo que Æven creó en una respuesta y cuando Æven te enseña un archivo por su cuenta. [Archivos que Æven creó o editó](./produced-files.md)

## Encontrar un archivo

Haz clic en una carpeta para abrirla; las carpetas se cargan a medida que las abres. Los archivos y carpetas que el proyecto oculta de forma predeterminada, como `.git` o `node_modules`, no aparecen; haz clic derecho en una parte vacía del árbol y elige **Mostrar archivos ignorados** para verlos.

**Buscar archivos**, arriba, encuentra archivos y carpetas por su nombre en cualquier lugar de la carpeta. Elige un resultado para abrirlo. **Ningún archivo coincide** significa que no se encontró nada; una búsqueda muy amplia muestra las primeras coincidencias y termina con **Se muestran las primeras coincidencias; afina la búsqueda para el resto**.

Una carpeta vacía muestra **Esta carpeta está vacía**. Una carpeta con muchísimas entradas muestra una parte y termina con **Hay más entradas de las que se muestran**; usa **Buscar archivos** para llegar al resto.

El árbol se mantiene al día solo: los archivos que Æven u otra aplicación añade o quita aparecen y desaparecen por su cuenta. **Actualizar** lo vuelve a cargar cuando quieras asegurarte; mientras trabaja dice **Actualizando…**.

| Tecla | En el árbol |
| --- | --- |
| Flechas arriba y abajo | Moverse entre filas |
| Flechas derecha e izquierda | Abrir o cerrar una carpeta |
| Intro | Abrir el archivo o la carpeta |
| F2 | Renombrar |
| Supr, o Cmd+Retroceso / Ctrl+Retroceso | Eliminar |
| Cmd+N o Ctrl+N | Nuevo archivo |
| Cmd+Mayús+N o Ctrl+Mayús+N | Nueva carpeta |

## Clic derecho en un archivo o una carpeta

| Opción | Qué hace |
| --- | --- |
| **Abrir** | Abre el archivo en el panel |
| **Abrir con** | Lo abre en otra aplicación de tu computadora, o lo muestra en Finder o en el Explorador. Solo en la app de escritorio |
| **Abrir en una pestaña nueva** | Abre el archivo en una segunda pestaña de Archivos |
| **Mostrar en Finder** / **Mostrar en Explorer** | En una carpeta: la muestra en tu gestor de archivos. Solo en la app de escritorio |
| **Descargar** | Descarga una copia |
| **Nuevo archivo…**, **Nueva carpeta…** | En una carpeta: crea uno dentro; escribe el nombre y pulsa Intro |
| **Cambiar nombre…** | Le cambia el nombre ahí mismo |
| **Duplicar** | Hace una copia a su lado |
| **Eliminar…** | Pregunta antes: **¿Eliminar «…»?** En una computadora con papelera, el elemento va a la papelera, desde donde puedes restaurarlo (**Mover a la papelera**); si no, se elimina para siempre (**Eliminar**). Ver más abajo |
| **Copiar ruta**, **Copiar ruta relativa** | Copia su ruta completa, o su ruta dentro de la carpeta |

Antes de eliminar una carpeta, la ventana cuenta lo que contiene (**Contando lo que contiene…**) y luego dice qué pasará, por ejemplo **«borradores» y los 12 elementos que contiene se mueven a la papelera, desde donde puedes restaurarlos.** Sin papelera dice **… se eliminan de forma permanente. No se puede deshacer.**

Cuando la conversación solo puede leer archivos, las opciones que cambian algo aparecen en gris y dicen **Solo lectura**. Eso depende del ajuste de permisos de la conversación. [Lo que Æven pregunta antes de actuar](./approvals.md)

## Leer un archivo

Un archivo se abre en lugar del árbol, o a su lado cuando la barra es lo bastante ancha. La barra de encima muestra dónde está el archivo; haz clic en una carpeta de esa ruta para mostrarla en el árbol.

| Archivo | Cómo se muestra |
| --- | --- |
| Texto y código | En un editor, con colores según el lenguaje |
| Markdown | Como texto con formato |
| Imágenes, video, audio | Como imagen o con un reproductor |
| Páginas web (HTML) | Como la página en funcionamiento, o como su código fuente |
| Películas Motion | Como el vídeo de la película, en el reproductor de vídeo. [Películas Motion](./motion-films.md) |

Una página web tiene un campo de ruta en lugar de la ruta de la carpeta: escribe otra página del mismo sitio y pulsa Intro para ir a ella, o sigue los propios enlaces de la página. **Mostrar el código fuente** y **Mostrar la página renderizada** alternan entre el código y la página. Un sitio o una aplicación que Æven construyó tiene **Publicar** arriba, para ponerlo en línea en una dirección propia, y **Compartir** en **Más opciones**, para crear un enlace que cualquiera puede abrir para usar una copia de la aplicación. Una app para el teléfono se muestra en un teléfono, con **Instalar** en lugar de **Publicar** y **Lanzar aplicación** en **Más opciones**. [Apps para el teléfono](../apps/phone-apps.md) Encima de la página, **Ruta de la página** enumera las páginas del sitio, con **Recargar página**; en Æven Web, **Abrir en el navegador** abre la página en una pestaña propia. [Sitios web y aplicaciones web](./web-apps.md#publish-it)

Cualquier otro archivo tiene **Compartir** en su barra, antes de **Abrir con…**. **Compartir archivo** funciona como compartir una respuesta: **Crear enlace** crea un enlace que cualquiera puede abrir para ver y descargar una copia del archivo, y lo copia: un vídeo se reproduce en el reproductor de Æven, una imagen se abre a pantalla completa, un archivo Markdown se lee como una respuesta, y un documento como un PDF o un archivo de Word muestra su imagen con **Abrir** y **Descargar**; crearlo de nuevo actualiza el mismo enlace con el archivo tal como está ahora. Donde se publique el enlace, su vista previa muestra una imagen del archivo. **Gestionar** enumera todos los enlaces que creaste. [Compartir una respuesta](./share-a-response.md)

Los PDF, Word, Excel, PowerPoint y otros documentos necesitan su propia aplicación: en la app de escritorio se abren en ella y en Æven Web se descargan. Un archivo que no se puede mostrar en el panel dice por qué, por ejemplo **No es un archivo de texto, no se puede previsualizar**, **Fuera de este espacio de trabajo**, o **No disponible:** con un motivo. Una imagen dentro de un archivo Markdown que no se puede mostrar dice **Imagen no mostrada**.

**Más opciones** (el ⋮ de la barra del archivo) reúne **Recargar archivo**, **Descargar archivo** (**Descargar código fuente** en una app, un zip de su carpeta), **Versiones anteriores** y **Mostrar árbol de archivos** u **Ocultar árbol de archivos**. En la app de escritorio, el botón con el icono de la aplicación abre el archivo en su aplicación habitual, y la flecha de al lado, **Abrir con…**, enumera las demás que pueden abrirlo, con la habitual marcada **(predeterminado)**. La lista dice **Buscando aplicaciones…** un momento, **Ninguna aplicación puede abrir este archivo** cuando no hay ninguna, y **No se pudieron listar las aplicaciones** cuando tu equipo no respondió. **Cerrar archivo** (×) vuelve al árbol. En una página web o una app, el menú empieza en cambio con **Compartir**, y la página se cierra al cerrar la pestaña.

## Editar un archivo

Haz clic en un archivo de texto o de código y escribe. Tus cambios se guardan solos un segundo después de que dejes de escribir, cuando pulsas Cmd+S o Ctrl+S, y cuando cierras el archivo. Un punto después del nombre del archivo en la pestaña significa que hay algo sin guardar.

Haz clic derecho en el editor para **Deshacer**, **Rehacer**, **Cortar**, **Copiar**, **Pegar** y **Seleccionar todo**, y para **Ajustar líneas** y **Mostrar números de línea**, que se quedan como los dejes para el siguiente archivo.

Un archivo muy grande se abre mostrando su primera parte, en solo lectura, con **Se muestran las primeras líneas de un archivo más largo**.

### Cuando el archivo cambia en otro sitio

Cuando Æven, otra aplicación u otra de tus computadoras cambia el archivo abierto, el texto nuevo aparece en su lugar y una barra de color en el margen marca cada cambio: verde para las líneas añadidas, azul para las cambiadas y rojo donde se quitaron líneas. Haz clic en una barra para ver las líneas como estaban y luego elige **Conservar** o **Revertir**. Revertir es una edición normal y se guarda como las tuyas.

Si el archivo cambia mientras tienes cambios sin guardar, Æven pregunta cuál conservar:

| Mensaje | Tus opciones |
| --- | --- |
| **“…” cambió mientras lo editabas** | **Usar la versión nueva** descarta tus cambios sin guardar; **Conservar mis cambios** guarda los tuyos encima |
| **“…” se eliminó mientras lo editabas** | **Seguir editando** para copiar lo que necesites, o **Descartar mis cambios** |
| **No se pudo guardar “…”** | **Reintentar**, o **Cerrar** y decidir más tarde |

### Cuando se rechaza un nombre o un cambio

Al crear, renombrar, mover o eliminar algo, el panel dice qué lo impidió:

| Mensaje | Qué significa |
| --- | --- |
| **Escribe un nombre** | El nombre está vacío |
| **Un nombre no puede ser "." ni ".."**, **Un nombre no puede contener** `/ \ : * ? " < > \|`, **Un nombre no puede terminar en punto ni en espacio**, **Windows reserva este nombre**, **Este nombre es demasiado largo** | Elige otro nombre. Estas reglas mantienen el archivo utilizable en cualquier computadora |
| **Ya existe algo con ese nombre aquí** | Elige otro nombre, o quita primero el otro elemento |
| **El acceso a archivos de este chat es de solo lectura** | La conversación solo puede leer archivos. [Lo que Æven pregunta antes de actuar](./approvals.md#permission-modes) |
| **El sistema rechazó el cambio** | Tu computadora no lo permitió, normalmente porque no tienes permiso sobre ese archivo o carpeta |
| **Estos archivos no se pueden cambiar desde este dispositivo** | Ese cambio no es posible desde donde estás ahora |

## Versiones anteriores

Æven guarda las versiones anteriores de un archivo: el texto justo antes de cada cambio que Æven hace con sus herramientas de archivos, y justo antes de tus propias ediciones en el panel. Antes de cada respuesta guarda también los archivos que hizo la conversación, así que un cambio hecho por un comando también deja una versión. Los cambios hechos por otras aplicaciones no dejan ninguna. En la página de una app, **Versiones anteriores** enumera versiones de la app entera, y restaurar una devuelve la app entera. [Sitios web y aplicaciones web](./web-apps.md#go-back-to-an-earlier-version)

Elige **Más opciones → Versiones anteriores**. Una ventana titulada **Versiones anteriores de “…”** nombra cada versión, como **Antes de la edición de Æven · 14:32** o **Antes de tu edición · 14:35**; elige una para ver qué ha cambiado desde entonces, o **Esta versión es igual al archivo actual.** **Restaurar esta versión** la devuelve al editor y se guarda como cualquier edición. Un archivo sin versiones dice **Aún no hay versiones anteriores**.

Para revisar lo que Æven acaba de cambiar, haz clic derecho en un archivo de una respuesta y elige **Revisar cambios**: se abre la misma ventana, en la versión de antes del último cambio de Æven. [Archivos que Æven creó o editó](./produced-files.md)

## Æven y el panel Archivos

Æven sabe qué archivos tienes abiertos en pestañas de Archivos, y dónde está en pausa un video o una película que estás viendo. Puedes hablar de ellos directamente: «revisa el archivo que tengo abierto», «¿qué falla en este momento del video?».

Æven también puede usar el panel por sí mismo: abrir o cerrar un archivo, mostrar una carpeta, buscar, alternar una página entre la versión en funcionamiento y el código, y reproducir, pausar o saltar en un video. Su puntero muestra la fila que abrió.

Æven solo llega a un panel Archivos en una ventana que esté mostrando la conversación. Cuando la conversación no está abierta en ningún sitio, Æven te pide que la abras.

## Archivos fuera de la carpeta

Cuando tú o Æven abren un archivo que no está en la carpeta de la conversación, el árbol de al lado muestra la carpeta de ese archivo.

Un archivo de tu carpeta de Æven, como una aplicación o una página que Æven creó allí, se puede editar y guardar como uno de la carpeta de la conversación, siempre que la conversación pueda cambiar archivos. Cualquier otro archivo fuera de la carpeta es de solo lectura.

## Relacionado

- [La barra lateral derecha](./right-sidebar.md)
- [Sitios web y aplicaciones web](./web-apps.md)
- [Apps para el teléfono](../apps/phone-apps.md)
- [Dónde queda tu trabajo](./where-your-work-lands.md)
- [Elegir una carpeta](./choose-a-folder.md)
