---
title: Tu escritorio desde Æven Web
description: Una conversación en chat.aeven.io se ejecuta en Æven Cloud. Envíala a tu escritorio para usar sus archivos, aplicaciones y control del equipo, y elige qué escritorio cuando tienes más de uno.
---

# Tu escritorio desde Æven Web

[chat.aeven.io](https://chat.aeven.io) trabaja en nuestros servidores, en Æven Cloud: un entorno aislado solo tuyo que guarda los archivos en la carpeta de tu cuenta y puede descargar de sitios web públicos. Cuando una conversación necesita tu propia computadora —tus carpetas, tus aplicaciones, el uso del equipo—, envíala a tu escritorio: deja la aplicación de escritorio de Æven abierta y con la sesión iniciada, y elige el escritorio en **Opciones → Elegir escritorio**. Funciona desde cualquier navegador, también el del teléfono. Es lo que también significa la Æ de Æven: **Almost Everywhere** (casi en todas partes).

## Dónde se ejecuta cada cosa

| Situación | Dónde responde Æven |
| --- | --- |
| Una conversación que escribes en la web | Æven Cloud, también con tu escritorio encendido |
| Elegiste un escritorio para ella en **Elegir escritorio** y ese escritorio está encendido | Ese escritorio |
| Usa un modelo de Claude o GitHub Copilot, que solo ofrece tu escritorio | El escritorio que ofrece el modelo, mientras esté encendido |
| El escritorio elegido no recoge el mensaje en unos diez segundos | Æven Cloud, para que nunca esperes en vano |
| El escritorio elegido está apagado | Æven Cloud |

Cambia una conversación de Claude o Copilot a un modelo que ofrece Æven Cloud, como Codex o DeepSeek, y sus siguientes mensajes vuelven a ejecutarse en Æven Cloud. Si el escritorio que ofrece un modelo de Claude o Copilot está apagado, al enviar se indica **… está desconectado**: el modelo se ejecuta en esa computadora, así que enciéndela o elige otro modelo y vuelve a enviar. Tu mensaje se queda en el cuadro. Si el escritorio se desconecta en mitad de una respuesta, la respuesta continúa cuando vuelve, o puedes elegir otro modelo y volver a enviar.

La respuesta aparece en la página web mientras se escribe, igual que en el escritorio. Los archivos que hace Æven se guardan con la conversación, así que se abren en todos los dispositivos, incluso mientras la computadora que los hizo está apagada. Un archivo que no se pudo guardar dice **No se pudo abrir el archivo**: puede que se hiciera en otro de tus dispositivos.

## Elegir un escritorio

Elige **Opciones** arriba en la conversación y luego **Elegir escritorio**. La lista muestra cada escritorio de tu cuenta, si está **En línea** o cuándo se vio por última vez, y una marca de monitor en el que ejecuta la conversación.

- **Pulsa un escritorio** para que los siguientes mensajes de la conversación se ejecuten ahí.
- **Vuelve a pulsar el escritorio marcado** para quitar la selección: en la web, la conversación vuelve a ejecutarse en Æven Cloud.
- **Un escritorio desconectado** no se puede elegir. Al pulsarlo se explica que podrás elegirlo cuando esté encendido y que, hasta entonces, la conversación continúa en Æven Cloud.

Si tu cuenta todavía no tiene ningún escritorio, la lista lo dice: instala Æven en tu computadora e inicia sesión con la misma cuenta.

Nada de esto está disponible mientras Æven responde; elige cuando termine la respuesta.

## Desde la aplicación de escritorio

Con más de un escritorio en tu cuenta, las **Opciones** de la aplicación de escritorio también tienen **Elegir escritorio**. **Este equipo** aparece primero en la lista y luego los demás escritorios. Elige otro escritorio y la conversación se ejecuta ahí desde todos los dispositivos —este equipo, la web y tus otros escritorios— mientras ese escritorio esté encendido. Elige **Este equipo** para traerla de vuelta.

## Cuando algo necesita la aplicación de escritorio {#when-something-needs-the-desktop-app}

Algunas cosas solo ocurren en tu propia computadora. En Æven Web, elegir **Grabadora** o **Emulador de dispositivos** en la barra lateral derecha abre una ventana titulada **Disponible en Aeven para escritorio**, que explica por qué. La misma ventana se abre cuando una conversación trabaja en una carpeta de tu computadora y ningún escritorio la está ejecutando, y cuando Æven la ofrece porque lo que pediste necesita tu computadora, como trabajar en sus aplicaciones o con un modelo local.

La ventana da un solo motivo:

| Lo que necesita tu computadora | La ventana dice |
| --- | --- |
| **Grabadora** | *La grabadora graba el audio de la reunión que reproduce tu ordenador, así que funciona en tu propio ordenador. Continúa en Aeven para escritorio para usarla.* |
| **Emulador de dispositivos** | *Los simuladores y emuladores funcionan en tu propio ordenador. Continúa en Aeven para escritorio para usarlos.* |
| Una conversación en una carpeta de tu computadora | *Esta conversación trabaja en una carpeta de tu ordenador y ahora no hay ningún Aeven para escritorio abierto que la ejecute. Continúa en Aeven para escritorio para seguir con ella.* |
| Trabajar en las aplicaciones de tu computadora | *Trabajar con las aplicaciones de tu ordenador ocurre en tu propio ordenador. Continúa en Aeven para escritorio y Aeven podrá usarlas por ti.* |
| Un modelo local | *Los modelos locales funcionan en tu propio ordenador. Continúa en Aeven para escritorio para usarlos.* |
| Archivos de tu computadora | *Tus archivos se quedan en tu propio ordenador. Continúa en Aeven para escritorio para trabajar con ellos directamente.* |
| El navegador junto a la conversación | *El navegador junto a la conversación funciona en tu propio ordenador. Continúa en Aeven para escritorio para usarlo.* |

- **Abrir en Aeven para escritorio** abre la misma conversación en la aplicación de escritorio de esta computadora.
- **Descargar Aeven** abre la página de descarga. Si pulsaste **Abrir en Aeven para escritorio** y no pasó nada, la ventana dice **¿No se abrió nada? Instala primero Aeven para escritorio.**

## Apagar un escritorio

Cierra la aplicación de escritorio y aparece como desconectada al instante, así que las conversaciones que le enviaste pasan a ejecutarse en Æven Cloud enseguida. Un escritorio que pierde la conexión, o un portátil que entra en reposo, aparece como desconectado en unos dos minutos y medio. Una versión antigua de la aplicación de escritorio no informa de que está encendida y siempre aparece como desconectada; actualízala para poder elegirla.

## Escritorios en la misma red

Dos escritorios de tu cuenta en la misma red, o en la misma red de Tailscale, se conectan entre sí directamente. Las conversaciones, los ajustes y los mensajes llegan entonces al otro escritorio sin pasar por internet, lo que es más rápido y sigue funcionando aunque se caiga internet. Cada escritorio demuestra que pertenece a tu cuenta antes de conectarse.

## Relacionado

- [Todo lo que Æven puede hacer](../tips/everything-aeven-can-do.md#desktop-or-web)
- [Tus datos](../account/your-data.md)
- [Instala Æven](../getting-started/install-and-sign-in.md)
