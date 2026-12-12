---
title: La aplicación de escritorio
description: Los menús y atajos de la aplicación de escritorio, el icono de la barra de menús o de la bandeja que la mantiene trabajando en segundo plano, cómo salir, las actualizaciones y qué significan sus mensajes al arrancar.
---

# La aplicación de escritorio

La aplicación de escritorio de Æven para macOS, Windows y Linux es una ventana con la conversación dentro. Esta página trata de lo que rodea esa ventana: sus menús, su icono y cómo se actualiza.

Los menús, el icono y los diálogos propios de la aplicación siguen el idioma de tu computadora: chino en una computadora configurada en chino e inglés en las demás. Por eso aquí se nombran con sus etiquetas en inglés.

## La ventana

En un Mac, los menús están en la barra de menús de la parte superior de la pantalla. En Windows y Linux están en una franja estrecha a lo ancho de la parte superior de la ventana: **File**, **Edit**, **View**, **Window** y **Help**. En Linux esa franja lleva además los botones **Minimize**, **Maximize** y **Close** de la ventana.

Æven se ejecuta una sola vez por computadora. Si la abres de nuevo mientras está en marcha, la ventana que ya tienes pasa al frente.

Un enlace **Abrir en Aeven para escritorio** de Æven Web abre esa conversación en la aplicación. [Tu escritorio desde Æven Web](../using/desktop-from-web.md)

## Menús {#menús}

| Menú | Qué contiene |
| --- | --- |
| **Aeven** (solo Mac) | **About Aeven**, **Check for Updates…**, **Settings…** y los habituales Ocultar y Salir |
| **File** | En un Mac, cerrar la ventana. En Windows y Linux, **Settings…** y Salir |
| **Edit** | Deshacer, cortar, copiar, pegar, **Paste as Text** (pega sin formato), seleccionar todo y **Dictate with Aeven**, que inicia el [dictado](../using/dictation.md) propio de Æven en el cuadro de mensaje. En un Mac, **Speech** lee en voz alta el texto seleccionado |
| **View** | Recargar, **Actual Size**, **Zoom In**, **Zoom Out** y **Enter Full Screen** (**Exit Full Screen** mientras la ventana está a pantalla completa) |
| **Window** | Minimizar y los demás comandos de ventana de tu sistema |
| **Help** | **Check for Updates…** y, en Windows y Linux, **About Aeven** |

El zoom escala toda la ventana, a diferencia de **Tamaño de fuente** en los Ajustes, que cambia solo el texto. [Apariencia e idioma](appearance-and-language.md)

## Atajos de teclado

| Acción | Mac | Windows y Linux |
| --- | --- | --- |
| Ajustes | ⌘, | Ctrl+, |
| Paste as Text | ⇧⌘V | Ctrl+Shift+V |
| Dictate with Aeven | ⌥⌘D | — |
| Actual Size | ⌘0 | Ctrl+0 |
| Zoom In | ⌘= o ⌘+ | Ctrl+= o Ctrl++ |
| Zoom Out | ⌘− | Ctrl+− |
| Enter Full Screen | ⌃⌘F | F11 |

## Clic derecho

Haz clic derecho en cualquier sitio para cortar, copiar, pegar y seleccionar todo. En un campo de texto también tienes sugerencias de ortografía y deshacer; sobre un enlace, **Copy Link**; sobre una imagen, **Copy Image**.

## Ejecución en segundo plano {#ejecución-en-segundo-plano}

**Ajustes → General → Ejecutar en segundo plano** está activado de forma predeterminada. Cerrar la ventana deja entonces Æven en marcha, así que el trabajo en curso y los [bots](../automation/automations.md) siguen adelante, y queda un icono de Æven en la barra de menús de un Mac o en la bandeja del sistema de Windows y Linux. En un Mac, el icono del Dock desaparece mientras la ventana está cerrada. Con la ventana cerrada, Æven no muestra [notificaciones](notifications.md); vuelve a abrirla para recibirlas.

| En el icono | Qué hace |
| --- | --- |
| **Open Aeven** | Vuelve a mostrar la ventana |
| **Quit Aeven** | Sale del todo |

En Windows y Linux, hacer clic en el icono también vuelve a mostrar la ventana.

Con **Ejecutar en segundo plano** desactivado no hay icono: cerrar la última ventana sale de Æven en Windows y Linux, y en un Mac Æven sigue en el Dock hasta que salgas, como las demás aplicaciones de Mac. El ajuste pertenece a cada computadora, así que puede ser distinto en cada uno de tus dispositivos.

## Salir

Sal desde el menú **Aeven** en un Mac, desde **File** en Windows y Linux, o con **Quit Aeven** en el icono.

Si Æven está en mitad de una tarea, pregunta antes: **Aeven is still working**, salir detiene las tareas que están en marcha. **Quit Anyway** las detiene; **Cancel** deja Æven funcionando.

## Actualizaciones {#actualizaciones}

Æven busca una versión nueva unos diez segundos después de arrancar y cada 30 minutos a partir de ahí, y la descarga en segundo plano mientras trabajas. Nada te interrumpe durante la descarga.

Cuando la versión nueva está lista, la ventana **Actualización de Aeven** dice **Actualización lista para instalar.**

- **Reiniciar e instalar** reinicia Æven en la versión nueva al momento.
- **Más tarde** te deja en la versión actual. En un Mac, la actualización se instala la próxima vez que salgas de Æven. En Windows y Linux, elige **Check for Updates…** cuando te convenga y la ventana vuelve a ofrecer **Reiniciar e instalar**.

Cada versión nueva se ofrece una sola vez por sí sola. **Check for Updates…** siempre abre la ventana y dice lo que encontró, con una barra de progreso mientras trabaja. Funciona mientras Æven todavía está arrancando, y también desde la pantalla de inicio de sesión:

| Mensaje | Qué significa |
| --- | --- |
| **Buscando actualizaciones** | Æven está preguntando por la última versión |
| **Ya tienes la última versión.** | No hay nada que instalar |
| **Descargando actualización** | Hay una versión nueva en camino; el porcentaje muestra cuánto lleva |
| **Preparando actualización** | La descarga se está dejando lista para instalar |
| **Instalando actualización** | Después de **Reiniciar e instalar**: Æven está instalando la versión nueva y se reinicia solo |
| **No se pudo buscar la actualización** | Normalmente es la red. **Reintentar** vuelve a buscar |

Si instalaste Æven desde Microsoft Store, es la Store la que lo mantiene al día. [Instalar e iniciar sesión](../getting-started/install-and-sign-in.md#microsoft-store)

## Al arrancar {#al-arrancar}

El primer arranque tarda un poco más, y la ventana dice lo que está haciendo, con una barra de progreso: **Starting for the first time**, **Unpacking packages**, **Installing packages**. Después de una actualización ves **Checking the new version** una vez.

Al arrancar pueden aparecer dos mensajes cuando algo sale mal:

- **Æven started without some features** enumera las partes que no arrancaron. Siguen desactivadas hasta el próximo arranque, así que sal de Æven y vuelve a abrirlo.
- **Aeven could not start** muestra el error en una ventana. Esa misma ventana busca una versión más reciente y, cuando hay una descargada, pregunta si quieres instalarla: **Restart and Update** la instala, y eso puede resolver el problema. Cerrar la ventana sale de la aplicación.

La línea sobre el error dice cómo va esa búsqueda (en inglés, salvo en un equipo configurado en chino):

| Línea | Qué significa |
| --- | --- |
| **Checking for a newer version…** | Æven está preguntando por la última versión |
| **Downloading version** … | Se está descargando una versión más reciente; el porcentaje muestra cuánto lleva |
| **No newer version is available yet.** | No hay nada más reciente que probar. Envíanos el texto del error |
| **Could not check for a newer version:** y un motivo | Normalmente es la red. Revisa la conexión, sal de Æven y vuelve a abrirlo |
| **Version** … **is downloaded and installs when Æven restarts.** | Elegiste **Not Now** cuando te lo preguntó. Vuelve a abrir Æven para instalarla |

La pregunta dice **Version** … **is ready to install**: *Æven could not start. Restarting installs the newer version, which may fix the problem.* **Restart and Update** la instala ahora; **Not Now** la deja para el próximo arranque.

Si alguno vuelve una y otra vez, envía el texto que muestra a [help@aeven.io](mailto:help@aeven.io). [Solucionar un problema](../help/troubleshooting.md)

## About Aeven

**About Aeven** muestra la **Version** que estás usando, con las versiones de sus partes debajo, como **Backend**. Inclúyela cuando nos escribas.

## Relacionado

- [Instalar e iniciar sesión](../getting-started/install-and-sign-in.md)
- [Ajustes](settings.md)
- [Solucionar un problema](../help/troubleshooting.md)
