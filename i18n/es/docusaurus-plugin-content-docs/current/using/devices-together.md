---
title: Cómo trabajan juntos tus dispositivos
description: Qué se sincroniza, dónde se ejecuta una conversación y qué pasa con tu equipo apagado.
---

# Cómo trabajan juntos tus dispositivos

Inicia sesión con una sola cuenta y tus equipos, el navegador de tu teléfono y Æven Cloud actúan como un solo Æven.

## Qué te acompaña

Las conversaciones, la memoria y la personalización se copian en cada dispositivo donde inicias sesión. Los ajustes se quedan en el dispositivo en el que los eliges, así que cada uno puede tener su propio idioma, aspecto y modelo predeterminado. Tus archivos se quedan en el equipo que los tiene, salvo los que Æven crea para ti y las carpetas que traigas. Las claves de API y las cuentas conectadas en un dispositivo no viajan.

Las carpetas de tus espacios de trabajo, proyectos de Git incluidos, te acompañan a tus otros equipos. [Los archivos del espacio de trabajo en todas tus computadoras](./workspace-sync.md) Para ver qué se sincroniza y desactivarlo en un dispositivo, abre **Ajustes → Cuenta → Sincronización**. [Sincronización](../account/sync.md)

## Dónde se ejecuta una conversación

| Dónde escribes | Con la aplicación de escritorio abierta | Sin ningún equipo encendido |
| --- | --- | --- |
| En ese equipo | Se ejecuta allí | — |
| En [chat.aeven.io](https://chat.aeven.io), desde un teléfono o cualquier navegador | Se ejecuta en Æven Cloud, salvo que elijas tu equipo para ella o use un modelo de Claude o Copilot | Se ejecuta en Æven Cloud, en un entorno aislado solo tuyo |

Una conversación que escribes en la aplicación de escritorio se ejecuta en ese equipo; una que escribes en la web se ejecuta en Æven Cloud. Usa **Opciones → Elegir escritorio** para enviarla a un equipo con sus archivos y aplicaciones. Si ese equipo no toma un mensaje en unos diez segundos, lo hace Æven Cloud. [Tu equipo desde Æven Web](./desktop-from-web.md)

## Dos dispositivos a la vez

Nada se bloquea. Un mensaje enviado desde otro dispositivo mientras se escribe una respuesta se incorpora a ella o se pone en cola, según **Ajustes → Apariencia → Enter mientras trabaja**, igual que en el dispositivo que ejecuta la conversación. Un mensaje en cola aparece en cola en todos tus dispositivos. [Enviar mientras Æven trabaja](./queue-and-steer.md)

## Cuando un mensaje no llega {#when-a-message-does-not-get-through}

Si el dispositivo que ejecuta la conversación no puede recibir lo que enviaste desde otro dispositivo, un aviso lo dice y te devuelve el texto, así que no pierdes nada de lo que escribiste:

| Aviso | Qué pasó |
| --- | --- |
| **Mensaje no enviado**: *Ningún dispositivo recibió este mensaje.* | Ningún dispositivo lo recibió. Envíalo de nuevo |
| **Edición no aplicada** | El dispositivo que ejecuta la conversación no pudo aplicar tu edición. Envía de nuevo el texto editado |
| **Comando interrumpido** | El dispositivo que ejecutaba el comando se detuvo antes de terminar. Puede que haya hecho una parte; compruébalo antes de volver a ejecutarlo |

## Con el equipo apagado

Los bots que solo necesitan la web y tus cuentas conectadas siguen funcionando en Æven Cloud. Los que necesitan tus archivos, navegador o aplicaciones esperan a tu equipo. [Bots](../automation/automations.md)

## Privacidad

Lo que se sincroniza va cifrado. Para que la clave se quede en tus dispositivos, activa el [cifrado de extremo a extremo](../account/encryption.md).

## Relacionado

- [Enviar mientras Æven trabaja](./queue-and-steer.md)
- [Los archivos del espacio de trabajo en todas tus computadoras](./workspace-sync.md)
- [Sincronización](../account/sync.md)
- [Tus datos](../account/your-data.md)
