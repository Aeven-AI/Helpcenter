---
title: Chatear con otras personas
description: "Chats de grupo en un proyecto compartido, donde varias personas hablan entre sí y con Æven: llama a Æven con @aeven, mira quién paga cada turno, mantén un chat privado y sal o quita a personas."
---

# Chatear con otras personas

Cuando las personas aceptan tu invitación para [trabajar juntos](./share-a-project.md#work-together), el espacio de trabajo pasa a ser un proyecto compartido. Cada miembro tiene la carpeta del proyecto en su propia computadora, y los chats del proyecto aparecen bajo él en la barra lateral de todos. Sus chats son chats de grupo, también llamados multijugador o multipersona: varias personas y Æven en una misma conversación.

## Chats que comparten todos

Un chat nuevo en un proyecto compartido se comparte con todos sus miembros, salvo que elijas **Chat privado** al iniciarlo. Los chats que ya estaban en el espacio de trabajo antes de compartirlo siguen siendo tuyos, salvo que los compartas al invitar a las personas. [Compartir los chats que ya hay en el proyecto](./share-a-project.md#work-together)

Un chat compartido funciona como un chat de grupo:

- Tus mensajes están a la derecha. Los mensajes de los demás miembros están a la izquierda, con su foto y su nombre.
- **Æven solo responde a un mensaje que lo menciona.** Escribe `@aeven` (o `@Æven`) en cualquier parte del mensaje. Sin eso, el mensaje va a los demás miembros, incluso mientras Æven trabaja, y Æven lo lee antes de su siguiente respuesta.
- Escribe `@` para elegir el nombre de un miembro. La persona que mencionas recibe una notificación que abre el chat. [Notificaciones](../account/notifications.md)
- Puedes usar **Editar mensaje** en tus propios mensajes. El propietario y los administradores pueden usar **Eliminar mensaje** en los de cualquiera, y desaparece para todos.

Cuando varias personas llaman a Æven, sus peticiones esperan en cola y se ejecutan una tras otra. Solo el miembro que inició la respuesta en curso puede [reconducirla](./queue-and-steer.md); las aprobaciones y las preguntas durante esa respuesta también van a ese miembro.

## Quién paga y dónde se ejecuta

| | |
| --- | --- |
| Créditos | El miembro cuyo mensaje inició la respuesta la paga, con sus propios créditos, inicios de sesión y aplicaciones conectadas. Todos ven el resultado |
| Modelo | Una sola elección para todo el chat. Cuando un miembro lo cambia, las siguientes respuestas lo usan para todos |
| Dónde se ejecuta | En Æven Cloud. Cuando un miembro elige un modelo que solo ofrece su propia computadora, como su [suscripción de Claude o Copilot](./model-subscriptions.md), su respuesta se ejecuta en esa computadora, que tiene que estar encendida |

En un chat compartido, los comandos que ejecuta Æven solo pueden leer la carpeta del proyecto.

## Un chat que solo ves tú

Al empezar un chat nuevo en un espacio de trabajo compartido (el **+** junto a su nombre), se te pregunta cuál quieres: **Chat compartido**, para todas las personas del proyecto, o **Chat privado**, que nadie más ve. Sigue trabajando con los archivos del proyecto, y los archivos que escribe llegan a todos los miembros.

Los chats que ya estaban en el espacio de trabajo antes de compartirlo siguen siendo solo tuyos.

## Memoria {#memory}

Un chat compartido tiene una sola memoria para todo el proyecto. Tu propia [memoria](./memory.md) queda fuera salvo que actives **Mi memoria en proyectos compartidos** en **Ajustes → General**. Entonces participa en las respuestas que inicias, y los demás miembros pueden ver lo que recupera. Nada de un chat compartido se guarda en tu propia memoria.

## Lo que solo pueden hacer el propietario y los administradores

- Eliminar un chat compartido, restaurarlo desde la papelera o eliminar mensajes.
- Elegir si quienes se unen después leen lo anterior: **Opciones → Los nuevos miembros ven los mensajes anteriores** en el menú del chat. [El menú Opciones de la conversación](./conversation-menu.md#options)

Un chat compartido no se puede mover a otro espacio de trabajo.

## Compartir un solo chat {#share-one-chat}

Puedes invitar a personas a un solo chat sin compartir su espacio de trabajo. En el menú **Opciones** (⋮) del chat, elige **Miembros**, escribe un **Correo electrónico** y elige **Invitar**. El chat pasa a **Shared chats** en tu carpeta de Æven y recibe una dirección nueva, así que un enlace antiguo a él ya no lo abre. Todos los que están en él lo encuentran bajo **Chats**.

Un chat que está respondiendo no se puede compartir hasta que termina: **Este chat se está ejecutando. Compártelo cuando termine.**

## Archivos

Los archivos del proyecto llegan a la computadora de cada miembro y son iguales en todas, como entre tus propias computadoras. [Los archivos del espacio de trabajo en todas tus computadoras](./workspace-sync.md)

- **Un proyecto que usa Git todavía no se comparte así.** Los miembros reciben una carpeta vacía. Dales acceso en el sitio donde está alojado el proyecto.
- Cuando dos personas cambian el mismo archivo antes de que pudiera viajar, se conservan las dos versiones, y el menú del espacio de trabajo ofrece **Comparar versiones**.
- Cuando todos los que tienen la sesión iniciada en una computadora han desactivado **Sincronizar archivos**, la carpeta del proyecto también se pausa allí.

## Salir o quitar a alguien

En **Trabajar juntos**, elige la papelera junto a un nombre:

- **Quitar** (propietario y administradores): esa persona pierde el acceso, y los mensajes que envió se quedan.
- **Salir**, en tu propia fila: pierdes el acceso, y los mensajes que enviaste se quedan.

Cuando sales, o te quitan:

- El proyecto desaparece de tu barra lateral, y **su carpeta en Projects se elimina de tu computadora**. Copia antes lo que quieras conservar.
- Tus chats privados en él pasan a **Chats**.
- Los chats compartidos del proyecto se quedan con los demás miembros.
- Los mensajes que tenías esperando a Æven no se ejecutan, y una respuesta que iniciaste se detiene.

## Relacionado

- [Enviar, transferir o compartir un proyecto](./share-a-project.md)
- [Compartir una respuesta](./share-a-response.md)
- [Notificaciones](../account/notifications.md)
